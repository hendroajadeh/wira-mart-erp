"use strict";

require("dotenv").config();
const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const { initDatabase } = require("./db");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";

const rupiah = n => Math.round(Number(n) || 0);
const safeText = (v, max = 180) => String(v ?? "").trim().slice(0, max);
const invoice = prefix => `${prefix}-${new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14)}-${Math.floor(Math.random() * 900 + 100)}`;
const toValidId = v => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
};
const isUniqueErr = err => err && (err.code === "SQLITE_CONSTRAINT_UNIQUE" || err.code === "23505");
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

async function bootstrapData(db) {
  const username = process.env.ADMIN_USERNAME || "admin";
  const adminName = process.env.ADMIN_NAME || "Administrator";
  const envPassword = (process.env.ADMIN_PASSWORD || "").trim();
  const userCount = (await db.get("SELECT COUNT(*) n FROM users")).n;

  if (!userCount) {
    const password = envPassword || "GantiPassword123!";
    const hash = bcrypt.hashSync(password, 12);
    await db.insert(
      "INSERT INTO users(name,username,password_hash,role) VALUES(?,?,?,'admin')",
      adminName,
      username,
      hash
    );
    console.log(`Akun awal dibuat: username=${username}. Atur password melalui .env / Secrets sebelum dipakai.`);
  } else if (envPassword && process.env.SYNC_ADMIN_FROM_ENV !== "false") {
    const existing = await db.get("SELECT id, name, password_hash FROM users WHERE username=?", username);
    if (existing && (!bcrypt.compareSync(envPassword, existing.password_hash) || existing.name !== adminName)) {
      const hash = bcrypt.hashSync(envPassword, 12);
      await db.run("UPDATE users SET password_hash=?, name=?, active=1 WHERE id=?", hash, adminName, existing.id);
      console.log(`Kredensial admin (${username}) disinkronkan dari .env / Secrets.`);
    }
  }

  const seedCount = (await db.get("SELECT COUNT(*) n FROM products")).n;
  if (!seedCount && process.env.SEED_DEMO_PRODUCTS === "true") {
    const seed = [
      ["GAL-001", "Air Galon Isi Ulang", "Air Minum", "galon", 4500, 7000, 80, 10],
      ["GAL-002", "Air Mineral Galon 19L", "Air Minum", "galon", 17000, 22000, 20, 5],
      ["MIN-001", "Air Mineral 600ml", "Minuman", "botol", 2200, 3500, 48, 12],
      ["GAS-003", "Gas LPG 3 Kg", "Gas", "tabung", 19000, 22000, 15, 4],
      ["SEM-001", "Beras 5 Kg", "Sembako", "karung", 65000, 72000, 10, 2]
    ];
    await db.transaction(async tx => {
      for (const r of seed) {
        await tx.insert(
          "INSERT INTO products(sku,name,category,unit,buy_price,sell_price,stock,min_stock) VALUES(?,?,?,?,?,?,?,?)",
          ...r
        );
      }
    });
  }
}

