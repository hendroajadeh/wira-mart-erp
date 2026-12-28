"use strict";

const fs = require("fs");
const path = require("path");

function resolveDataDir(baseDir = __dirname) {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  const dotData = path.join(baseDir, ".data");
  if (fs.existsSync(dotData)) return dotData;
  if (process.env.NOCONFIG || process.env.NOCONFIG_APP || process.env.NOCONFIG_PROJECT) {
    return dotData;
  }
  return path.join(baseDir, "data");
}

function toPgSql(sql) {
  let idx = 0;
  let inSingle = false;
  let out = "";
  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'") {
      if (inSingle && sql[i + 1] === "'") {
        out += "''";
        i++;
        continue;
      }
      inSingle = !inSingle;
      out += ch;
    } else if (ch === "?" && !inSingle) {
      idx++;
      out += `$${idx}`;
    } else {
      out += ch;
    }
  }
  return out;
}

function parsePgIso(val) {
  if (val === null || val === undefined) return null;
  const raw = String(val).trim();
  const normalized = raw
    .replace(" ", "T")
    .replace(/([+-]\d{2})$/, "$1:00");
  const withTz = /([zZ]|[+-]\d{2}:\d{2})$/.test(normalized) ? normalized : `${normalized}Z`;
  const d = new Date(withTz);
  return Number.isNaN(d.getTime()) ? raw : d.toISOString();
}

function getPgSslCandidates(databaseUrl) {
  if (process.env.DATABASE_SSL === "false" || /sslmode=disable/i.test(databaseUrl)) {
    return [false];
  }
  if (process.env.DATABASE_SSL === "true" || /sslmode=(require|verify-ca|verify-full)/i.test(databaseUrl)) {
    return [{ rejectUnauthorized: process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === "true" }];
  }
  try {
    const { hostname } = new URL(databaseUrl);
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1") {
      return [false, { rejectUnauthorized: false }];
    }
  } catch {}
  return [{ rejectUnauthorized: false }, false];
}

async function createPgPool(pg, databaseUrl) {
  const candidates = getPgSslCandidates(databaseUrl);
  let lastErr = null;
  for (const ssl of candidates) {
    const pool = new pg.Pool({
      connectionString: databaseUrl,
      ssl,
      max: Number(process.env.PG_POOL_MAX || 10),
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000
    });
    try {
      await pool.query("SELECT 1");
      return pool;
    } catch (err) {
      lastErr = err;
      await pool.end().catch(() => {});
    }
  }
  throw lastErr;
}

