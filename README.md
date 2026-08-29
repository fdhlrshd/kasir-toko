x# Kasir Toko

Aplikasi kasir (Point of Sale) berbasis web untuk membantu pemilik toko mengelola transaksi penjualan, stok barang, dan laporan keuangan secara sederhana dan real-time.

Dibuat sebagai pengerjaan **Tes PKL Tahap 2**.

## ✨ Fitur Utama

- **Autentikasi** — Register & Login menggunakan NextAuth.js
- **Onboarding** — Pengisian data diri & nama toko saat pertama kali mendaftar
- **Manajemen Barang** — Kelola barang (CRUD), kategori, harga modal, harga jual, stok, dan stok minimum
- **Penjualan (Kasir)** — Transaksi multi-barang, kalkulasi total & kembalian otomatis, serta validasi stok
- **Riwayat Transaksi** — Cetak struk dan lihat detail histori transaksi
- **Dashboard** — Ringkasan omzet, statistik barang terlaris, dan grafik penjualan 7 hari terakhir
- **Pengaturan** — Edit profil pengguna, nama toko, dan kata sandi
- **Proteksi Multi-Toko** — Isolasi data tingkat server agar antar-toko tidak bisa melihat data satu sama lain
- **Tampilan Responsive** — Nyaman digunakan di HP (tersedia bottom navigation) maupun Laptop/PC

## 🛠️ Teknologi

- **Framework**: Next.js (App Router) & TypeScript
- **Database & ORM**: MySQL & Prisma
- **Autentikasi**: NextAuth.js (Credentials Provider) + bcrypt
- **UI & Grafik**: Tailwind CSS & Recharts

## 📋 Prasyarat

- **Node.js** v18.18 atau yang lebih baru
- **MySQL** (Laragon / XAMPP)
- **Git**

## 🚀 Cara Menjalankan Project

### 1. Clone Repository
```bash
git clone [https://github.com/fdhlrshd/kasir-toko.git](https://github.com/fdhlrshd/kasir-toko.git)
cd kasir-toko
2. Install Dependency
Bash
npm install

3. Buat Database MySQL
Buat database kosong baru di phpMyAdmin / Database Manager lokal  dengan nama:
kasir_toko

4. Setup Environment (.env)
Salin file .env.example menjadi .env:

Bash
cp .env.example .env
Buka file .env lalu sesuaikan konfigurasi koneksi database dan secret key:

Cuplikan kode
DATABASE_URL="mysql://root:@localhost:3306/kasir_toko"

DB_HOST="localhost"
DB_PORT="3306"
DB_USER="root"
DB_PASSWORD=""
DB_NAME="kasir_toko"

NEXTAUTH_SECRET="buat-string-acak-bebas-di-sini"
NEXTAUTH_URL="http://localhost:3000"

Untuk membuat NEXTAUTH_SECRET acak,  bisa menjalankan command ini di terminal:
Bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

5. Jalankan Migration Database
Jalankan perintah ini untuk membuat struktur tabel secara otomatis:

Bash
npx prisma migrate dev

6. Jalankan Aplikasi
Bash
npm run dev
Buka http://localhost:3000 pada browser .