function createApp(db) {
  const app = express();
  const dateCreated = db.dateExpr("created_at");
  const dateSalesCreated = db.dateExpr("s.created_at");

  app.set("trust proxy", 1);

  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'"]
      }
    }
  }));

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: false }));
  app.use(session({
    store: db.createSessionStore(session),
    secret: process.env.SESSION_SECRET || "development-only-change-this-secret-before-deploying",
    resave: false,
    saveUninitialized: false,
    proxy: true,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: "auto",
      maxAge: 8 * 60 * 60 * 1000
    }
  }));

  app.use("/api/login", rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false
  }));

  app.use(express.static(path.join(__dirname, "public")));

  const auth = (req, res, next) => {
    if (!req.session.user) return res.status(401).json({ error: "Silakan login kembali." });
    next();
  };
  const admin = (req, res, next) => {
    if (req.session.user?.role !== "admin") return res.status(403).json({ error: "Akses ditolak." });
    next();
  };

  app.post("/api/login", wrap(async (req, res) => {
    const username = safeText(req.body.username, 60);
    const password = String(req.body.password || "");
    const user = await db.get(
      "SELECT id,name,username,password_hash,role FROM users WHERE username=? AND active=1",
      username
    );
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: "Username atau password salah." });
    }
    req.session.regenerate(err => {
      if (err) return res.status(500).json({ error: "Gagal membuat sesi." });
      req.session.user = { id: user.id, name: user.name, username: user.username, role: user.role };
      res.json({ user: req.session.user });
    });
  }));

  app.post("/api/logout", auth, (req, res) => req.session.destroy(() => res.json({ ok: true })));
  app.get("/api/me", (req, res) => res.json({ user: req.session.user || null }));
  app.get("/api/health", (req, res) => res.json({ ok: true, db: db.dialect }));

  app.get("/api/dashboard", auth, wrap(async (req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    const sales = await db.get(`SELECT COALESCE(SUM(total),0) total,COUNT(*) count FROM sales WHERE ${dateCreated}=?`, today);
    const purchases = await db.get(`SELECT COALESCE(SUM(total),0) total FROM purchases WHERE ${dateCreated}=?`, today);
    const low = (await db.get("SELECT COUNT(*) n FROM products WHERE active=1 AND (stock<10 OR (min_stock>0 AND stock<=min_stock))")).n;
    const stockValue = (await db.get("SELECT COALESCE(SUM(stock*buy_price),0) value FROM products WHERE active=1")).value;
    const recent = await db.all("SELECT invoice,total,payment_method,created_at FROM sales ORDER BY id DESC LIMIT 8");
    res.json({ sales, purchases, low, stockValue, recent });
  }));

  app.get("/api/products", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT * FROM products WHERE active=1 ORDER BY name"));
  }));

  app.post("/api/products", auth, admin, wrap(async (req, res) => {
    const p = req.body;
    const name = safeText(p.name);
    const sku = safeText(p.sku, 40) || null;
    if (!name) return res.status(400).json({ error: "Nama produk wajib diisi." });

    try {
      const id = await db.transaction(async tx => {
        const initStock = Math.max(0, Number(p.stock) || 0);
        const info = await tx.insert(
          "INSERT INTO products(sku,name,category,unit,buy_price,sell_price,stock,min_stock) VALUES(?,?,?,?,?,?,?,?)",
          sku,
          name,
          safeText(p.category, 60) || "Umum",
          safeText(p.unit, 20) || "pcs",
          rupiah(p.buy_price),
          rupiah(p.sell_price),
          initStock,
          Math.max(0, Number(p.min_stock) || 0)
        );
        if (initStock > 0) {
          await tx.insert(
            "INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'saldo_awal',?,?,?)",
            info.lastInsertRowid,
            initStock,
            "OPENING",
            "Stok awal"
          );
        }
        return info.lastInsertRowid;
      });
      res.json({ id });
    } catch (e) {
      res.status(400).json({ error: isUniqueErr(e) ? "SKU sudah digunakan." : "Tidak dapat menyimpan produk." });
    }
  }));

  app.put("/api/products/:id", auth, admin, wrap(async (req, res) => {
    const id = toValidId(req.params.id);
    if (!id) return res.status(404).json({ error: "Produk tidak ditemukan." });
    const p = req.body;
    try {
      const info = await db.run(
        "UPDATE products SET sku=?,name=?,category=?,unit=?,buy_price=?,sell_price=?,min_stock=? WHERE id=? AND active=1",
        safeText(p.sku, 40) || null,
        safeText(p.name),
        safeText(p.category, 60),
        safeText(p.unit, 20),
        rupiah(p.buy_price),
        rupiah(p.sell_price),
        Math.max(0, Number(p.min_stock) || 0),
        id
      );
      if (!info.changes) return res.status(404).json({ error: "Produk tidak ditemukan." });
      res.json({ ok: true });
    } catch (e) {
      res.status(400).json({ error: isUniqueErr(e) ? "SKU sudah digunakan." : "Tidak dapat memperbarui produk." });
    }
  }));

  app.post("/api/products/:id/reduce-stock", auth, admin, wrap(async (req, res) => {
    const id = toValidId(req.params.id);
    if (!id) return res.status(404).json({ error: "Produk tidak ditemukan." });
    try {
      const result = await db.transaction(async tx => {
        const p = await tx.get(`SELECT * FROM products WHERE id=? AND active=1${db.forUpdate}`, id);
        if (!p) { const e = Error("Produk tidak ditemukan."); e.status = 404; throw e; }
        const qty = Number(req.body.qty);
        if (!Number.isFinite(qty) || qty <= 0) throw Error("Jumlah pengurangan stok harus lebih dari nol.");
        if (p.stock < qty) throw Error(`Stok ${p.name} tidak mencukupi (tersedia ${p.stock} ${p.unit}).`);
        const nextStock = Math.max(0, Math.round((p.stock - qty) * 10000) / 10000);
        await tx.run("UPDATE products SET stock=? WHERE id=?", nextStock, p.id);
        const ref = invoice("WM-ADJ");
        const reason = safeText(req.body.note, 180) || "Pengurangan stok manual";
        await tx.insert("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'penyesuaian',?,?,?)", p.id, -qty, ref, reason);
        const adjCost = Math.round(qty * p.buy_price);
        if (adjCost > 0) {
          await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Penyesuaian stok " + p.name, "Penyesuaian Persediaan", adjCost, 0);
          await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Penyesuaian stok " + p.name, "Persediaan Barang Dagang", 0, adjCost);
        }
        return { ok: true, reference: ref, stock: nextStock };
      });
      res.json(result);
    } catch (e) {
      res.status(e.status || 400).json({ error: e.message });
    }
  }));

  app.delete("/api/products/:id", auth, admin, wrap(async (req, res) => {
    const id = toValidId(req.params.id);
    if (!id) return res.status(404).json({ error: "Persediaan tidak ditemukan." });
    try {
      const result = await db.transaction(async tx => {
        const p = await tx.get(`SELECT * FROM products WHERE id=? AND active=1${db.forUpdate}`, id);
        if (!p) { const e = Error("Persediaan tidak ditemukan."); e.status = 404; throw e; }
        if (p.stock > 0) {
          const ref = invoice("WM-DEL");
          await tx.insert("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'hapus_persediaan',?,?,?)", p.id, -p.stock, ref, "Hapus persediaan");
          const adjCost = Math.round(p.stock * p.buy_price);
          if (adjCost > 0) {
            await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Hapus persediaan " + p.name, "Penyesuaian Persediaan", adjCost, 0);
            await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Hapus persediaan " + p.name, "Persediaan Barang Dagang", 0, adjCost);
          }
        }
        await tx.run("UPDATE products SET active=0,stock=0,sku=NULL WHERE id=?", p.id);
        return { ok: true, name: p.name };
      });
      res.json(result);
    } catch (e) {
      res.status(e.status || 400).json({ error: e.message });
    }
  }));

  app.get("/api/customers", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT * FROM customers ORDER BY name"));
  }));

  app.post("/api/customers", auth, wrap(async (req, res) => {
    const p = req.body;
    if (!safeText(p.name)) return res.status(400).json({ error: "Nama pelanggan wajib diisi." });
    const x = await db.insert(
      "INSERT INTO customers(name,phone,address) VALUES(?,?,?)",
      safeText(p.name),
      safeText(p.phone, 40),
      safeText(p.address, 240)
    );
    res.json({ id: x.lastInsertRowid });
  }));

  app.get("/api/suppliers", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT * FROM suppliers ORDER BY name"));
  }));

  app.post("/api/suppliers", auth, wrap(async (req, res) => {
    const p = req.body;
    if (!safeText(p.name)) return res.status(400).json({ error: "Nama supplier wajib diisi." });
    const x = await db.insert(
      "INSERT INTO suppliers(name,phone,address) VALUES(?,?,?)",
      safeText(p.name),
      safeText(p.phone, 40),
      safeText(p.address, 240)
    );
    res.json({ id: x.lastInsertRowid });
  }));

  app.post("/api/sales", auth, wrap(async (req, res) => {
    try {
      const result = await db.transaction(async tx => {
        const body = req.body;
        const items = Array.isArray(body.items) ? body.items : [];
        if (!items.length) throw Error("Keranjang masih kosong.");
        let subtotal = 0, costTotal = 0;
        const prepared = [];
        for (const row of items) {
          const prodId = toValidId(row.product_id);
          const p = prodId ? await tx.get(`SELECT * FROM products WHERE id=? AND active=1${db.forUpdate}`, prodId) : null;
          const qty = Number(row.qty);
          if (!p || !Number.isFinite(qty) || qty <= 0) throw Error("Produk atau jumlah tidak valid.");
          if (p.stock < qty) throw Error(`Stok ${p.name} tidak mencukupi.`);
          const price = row.price === undefined ? p.sell_price : rupiah(row.price);
          if (price < 0) throw Error("Harga tidak valid.");
          const line = Math.round(price * qty);
          subtotal += line;
          costTotal += Math.round(p.buy_price * qty);
          prepared.push({ p, qty, price, line });
        }
        const discount = Math.min(subtotal, Math.max(0, rupiah(body.discount)));
        const total = subtotal - discount;
        const paid = rupiah(body.paid);
        if (paid < total) throw Error("Pembayaran kurang.");
        const inv = invoice("WM-PJL");
        const custId = toValidId(body.customer_id);
        const s = await tx.insert(
          "INSERT INTO sales(invoice,customer_id,subtotal,discount,total,paid,change_amount,payment_method,note) VALUES(?,?,?,?,?,?,?,?,?)",
          inv,
          custId,
          subtotal,
          discount,
          total,
          paid,
          paid - total,
          safeText(body.payment_method, 30) || "Tunai",
          safeText(body.note)
        );
        const saleId = s.lastInsertRowid;
        for (const x of prepared) {
          await tx.insert(
            "INSERT INTO sale_items(sale_id,product_id,product_name,qty,price,cost,line_total) VALUES(?,?,?,?,?,?,?)",
            saleId, x.p.id, x.p.name, x.qty, x.price, x.p.buy_price, x.line
          );
          await tx.run("UPDATE products SET stock=stock-? WHERE id=?", x.qty, x.p.id);
          await tx.insert("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'penjualan',?,?,?)", x.p.id, -x.qty, inv, "Penjualan");
        }
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "Penjualan " + inv, "Kas/Bank", total, 0);
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "Penjualan " + inv, "Penjualan", 0, total);
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "HPP " + inv, "Harga Pokok Penjualan", costTotal, 0);
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "HPP " + inv, "Persediaan Barang Dagang", 0, costTotal);
        return { id: saleId, invoice: inv, total, change: paid - total, cost: costTotal };
      });
      res.json(result);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  }));

  app.get("/api/sales", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT s.*,c.name customer FROM sales s LEFT JOIN customers c ON c.id=s.customer_id ORDER BY s.id DESC LIMIT 250"));
  }));

  app.get("/api/sales/:id", auth, wrap(async (req, res) => {
    const id = toValidId(req.params.id);
    const sale = id ? await db.get("SELECT * FROM sales WHERE id=?", id) : null;
    if (!sale) return res.status(404).json({ error: "Transaksi tidak ditemukan." });
    sale.items = await db.all("SELECT * FROM sale_items WHERE sale_id=?", sale.id);
    res.json(sale);
  }));

  app.delete("/api/sales/:id", auth, admin, wrap(async (req, res) => {
    const saleId = toValidId(req.params.id);
    if (!saleId) return res.status(404).json({ error: "Transaksi penjualan tidak ditemukan." });
    try {
      const result = await db.transaction(async tx => {
        const sale = await tx.get(`SELECT * FROM sales WHERE id=?${db.forUpdate}`, saleId);
        if (!sale) { const e = Error("Transaksi penjualan tidak ditemukan."); e.status = 404; throw e; }
        const items = await tx.all("SELECT * FROM sale_items WHERE sale_id=?", saleId);
        for (const item of items) {
          await tx.run("UPDATE products SET stock=stock+? WHERE id=?", item.qty, item.product_id);
        }
        await tx.run("DELETE FROM sale_items WHERE sale_id=?", saleId);
        await tx.run("DELETE FROM sales WHERE id=?", saleId);
        await tx.run("DELETE FROM stock_moves WHERE reference=?", sale.invoice);
        await tx.run("DELETE FROM journal_entries WHERE ref=?", sale.invoice);
        return { ok: true, invoice: sale.invoice };
      });
      res.json(result);
    } catch (e) {
      res.status(e.status || 400).json({ error: e.message });
    }
  }));

  app.post("/api/purchases", auth, wrap(async (req, res) => {
    try {
      const result = await db.transaction(async tx => {
        const body = req.body;
        const items = Array.isArray(body.items) ? body.items : [];
        if (!items.length) throw Error("Barang pembelian belum diisi.");
        let subtotal = 0;
        const prepared = [];
        for (const row of items) {
          const prodId = toValidId(row.product_id);
          const p = prodId ? await tx.get(`SELECT * FROM products WHERE id=?${db.forUpdate}`, prodId) : null;
          const qty = Number(row.qty);
          const cost = rupiah(row.cost ?? p?.buy_price);
          if (!p || qty <= 0 || !Number.isFinite(qty)) throw Error("Item pembelian tidak valid.");
          const line = Math.round(qty * cost);
          subtotal += line;
          prepared.push({ p, qty, cost, line });
        }
        const paid = Math.min(subtotal, rupiah(body.paid));
        const inv = invoice("WM-BEL");
        const supId = toValidId(body.supplier_id);
        const x = await tx.insert(
          "INSERT INTO purchases(invoice,supplier_id,subtotal,paid,total,note) VALUES(?,?,?,?,?,?)",
          inv, supId, subtotal, paid, subtotal, safeText(body.note)
        );
        for (const a of prepared) {
          await tx.insert(
            "INSERT INTO purchase_items(purchase_id,product_id,product_name,qty,cost,line_total) VALUES(?,?,?,?,?,?)",
            x.lastInsertRowid, a.p.id, a.p.name, a.qty, a.cost, a.line
          );
          await tx.run("UPDATE products SET stock=stock+?,buy_price=? WHERE id=?", a.qty, a.cost, a.p.id);
          await tx.insert("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'pembelian',?,?,?)", a.p.id, a.qty, inv, "Pembelian");
        }
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "Pembelian " + inv, "Persediaan Barang Dagang", subtotal, 0);
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "Pembelian " + inv, "Kas/Bank", 0, paid);
        if (subtotal > paid) {
          await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", inv, "Pembelian " + inv, "Utang Usaha", 0, subtotal - paid);
        }
        return { invoice: inv, total: subtotal };
      });
      res.json(result);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  }));

  app.get("/api/purchases", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT p.*,s.name supplier FROM purchases p LEFT JOIN suppliers s ON s.id=p.supplier_id ORDER BY p.id DESC LIMIT 250"));
  }));

  app.delete("/api/purchases/:id", auth, admin, wrap(async (req, res) => {
    const purchaseId = toValidId(req.params.id);
    if (!purchaseId) return res.status(404).json({ error: "Transaksi pembelian tidak ditemukan." });
    try {
      const result = await db.transaction(async tx => {
        const purchase = await tx.get(`SELECT * FROM purchases WHERE id=?${db.forUpdate}`, purchaseId);
        if (!purchase) { const e = Error("Transaksi pembelian tidak ditemukan."); e.status = 404; throw e; }
        const items = await tx.all("SELECT * FROM purchase_items WHERE purchase_id=?", purchaseId);
        for (const item of items) {
          const p = await tx.get(`SELECT stock FROM products WHERE id=?${db.forUpdate}`, item.product_id);
          if (p && p.stock < item.qty) throw Error(`Stok ${item.product_name} sudah terpakai sebagian, pembelian tidak dapat dihapus.`);
          await tx.run("UPDATE products SET stock=stock-? WHERE id=?", item.qty, item.product_id);
        }
        await tx.run("DELETE FROM purchase_items WHERE purchase_id=?", purchaseId);
        await tx.run("DELETE FROM purchases WHERE id=?", purchaseId);
        await tx.run("DELETE FROM stock_moves WHERE reference=?", purchase.invoice);
        await tx.run("DELETE FROM journal_entries WHERE ref=?", purchase.invoice);
        return { ok: true, invoice: purchase.invoice };
      });
      res.json(result);
    } catch (e) {
      res.status(e.status || 400).json({ error: e.message });
    }
  }));

  app.post("/api/cash", auth, wrap(async (req, res) => {
    const type = req.body.type === "keluar" ? "keluar" : "masuk";
    const amount = rupiah(req.body.amount);
    if (amount <= 0) return res.status(400).json({ error: "Nominal harus lebih dari nol." });
    const category = safeText(req.body.category, 60) || "Operasional";
    const desc = safeText(req.body.description);
    const id = await db.transaction(async tx => {
      const x = await tx.insert("INSERT INTO cash_entries(type,category,description,amount) VALUES(?,?,?,?)", type, category, desc, amount);
      const ref = "KAS-" + x.lastInsertRowid;
      if (type === "masuk") {
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Kas masuk", "Kas/Bank", amount, 0);
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Kas masuk", safeText(req.body.category, 60) || "Pendapatan lain-lain", 0, amount);
      } else {
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Kas keluar", safeText(req.body.category, 60) || "Beban operasional", amount, 0);
        await tx.insert("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)", ref, "Kas keluar", "Kas/Bank", 0, amount);
      }
      return x.lastInsertRowid;
    });
    res.json({ id });
  }));

  app.get("/api/cash", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT * FROM cash_entries ORDER BY id DESC LIMIT 250"));
  }));

  app.delete("/api/cash/:id", auth, admin, wrap(async (req, res) => {
    const cashId = toValidId(req.params.id);
    if (!cashId) return res.status(404).json({ error: "Transaksi kas tidak ditemukan." });
    try {
      const result = await db.transaction(async tx => {
        const entry = await tx.get(`SELECT * FROM cash_entries WHERE id=?${db.forUpdate}`, cashId);
        if (!entry) { const e = Error("Transaksi kas tidak ditemukan."); e.status = 404; throw e; }
        await tx.run("DELETE FROM cash_entries WHERE id=?", cashId);
        await tx.run("DELETE FROM journal_entries WHERE ref=?", "KAS-" + cashId);
        return { ok: true, id: cashId };
      });
      res.json(result);
    } catch (e) {
      res.status(e.status || 400).json({ error: e.message });
    }
  }));

  app.get("/api/stock-moves", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT m.*,p.name product FROM stock_moves m JOIN products p ON p.id=m.product_id ORDER BY m.id DESC LIMIT 300"));
  }));

  app.get("/api/reports", auth, wrap(async (req, res) => {
    const from = safeText(req.query.from, 10) || new Date().toISOString().slice(0, 8) + "01";
    const to = safeText(req.query.to, 10) || new Date().toISOString().slice(0, 10);
    const sales = (await db.get(`SELECT COALESCE(SUM(total),0) n FROM sales WHERE ${dateCreated} BETWEEN ? AND ?`, from, to)).n;
    const hpp = (await db.get(`SELECT COALESCE(SUM(si.cost*si.qty),0) n FROM sale_items si JOIN sales s ON s.id=si.sale_id WHERE ${dateSalesCreated} BETWEEN ? AND ?`, from, to)).n;
    const otherIncome = (await db.get(`SELECT COALESCE(SUM(amount),0) n FROM cash_entries WHERE type='masuk' AND ${dateCreated} BETWEEN ? AND ?`, from, to)).n;
    const expenses = (await db.get(`SELECT COALESCE(SUM(amount),0) n FROM cash_entries WHERE type='keluar' AND ${dateCreated} BETWEEN ? AND ?`, from, to)).n;
    const purchases = (await db.get(`SELECT COALESCE(SUM(total),0) n FROM purchases WHERE ${dateCreated} BETWEEN ? AND ?`, from, to)).n;
    const stock = (await db.get("SELECT COALESCE(SUM(stock*buy_price),0) n FROM products WHERE active=1")).n;
    const salesCount = (await db.get(`SELECT COUNT(*) n FROM sales WHERE ${dateCreated} BETWEEN ? AND ?`, from, to)).n;
    res.json({ from, to, sales, hpp, grossProfit: sales - hpp, otherIncome, expenses, netProfit: sales - hpp + otherIncome - expenses, purchases, stock, salesCount });
  }));

  app.get("/api/reports/journal", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT * FROM journal_entries ORDER BY id DESC LIMIT 500"));
  }));

  app.get("/api/reports/stock", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT id,sku,name,category,unit,stock,min_stock,buy_price,sell_price,stock*buy_price stock_value FROM products WHERE active=1 ORDER BY name"));
  }));

  app.get("/api/reports/balance", auth, wrap(async (req, res) => {
    res.json(await db.all("SELECT account,SUM(debit) debit,SUM(credit) credit FROM journal_entries GROUP BY account ORDER BY account"));
  }));

  app.get("/api/export/sales.csv", auth, wrap(async (req, res) => {
    const rows = await db.all("SELECT invoice,created_at,total,paid,change_amount,payment_method FROM sales ORDER BY id DESC");
    const csv = [
      "Invoice,Tanggal,Total,Dibayar,Kembalian,Metode",
      ...rows.map(r => [r.invoice, r.created_at, r.total, r.paid, r.change_amount, r.payment_method].map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
    ].join("\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="wira-mart-penjualan.csv"');
    res.send("\uFEFF" + csv);
  }));

  app.use("/api", (req, res) => res.status(404).json({ error: "Endpoint tidak ditemukan." }));
  app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

  app.use((err, req, res, next) => {
    console.error("Server error:", err);
    if (res.headersSent) return next(err);
    res.status(err.status || 500).json({ error: "Terjadi kesalahan pada server." });
  });

  return app;
}

async function start() {
  const db = await initDatabase(__dirname);
  await bootstrapData(db);
  const app = createApp(db);

  const server = app.listen(PORT, HOST, () => {
    const storageInfo = db.dialect === "postgres" ? "PostgreSQL (DATABASE_URL)" : `SQLite (${db.dataDir})`;
    console.log(`Wira Mart ERP berjalan di http://localhost:${PORT} [${storageInfo}]`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await db.close().catch(() => {});
      process.exit(0);
    });
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

if (require.main === module) {
  start().catch(err => {
    console.error("Gagal memulai Wira Mart ERP:", err);
    process.exit(1);
  });
}

module.exports = { createApp, bootstrapData };