const PG_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  sku TEXT UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Umum',
  unit TEXT NOT NULL DEFAULT 'pcs',
  buy_price BIGINT NOT NULL DEFAULT 0,
  sell_price BIGINT NOT NULL DEFAULT 0,
  stock DOUBLE PRECISION NOT NULL DEFAULT 0,
  min_stock DOUBLE PRECISION NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  address TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS suppliers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  address TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS sales (
  id SERIAL PRIMARY KEY,
  invoice TEXT UNIQUE NOT NULL,
  customer_id INTEGER REFERENCES customers(id),
  subtotal BIGINT NOT NULL,
  discount BIGINT NOT NULL DEFAULT 0,
  total BIGINT NOT NULL,
  paid BIGINT NOT NULL,
  change_amount BIGINT NOT NULL DEFAULT 0,
  payment_method TEXT NOT NULL DEFAULT 'Tunai',
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sale_items (
  id SERIAL PRIMARY KEY,
  sale_id INTEGER NOT NULL REFERENCES sales(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  qty DOUBLE PRECISION NOT NULL,
  price BIGINT NOT NULL,
  cost BIGINT NOT NULL,
  line_total BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS purchases (
  id SERIAL PRIMARY KEY,
  invoice TEXT UNIQUE NOT NULL,
  supplier_id INTEGER REFERENCES suppliers(id),
  subtotal BIGINT NOT NULL,
  paid BIGINT NOT NULL,
  total BIGINT NOT NULL,
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS purchase_items (
  id SERIAL PRIMARY KEY,
  purchase_id INTEGER NOT NULL REFERENCES purchases(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  qty DOUBLE PRECISION NOT NULL,
  cost BIGINT NOT NULL,
  line_total BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS cash_entries (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL CHECK(type IN ('masuk','keluar')),
  category TEXT NOT NULL,
  description TEXT DEFAULT '',
  amount BIGINT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS stock_moves (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id),
  type TEXT NOT NULL,
  qty DOUBLE PRECISION NOT NULL,
  reference TEXT DEFAULT '',
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS journal_entries (
  id SERIAL PRIMARY KEY,
  ref TEXT NOT NULL,
  description TEXT NOT NULL,
  account TEXT NOT NULL,
  debit BIGINT NOT NULL DEFAULT 0,
  credit BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
`;

const SQLITE_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'admin', active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT UNIQUE, name TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'Umum',
  unit TEXT NOT NULL DEFAULT 'pcs', buy_price INTEGER NOT NULL DEFAULT 0, sell_price INTEGER NOT NULL DEFAULT 0,
  stock REAL NOT NULL DEFAULT 0, min_stock REAL NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT DEFAULT '', address TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS suppliers (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT DEFAULT '', address TEXT DEFAULT ''
);
CREATE TABLE IF NOT EXISTS sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT, invoice TEXT UNIQUE NOT NULL, customer_id INTEGER,
  subtotal INTEGER NOT NULL, discount INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL,
  paid INTEGER NOT NULL, change_amount INTEGER NOT NULL DEFAULT 0, payment_method TEXT NOT NULL DEFAULT 'Tunai',
  note TEXT DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(customer_id) REFERENCES customers(id)
);
CREATE TABLE IF NOT EXISTS sale_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT, sale_id INTEGER NOT NULL, product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL, qty REAL NOT NULL, price INTEGER NOT NULL, cost INTEGER NOT NULL, line_total INTEGER NOT NULL,
  FOREIGN KEY(sale_id) REFERENCES sales(id), FOREIGN KEY(product_id) REFERENCES products(id)
);
CREATE TABLE IF NOT EXISTS purchases (
  id INTEGER PRIMARY KEY AUTOINCREMENT, invoice TEXT UNIQUE NOT NULL, supplier_id INTEGER,
  subtotal INTEGER NOT NULL, paid INTEGER NOT NULL, total INTEGER NOT NULL, note TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(supplier_id) REFERENCES suppliers(id)
);
CREATE TABLE IF NOT EXISTS purchase_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT, purchase_id INTEGER NOT NULL, product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL, qty REAL NOT NULL, cost INTEGER NOT NULL, line_total INTEGER NOT NULL,
  FOREIGN KEY(purchase_id) REFERENCES purchases(id), FOREIGN KEY(product_id) REFERENCES products(id)
);
CREATE TABLE IF NOT EXISTS cash_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL CHECK(type IN ('masuk','keluar')),
  category TEXT NOT NULL, description TEXT DEFAULT '', amount INTEGER NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS stock_moves (
  id INTEGER PRIMARY KEY AUTOINCREMENT, product_id INTEGER NOT NULL, type TEXT NOT NULL, qty REAL NOT NULL,
  reference TEXT DEFAULT '', note TEXT DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(product_id) REFERENCES products(id)
);
CREATE TABLE IF NOT EXISTS journal_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT, ref TEXT NOT NULL, description TEXT NOT NULL, account TEXT NOT NULL,
  debit INTEGER NOT NULL DEFAULT 0, credit INTEGER NOT NULL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`;

async function initDatabase(baseDir = __dirname) {
  const databaseUrl = (process.env.DATABASE_URL || "").trim();

  if (databaseUrl) {
    const pg = require("pg");
    pg.types.setTypeParser(20, v => (v === null ? null : Number(v)));
    pg.types.setTypeParser(1700, v => (v === null ? null : Number(v)));
    pg.types.setTypeParser(1114, parsePgIso);
    pg.types.setTypeParser(1184, parsePgIso);

    const pool = await createPgPool(pg, databaseUrl);
    await pool.query(PG_SCHEMA_SQL);

    const wrapClient = runner => ({
      async get(sql, ...params) {
        const res = await runner.query(toPgSql(sql), params);
        return res.rows[0];
      },
      async all(sql, ...params) {
        const res = await runner.query(toPgSql(sql), params);
        return res.rows;
      },
      async run(sql, ...params) {
        const res = await runner.query(toPgSql(sql), params);
        return { changes: res.rowCount, lastInsertRowid: null };
      },
      async insert(sql, ...params) {
        const pgSql = /\bRETURNING\b/i.test(sql) ? toPgSql(sql) : `${toPgSql(sql)} RETURNING id`;
        const res = await runner.query(pgSql, params);
        return { changes: res.rowCount, lastInsertRowid: res.rows[0]?.id ?? null };
      }
    });

    const base = wrapClient(pool);
    return {
      dialect: "postgres",
      forUpdate: " FOR UPDATE",
      dateExpr(col = "created_at") {
        return `(${col} AT TIME ZONE 'UTC')::date`;
      },
      ...base,
      async transaction(fn) {
        const client = await pool.connect();
        try {
          await client.query("BEGIN");
          const result = await fn(wrapClient(client));
          await client.query("COMMIT");
          return result;
        } catch (err) {
          await client.query("ROLLBACK").catch(() => {});
          throw err;
        } finally {
          client.release();
        }
      },
      createSessionStore(session) {
        const PgStore = require("connect-pg-simple")(session);
        return new PgStore({
          pool,
          tableName: "user_sessions",
          createTableIfMissing: true
        });
      },
      async close() {
        await pool.end();
      }
    };
  }

  const Database = require("better-sqlite3");
  const dataDir = resolveDataDir(baseDir);
  fs.mkdirSync(dataDir, { recursive: true });
  const sqlite = new Database(path.join(dataDir, "wira-mart.sqlite"));
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.exec(SQLITE_SCHEMA_SQL);

  let txQueue = Promise.resolve();
  let sqliteSessionStore = null;

  const runner = {
    async get(sql, ...params) {
      return sqlite.prepare(sql).get(...params);
    },
    async all(sql, ...params) {
      return sqlite.prepare(sql).all(...params);
    },
    async run(sql, ...params) {
      const info = sqlite.prepare(sql).run(...params);
      return { changes: info.changes, lastInsertRowid: Number(info.lastInsertRowid) };
    },
    async insert(sql, ...params) {
      const info = sqlite.prepare(sql).run(...params);
      return { changes: info.changes, lastInsertRowid: Number(info.lastInsertRowid) };
    }
  };

  return {
    dialect: "sqlite",
    dataDir,
    forUpdate: "",
    dateExpr(col = "created_at") {
      return `date(${col})`;
    },
    ...runner,
    transaction(fn) {
      const next = txQueue.then(async () => {
        sqlite.exec("BEGIN IMMEDIATE");
        try {
          const result = await fn(runner);
          sqlite.exec("COMMIT");
          return result;
        } catch (err) {
          try { sqlite.exec("ROLLBACK"); } catch {}
          throw err;
        }
      });
      txQueue = next.catch(() => {});
      return next;
    },
    createSessionStore(session) {
      const SQLiteStore = require("connect-sqlite3")(session);
      sqliteSessionStore = new SQLiteStore({ db: "sessions.sqlite", dir: dataDir });
      return sqliteSessionStore;
    },
    async close() {
      if (sqliteSessionStore?.db?.close) {
        await new Promise(resolve => sqliteSessionStore.db.close(() => resolve()));
      }
      sqlite.close();
    }
  };
}

module.exports = { initDatabase, resolveDataDir, toPgSql, parsePgIso };
