require("dotenv").config();
const express = require("express");
const session = require("express-session");
const SQLiteStore = require("connect-sqlite3")(session);
const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
fs.mkdirSync(DATA_DIR, {recursive:true});
const db = new Database(path.join(DATA_DIR, "wira-mart.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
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
`);

const userCount = db.prepare("SELECT COUNT(*) n FROM users").get().n;
if (!userCount) {
 const username = process.env.ADMIN_USERNAME || "admin";
 const password = process.env.ADMIN_PASSWORD || "GantiPassword123!";
 const hash = bcrypt.hashSync(password, 12);
 db.prepare("INSERT INTO users(name,username,password_hash,role) VALUES(?,?,?,'admin')")
   .run(process.env.ADMIN_NAME || "Administrator", username, hash);
 console.log(`Akun awal dibuat: username=${username}. Atur password melalui .env sebelum dipakai.`);
}
const seedCount = db.prepare("SELECT COUNT(*) n FROM products").get().n;
if (!seedCount && process.env.SEED_DEMO_PRODUCTS === "true") {
 const seed = [
  ["GAL-001","Air Galon Isi Ulang","Air Minum","galon",4500,7000,80,10],
  ["GAL-002","Air Mineral Galon 19L","Air Minum","galon",17000,22000,20,5],
  ["MIN-001","Air Mineral 600ml","Minuman","botol",2200,3500,48,12],
  ["GAS-003","Gas LPG 3 Kg","Gas","tabung",19000,22000,15,4],
  ["SEM-001","Beras 5 Kg","Sembako","karung",65000,72000,10,2]
 ];
 const ins=db.prepare("INSERT INTO products(sku,name,category,unit,buy_price,sell_price,stock,min_stock) VALUES(?,?,?,?,?,?,?,?)");
 const tx=db.transaction(rows=>rows.forEach(r=>ins.run(...r))); tx(seed);
}
app.use(helmet({contentSecurityPolicy:{directives:{
 defaultSrc:["'self'"], styleSrc:["'self'","'unsafe-inline'"], scriptSrc:["'self'","'unsafe-inline'"],
 imgSrc:["'self'","data:"], connectSrc:["'self'"]
}}}));
app.use(express.json({limit:"1mb"}));
app.use(express.urlencoded({extended:false}));
app.use(session({
 store:new SQLiteStore({db:"sessions.sqlite",dir:DATA_DIR}),
 secret:process.env.SESSION_SECRET || "development-only-change-this-secret-before-deploying",
 resave:false, saveUninitialized:false,
 cookie:{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:8*60*60*1000}
}));
app.use("/api/login",rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false}));
app.use(express.static(path.join(__dirname,"public")));

const auth=(req,res,next)=>{if(!req.session.user)return res.status(401).json({error:"Silakan login kembali."});next();};
const admin=(req,res,next)=>{if(req.session.user?.role!=="admin")return res.status(403).json({error:"Akses ditolak."});next();};
const rupiah=n=>Math.round(Number(n)||0);
const safeText=(v,max=180)=>String(v??"").trim().slice(0,max);
const invoice=(prefix)=>`${prefix}-${new Date().toISOString().replace(/[-:TZ.]/g,"").slice(0,14)}-${Math.floor(Math.random()*900+100)}`;

app.post("/api/login",(req,res)=>{
 const username=safeText(req.body.username,60), password=String(req.body.password||"");
 const user=db.prepare("SELECT id,name,username,password_hash,role FROM users WHERE username=? AND active=1").get(username);
 if(!user || !bcrypt.compareSync(password,user.password_hash))return res.status(401).json({error:"Username atau password salah."});
 req.session.regenerate(err=>{if(err)return res.status(500).json({error:"Gagal membuat sesi."});req.session.user={id:user.id,name:user.name,username:user.username,role:user.role};res.json({user:req.session.user});});
});
app.post("/api/logout",auth,(req,res)=>req.session.destroy(()=>res.json({ok:true})));
app.get("/api/me",(req,res)=>res.json({user:req.session.user||null}));
app.get("/api/dashboard",auth,(req,res)=>{
 const today=new Date().toISOString().slice(0,10);
 const sales=db.prepare("SELECT COALESCE(SUM(total),0) total,COUNT(*) count FROM sales WHERE date(created_at)=?").get(today);
 const purchases=db.prepare("SELECT COALESCE(SUM(total),0) total FROM purchases WHERE date(created_at)=?").get(today);
 const low=db.prepare("SELECT COUNT(*) n FROM products WHERE active=1 AND (stock<10 OR (min_stock>0 AND stock<=min_stock))").get().n;
 const stockValue=db.prepare("SELECT COALESCE(SUM(stock*buy_price),0) value FROM products WHERE active=1").get().value;
 const recent=db.prepare("SELECT invoice,total,payment_method,created_at FROM sales ORDER BY id DESC LIMIT 8").all();
 res.json({sales,purchases,low,stockValue,recent});
});
app.get("/api/products",auth,(req,res)=>res.json(db.prepare("SELECT * FROM products WHERE active=1 ORDER BY name").all()));
app.post("/api/products",auth,admin,(req,res)=>{
 const p=req.body; const name=safeText(p.name), sku=safeText(p.sku,40)||null;
 if(!name)return res.status(400).json({error:"Nama produk wajib diisi."});
 try{
  const info=db.prepare("INSERT INTO products(sku,name,category,unit,buy_price,sell_price,stock,min_stock) VALUES(?,?,?,?,?,?,?,?)")
   .run(sku,name,safeText(p.category,60)||"Umum",safeText(p.unit,20)||"pcs",rupiah(p.buy_price),rupiah(p.sell_price),Math.max(0,Number(p.stock)||0),Math.max(0,Number(p.min_stock)||0));
  if(Number(p.stock)>0)db.prepare("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'saldo_awal',?,?,?)").run(info.lastInsertRowid,Number(p.stock),"OPENING","Stok awal");
  res.json({id:info.lastInsertRowid});
 }catch(e){res.status(400).json({error:e.code==="SQLITE_CONSTRAINT_UNIQUE"?"SKU sudah digunakan.":"Tidak dapat menyimpan produk."});}
});
app.put("/api/products/:id",auth,admin,(req,res)=>{
 const p=req.body;
 const info=db.prepare("UPDATE products SET sku=?,name=?,category=?,unit=?,buy_price=?,sell_price=?,min_stock=? WHERE id=? AND active=1")
 .run(safeText(p.sku,40)||null,safeText(p.name),safeText(p.category,60),safeText(p.unit,20),rupiah(p.buy_price),rupiah(p.sell_price),Math.max(0,Number(p.min_stock)||0),Number(req.params.id));
 if(!info.changes)return res.status(404).json({error:"Produk tidak ditemukan."});res.json({ok:true});
});
const reduceProductStock=db.transaction((id,body)=>{
 const p=db.prepare("SELECT * FROM products WHERE id=? AND active=1").get(Number(id));
 if(!p){const e=Error("Produk tidak ditemukan.");e.status=404;throw e;}
 const qty=Number(body.qty);
 if(!Number.isFinite(qty)||qty<=0)throw Error("Jumlah pengurangan stok harus lebih dari nol.");
 if(p.stock<qty)throw Error(`Stok ${p.name} tidak mencukupi (tersedia ${p.stock} ${p.unit}).`);
 const nextStock=Math.max(0,Math.round((p.stock-qty)*10000)/10000);
 db.prepare("UPDATE products SET stock=? WHERE id=?").run(nextStock,p.id);
 const ref=invoice("WM-ADJ");
 const reason=safeText(body.note,180)||"Pengurangan stok manual";
 db.prepare("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'penyesuaian',?,?,?)").run(p.id,-qty,ref,reason);
 const adjCost=Math.round(qty*p.buy_price);
 if(adjCost>0){
  const j=db.prepare("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)");
  j.run(ref,"Penyesuaian stok "+p.name,"Penyesuaian Persediaan",adjCost,0);
  j.run(ref,"Penyesuaian stok "+p.name,"Persediaan Barang Dagang",0,adjCost);
 }
 return {ok:true,reference:ref,stock:nextStock};
});
app.post("/api/products/:id/reduce-stock",auth,admin,(req,res)=>{
 try{res.json(reduceProductStock(req.params.id,req.body));}
 catch(e){res.status(e.status||400).json({error:e.message});}
});
const deleteProduct=db.transaction(id=>{
 const p=db.prepare("SELECT * FROM products WHERE id=? AND active=1").get(Number(id));
 if(!p){const e=Error("Persediaan tidak ditemukan.");e.status=404;throw e;}
 if(p.stock>0){
  const ref=invoice("WM-DEL");
  db.prepare("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'hapus_persediaan',?,?,?)").run(p.id,-p.stock,ref,"Hapus persediaan");
  const adjCost=Math.round(p.stock*p.buy_price);
  if(adjCost>0){
   const j=db.prepare("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)");
   j.run(ref,"Hapus persediaan "+p.name,"Penyesuaian Persediaan",adjCost,0);
   j.run(ref,"Hapus persediaan "+p.name,"Persediaan Barang Dagang",0,adjCost);
  }
 }
 db.prepare("UPDATE products SET active=0,stock=0,sku=NULL WHERE id=?").run(p.id);
 return {ok:true,name:p.name};
});
app.delete("/api/products/:id",auth,admin,(req,res)=>{
 try{res.json(deleteProduct(req.params.id));}
 catch(e){res.status(e.status||400).json({error:e.message});}
});
app.get("/api/customers",auth,(req,res)=>res.json(db.prepare("SELECT * FROM customers ORDER BY name").all()));
app.post("/api/customers",auth,(req,res)=>{const p=req.body;if(!safeText(p.name))return res.status(400).json({error:"Nama pelanggan wajib diisi."});const x=db.prepare("INSERT INTO customers(name,phone,address) VALUES(?,?,?)").run(safeText(p.name),safeText(p.phone,40),safeText(p.address,240));res.json({id:x.lastInsertRowid});});
app.get("/api/suppliers",auth,(req,res)=>res.json(db.prepare("SELECT * FROM suppliers ORDER BY name").all()));
app.post("/api/suppliers",auth,(req,res)=>{const p=req.body;if(!safeText(p.name))return res.status(400).json({error:"Nama supplier wajib diisi."});const x=db.prepare("INSERT INTO suppliers(name,phone,address) VALUES(?,?,?)").run(safeText(p.name),safeText(p.phone,40),safeText(p.address,240));res.json({id:x.lastInsertRowid});});

const createSale=db.transaction((body,user)=>{
 const items=Array.isArray(body.items)?body.items:[];if(!items.length)throw Error("Keranjang masih kosong.");
 let subtotal=0,costTotal=0,prepared=[];
 for(const row of items){
  const p=db.prepare("SELECT * FROM products WHERE id=? AND active=1").get(Number(row.product_id));
  const qty=Number(row.qty);
  if(!p||!Number.isFinite(qty)||qty<=0)throw Error("Produk atau jumlah tidak valid.");
  if(p.stock<qty)throw Error(`Stok ${p.name} tidak mencukupi.`);
  const price=row.price===undefined?p.sell_price:rupiah(row.price);
  if(price<0)throw Error("Harga tidak valid.");
  const line=Math.round(price*qty);subtotal+=line;costTotal+=Math.round(p.buy_price*qty);
  prepared.push({p,qty,price,line});
 }
 const discount=Math.min(subtotal,Math.max(0,rupiah(body.discount))),total=subtotal-discount,paid=rupiah(body.paid);
 if(paid<total)throw Error("Pembayaran kurang.");
 const inv=invoice("WM-PJL");
 const s=db.prepare("INSERT INTO sales(invoice,customer_id,subtotal,discount,total,paid,change_amount,payment_method,note) VALUES(?,?,?,?,?,?,?,?,?)")
 .run(inv,body.customer_id?Number(body.customer_id):null,subtotal,discount,total,paid,paid-total,safeText(body.payment_method,30)||"Tunai",safeText(body.note));
 const saleId=s.lastInsertRowid;
 for(const x of prepared){
  db.prepare("INSERT INTO sale_items(sale_id,product_id,product_name,qty,price,cost,line_total) VALUES(?,?,?,?,?,?,?)").run(saleId,x.p.id,x.p.name,x.qty,x.price,x.p.buy_price,x.line);
  db.prepare("UPDATE products SET stock=stock-? WHERE id=?").run(x.qty,x.p.id);
  db.prepare("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'penjualan',?,?,?)").run(x.p.id,-x.qty,inv,"Penjualan");
 }
 const j=db.prepare("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)");
 j.run(inv,"Penjualan "+inv,"Kas/Bank",total,0);
 j.run(inv,"Penjualan "+inv,"Penjualan",0,total);
 j.run(inv,"HPP "+inv,"Harga Pokok Penjualan",costTotal,0);
 j.run(inv,"HPP "+inv,"Persediaan Barang Dagang",0,costTotal);
 return {id:saleId,invoice:inv,total,change:paid-total,cost:costTotal};
});
app.post("/api/sales",auth,(req,res)=>{try{res.json(createSale(req.body,req.session.user));}catch(e){res.status(400).json({error:e.message});}});
app.get("/api/sales",auth,(req,res)=>res.json(db.prepare("SELECT s.*,c.name customer FROM sales s LEFT JOIN customers c ON c.id=s.customer_id ORDER BY s.id DESC LIMIT 250").all()));
app.get("/api/sales/:id",auth,(req,res)=>{const sale=db.prepare("SELECT * FROM sales WHERE id=?").get(req.params.id);if(!sale)return res.status(404).json({error:"Transaksi tidak ditemukan."});sale.items=db.prepare("SELECT * FROM sale_items WHERE sale_id=?").all(sale.id);res.json(sale);});

const deleteSale=db.transaction(id=>{
 const saleId=Number(id);
 const sale=db.prepare("SELECT * FROM sales WHERE id=?").get(saleId);
 if(!sale){const e=Error("Transaksi penjualan tidak ditemukan.");e.status=404;throw e;}
 const items=db.prepare("SELECT * FROM sale_items WHERE sale_id=?").all(saleId);
 for(const item of items){
  db.prepare("UPDATE products SET stock=stock+? WHERE id=?").run(item.qty,item.product_id);
 }
 db.prepare("DELETE FROM sale_items WHERE sale_id=?").run(saleId);
 db.prepare("DELETE FROM sales WHERE id=?").run(saleId);
 db.prepare("DELETE FROM stock_moves WHERE reference=?").run(sale.invoice);
 db.prepare("DELETE FROM journal_entries WHERE ref=?").run(sale.invoice);
 return {ok:true,invoice:sale.invoice};
});
app.delete("/api/sales/:id",auth,admin,(req,res)=>{try{res.json(deleteSale(req.params.id));}catch(e){res.status(e.status||400).json({error:e.message});}});

const createPurchase=db.transaction(body=>{
 const items=Array.isArray(body.items)?body.items:[];if(!items.length)throw Error("Barang pembelian belum diisi.");
 let subtotal=0,prepared=[];
 for(const row of items){const p=db.prepare("SELECT * FROM products WHERE id=?").get(Number(row.product_id));const qty=Number(row.qty),cost=rupiah(row.cost??p?.buy_price);if(!p||qty<=0||!Number.isFinite(qty))throw Error("Item pembelian tidak valid.");const line=Math.round(qty*cost);subtotal+=line;prepared.push({p,qty,cost,line});}
 const paid=Math.min(subtotal,rupiah(body.paid)),inv=invoice("WM-BEL");
 const x=db.prepare("INSERT INTO purchases(invoice,supplier_id,subtotal,paid,total,note) VALUES(?,?,?,?,?,?)").run(inv,body.supplier_id?Number(body.supplier_id):null,subtotal,paid,subtotal,safeText(body.note));
 for(const a of prepared){db.prepare("INSERT INTO purchase_items(purchase_id,product_id,product_name,qty,cost,line_total) VALUES(?,?,?,?,?,?)").run(x.lastInsertRowid,a.p.id,a.p.name,a.qty,a.cost,a.line);db.prepare("UPDATE products SET stock=stock+?,buy_price=? WHERE id=?").run(a.qty,a.cost,a.p.id);db.prepare("INSERT INTO stock_moves(product_id,type,qty,reference,note) VALUES(?,'pembelian',?,?,?)").run(a.p.id,a.qty,inv,"Pembelian");}
 const j=db.prepare("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)");
 j.run(inv,"Pembelian "+inv,"Persediaan Barang Dagang",subtotal,0);j.run(inv,"Pembelian "+inv,"Kas/Bank",0,paid);if(subtotal>paid)j.run(inv,"Pembelian "+inv,"Utang Usaha",0,subtotal-paid);
 return {invoice:inv,total:subtotal};
});
app.post("/api/purchases",auth,(req,res)=>{try{res.json(createPurchase(req.body));}catch(e){res.status(400).json({error:e.message});}});
app.get("/api/purchases",auth,(req,res)=>res.json(db.prepare("SELECT p.*,s.name supplier FROM purchases p LEFT JOIN suppliers s ON s.id=p.supplier_id ORDER BY p.id DESC LIMIT 250").all()));

const deletePurchase=db.transaction(id=>{
 const purchaseId=Number(id);
 const purchase=db.prepare("SELECT * FROM purchases WHERE id=?").get(purchaseId);
 if(!purchase){const e=Error("Transaksi pembelian tidak ditemukan.");e.status=404;throw e;}
 const items=db.prepare("SELECT * FROM purchase_items WHERE purchase_id=?").all(purchaseId);
 for(const item of items){
  const p=db.prepare("SELECT stock FROM products WHERE id=?").get(item.product_id);
  if(p&&p.stock<item.qty)throw Error(`Stok ${item.product_name} sudah terpakai sebagian, pembelian tidak dapat dihapus.`);
  db.prepare("UPDATE products SET stock=stock-? WHERE id=?").run(item.qty,item.product_id);
 }
 db.prepare("DELETE FROM purchase_items WHERE purchase_id=?").run(purchaseId);
 db.prepare("DELETE FROM purchases WHERE id=?").run(purchaseId);
 db.prepare("DELETE FROM stock_moves WHERE reference=?").run(purchase.invoice);
 db.prepare("DELETE FROM journal_entries WHERE ref=?").run(purchase.invoice);
 return {ok:true,invoice:purchase.invoice};
});
app.delete("/api/purchases/:id",auth,admin,(req,res)=>{try{res.json(deletePurchase(req.params.id));}catch(e){res.status(e.status||400).json({error:e.message});}});

app.post("/api/cash",auth,(req,res)=>{
 const type=req.body.type==="keluar"?"keluar":"masuk",amount=rupiah(req.body.amount);
 if(amount<=0)return res.status(400).json({error:"Nominal harus lebih dari nol."});
 const x=db.prepare("INSERT INTO cash_entries(type,category,description,amount) VALUES(?,?,?,?)").run(type,safeText(req.body.category,60)||"Operasional",safeText(req.body.description),amount);
 const j=db.prepare("INSERT INTO journal_entries(ref,description,account,debit,credit) VALUES(?,?,?,?,?)");
 if(type==="masuk"){j.run("KAS-"+x.lastInsertRowid,"Kas masuk","Kas/Bank",amount,0);j.run("KAS-"+x.lastInsertRowid,"Kas masuk",safeText(req.body.category,60)||"Pendapatan lain-lain",0,amount);}
 else{j.run("KAS-"+x.lastInsertRowid,"Kas keluar",safeText(req.body.category,60)||"Beban operasional",amount,0);j.run("KAS-"+x.lastInsertRowid,"Kas keluar","Kas/Bank",0,amount);}
 res.json({id:x.lastInsertRowid});
});
app.get("/api/cash",auth,(req,res)=>res.json(db.prepare("SELECT * FROM cash_entries ORDER BY id DESC LIMIT 250").all()));

const deleteCash=db.transaction(id=>{
 const cashId=Number(id);
 const entry=db.prepare("SELECT * FROM cash_entries WHERE id=?").get(cashId);
 if(!entry){const e=Error("Transaksi kas tidak ditemukan.");e.status=404;throw e;}
 db.prepare("DELETE FROM cash_entries WHERE id=?").run(cashId);
 db.prepare("DELETE FROM journal_entries WHERE ref=?").run("KAS-"+cashId);
 return {ok:true,id:cashId};
});
app.delete("/api/cash/:id",auth,admin,(req,res)=>{try{res.json(deleteCash(req.params.id));}catch(e){res.status(e.status||400).json({error:e.message});}});
app.get("/api/stock-moves",auth,(req,res)=>res.json(db.prepare("SELECT m.*,p.name product FROM stock_moves m JOIN products p ON p.id=m.product_id ORDER BY m.id DESC LIMIT 300").all()));

app.get("/api/reports",auth,(req,res)=>{
 const from=safeText(req.query.from,10)||new Date().toISOString().slice(0,8)+"01";
 const to=safeText(req.query.to,10)||new Date().toISOString().slice(0,10);
 const sales=db.prepare("SELECT COALESCE(SUM(total),0) n FROM sales WHERE date(created_at) BETWEEN ? AND ?").get(from,to).n;
 const hpp=db.prepare("SELECT COALESCE(SUM(si.cost*si.qty),0) n FROM sale_items si JOIN sales s ON s.id=si.sale_id WHERE date(s.created_at) BETWEEN ? AND ?").get(from,to).n;
 const otherIncome=db.prepare("SELECT COALESCE(SUM(amount),0) n FROM cash_entries WHERE type='masuk' AND date(created_at) BETWEEN ? AND ?").get(from,to).n;
 const expenses=db.prepare("SELECT COALESCE(SUM(amount),0) n FROM cash_entries WHERE type='keluar' AND date(created_at) BETWEEN ? AND ?").get(from,to).n;
 const purchases=db.prepare("SELECT COALESCE(SUM(total),0) n FROM purchases WHERE date(created_at) BETWEEN ? AND ?").get(from,to).n;
 const stock=db.prepare("SELECT COALESCE(SUM(stock*buy_price),0) n FROM products WHERE active=1").get().n;
 const salesCount=db.prepare("SELECT COUNT(*) n FROM sales WHERE date(created_at) BETWEEN ? AND ?").get(from,to).n;
 res.json({from,to,sales,hpp,grossProfit:sales-hpp,otherIncome,expenses,netProfit:sales-hpp+otherIncome-expenses,purchases,stock,salesCount});
});
app.get("/api/reports/journal",auth,(req,res)=>res.json(db.prepare("SELECT * FROM journal_entries ORDER BY id DESC LIMIT 500").all()));
app.get("/api/reports/stock",auth,(req,res)=>res.json(db.prepare("SELECT id,sku,name,category,unit,stock,min_stock,buy_price,sell_price,stock*buy_price stock_value FROM products WHERE active=1 ORDER BY name").all()));
app.get("/api/reports/balance",auth,(req,res)=>{
 const rows=db.prepare("SELECT account,SUM(debit) debit,SUM(credit) credit FROM journal_entries GROUP BY account ORDER BY account").all();
 res.json(rows);
});
app.get("/api/export/sales.csv",auth,(req,res)=>{
 const rows=db.prepare("SELECT invoice,created_at,total,paid,change_amount,payment_method FROM sales ORDER BY id DESC").all();
 const csv=["Invoice,Tanggal,Total,Dibayar,Kembalian,Metode",...rows.map(r=>[r.invoice,r.created_at,r.total,r.paid,r.change_amount,r.payment_method].map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(","))].join("\n");
 res.setHeader("Content-Type","text/csv; charset=utf-8");res.setHeader("Content-Disposition",'attachment; filename="wira-mart-penjualan.csv"');res.send("\uFEFF"+csv);
});
app.use("/api",(req,res)=>res.status(404).json({error:"Endpoint tidak ditemukan."}));
app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(PORT,()=>console.log(`Wira Mart ERP berjalan di http://localhost:${PORT}`));
