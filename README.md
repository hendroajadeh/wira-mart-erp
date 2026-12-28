# Wira Mart ERP

Starter ERP web responsif untuk depot air galon + minimarket, satu toko dan satu gudang. Backend Node.js/Express, database SQLite, autentikasi session, serta UI yang dapat digunakan dari komputer, tablet, dan HP.

## Fitur
- Login berbasis session dan password hash bcrypt.
- Dashboard penjualan, pembelian, stok menipis, dan nilai persediaan.
- Master produk dengan SKU, kategori, satuan, harga beli/jual, stok awal dan minimum.
- POS penjualan, keranjang, diskon, metode pembayaran, kembalian, invoice.
- Stok berkurang otomatis ketika penjualan tersimpan.
- Pembelian barang; stok dan harga beli diperbarui otomatis.
- Data pelanggan dan supplier.
- Kas masuk/keluar dan jurnal.
- Mutasi/kartu stok.
- Laporan laba rugi sederhana, nilai persediaan, jurnal, saldo akun.
- Ekspor penjualan CSV.
- Database SQLite tersimpan di `data/wira-mart.sqlite`.

## Persyaratan
Node.js 20 atau lebih baru dan npm.

## Instalasi lokal
1. Ekstrak ZIP.
2. Buka terminal di folder proyek.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env`.
5. Ganti `SESSION_SECRET` dengan string acak panjang dan ubah `ADMIN_PASSWORD`.
6. Jalankan `npm start`.
7. Buka `http://localhost:3000`.

Login awal mengikuti `ADMIN_USERNAME` dan `ADMIN_PASSWORD` pada `.env`. Jika `.env` tidak dibuat, aplikasi memakai nilai fallback pengembangan; jangan gunakan fallback untuk server publik.

## Backup
Matikan aplikasi, lalu salin folder `data/` ke lokasi backup aman. File database utama adalah `data/wira-mart.sqlite`.

## Penting sebelum dipakai untuk transaksi sungguhan
Ini adalah fondasi aplikasi operasional yang dapat dijalankan, bukan layanan cloud yang sudah di-host. Deploy di server HTTPS, set `NODE_ENV=production`, isi `SESSION_SECRET` yang kuat, gunakan password unik, batasi akses admin, dan siapkan backup berkala. Tambahkan pengujian, audit log, pemulihan password, manajemen user/role, validasi pajak, retur, piutang pelanggan, pembayaran utang supplier, rekonsiliasi kas/bank, dan laporan neraca/arus kas sebelum menjadi sistem akuntansi resmi.

### Batasan versi 1
- Akuntansi sederhana: jurnal otomatis penjualan/pembelian/kas, dan ringkasan laba rugi. Belum merupakan paket akuntansi lengkap atau pengganti pemeriksaan akuntan.
- Pembelian versi awal mendukung satu produk per transaksi.
- Pembayaran penjualan dicatat lunas; penjualan kredit/piutang pelanggan belum tersedia.
- Pembelian yang belum dibayar penuh membuat akun utang pada jurnal, tetapi pelunasan utang belum tersedia.
- Belum ada retur, multi-cabang, barcode scanner khusus, cetak thermal, pajak, dan multi-user UI.
- Kas masuk/keluar bebas kategori; pengguna harus memilih kategori yang tepat. Transaksi kas masuk generik tidak otomatis merepresentasikan seluruh jenis pendapatan akuntansi.


## Deploy online dengan noconfig.app (Zero-Config + Database)
Aplikasi mendukung **PostgreSQL** (`DATABASE_URL`) maupun **SQLite persisten** (`.data/`) secara otomatis:
1. Buka [noconfig.app](https://noconfig.app), login dengan GitHub, lalu **Import from GitHub** dan pilih repositori `hendroajadeh/wira-mart-erp`.
2. Di tab **Database**, aktifkan **PostgreSQL** bawaan (akan mengisi variabel `DATABASE_URL` otomatis ke aplikasi).
3. Di tab **Secrets**, tambahkan:
   - `SESSION_SECRET`: string acak panjang (minimal 32 karakter)
   - `ADMIN_NAME`: nama admin
   - `ADMIN_USERNAME`: username admin awal
   - `ADMIN_PASSWORD`: password admin awal
4. Aplikasi otomatis menjalankan `npm start` (`node server.js`), listen di `0.0.0.0:$PORT`, dan membuat seluruh tabel serta akun admin awal di PostgreSQL saat pertama kali menyala. *(Jika tanpa PostgreSQL, buat folder `.data/` agar SQLite persisten otomatis memakainya.)*

## Deploy online dengan Render
Repository ini menyertakan `render.yaml` untuk Render Blueprint. Saat membuat layanan, Render akan menyiapkan persistent disk di `/var/data`; database SQLite dan session tersimpan di disk tersebut. Tetapkan `ADMIN_PASSWORD` sebagai secret saat diminta. Jangan mengunggah file `.env` atau membagikan password. Persistent disk memerlukan paket berbayar Render; jangan deploy database SQLite pada filesystem sementara/free instance untuk data usaha penting.
