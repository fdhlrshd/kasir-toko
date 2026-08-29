-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Waktu pembuatan: 27 Agu 2026 pada 02.59
-- Versi server: 8.0.30
-- Versi PHP: 8.4.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Basis data: `kasir_toko`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `barang`
--

CREATE TABLE `barang` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaBarang` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fotoUrl` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hargaModal` int NOT NULL,
  `hargaJual` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `kategori` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `stok` int NOT NULL DEFAULT '0',
  `stokMin` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `barang`
--

INSERT INTO `barang` (`id`, `userId`, `namaBarang`, `fotoUrl`, `hargaModal`, `hargaJual`, `createdAt`, `updatedAt`, `kategori`, `deskripsi`, `stok`, `stokMin`) VALUES
('cmsr6g9i100027oucab0oo0o8', 'cmsr0u8bg00007ouci9m6kj21', 'Noboo', '/uploads/1787627330008-956686696.jpg', 2800, 4000, '2026-08-13 07:08:58.777', '2026-08-25 05:14:07.336', 'Makanan & Minuman', NULL, 10, NULL),
('cmt3t6lc90000wsucg3lmpzwf', 'cmsr0u8bg00007ouci9m6kj21', 'Minyak', '/uploads/1787627317972-514477156.jpg', 20000, 21000, '2026-08-22 03:18:32.842', '2026-08-25 05:13:48.029', 'Sembako', NULL, 20, 10),
('cmt5w7zub0002z4ucwkwv4ljl', 'cmsr0u8bg00007ouci9m6kj21', 'Beras 10kg', '/uploads/1787627310056-856335165.jpg', 80000, 85000, '2026-08-23 14:19:09.491', '2026-08-25 04:06:05.039', 'Sembako', NULL, 100, 5);

-- --------------------------------------------------------

--
-- Struktur dari tabel `penjualan`
--

CREATE TABLE `penjualan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `totalHarga` int NOT NULL,
  `uangDiterima` int NOT NULL,
  `kembalian` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `penjualan`
--

INSERT INTO `penjualan` (`id`, `userId`, `totalHarga`, `uangDiterima`, `kembalian`, `createdAt`) VALUES
('cmsr6mxq700037oucg44vxusx', 'cmsr0u8bg00007ouci9m6kj21', 8000, 10000, 2000, '2026-08-13 07:14:10.111'),
('cmsr6wa8n00057oucid1es1q8', 'cmsr0u8bg00007ouci9m6kj21', 12000, 12000, 0, '2026-08-13 07:21:26.231'),
('cmt320lg100005cucq5py9x56', 'cmsr0u8bg00007ouci9m6kj21', 20000, 50000, 30000, '2026-08-21 14:38:03.409'),
('cmt5w6ime0000z4uc4ratg3vx', 'cmsr0u8bg00007ouci9m6kj21', 63000, 100000, 37000, '2026-08-23 14:18:00.518');

-- --------------------------------------------------------

--
-- Struktur dari tabel `penjualanitem`
--

CREATE TABLE `penjualanitem` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `penjualanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `barangId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaBarangSnapshot` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `hargaJualSnapshot` int NOT NULL,
  `qty` int NOT NULL,
  `subtotal` int NOT NULL,
  `hargaModalSnapshot` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `penjualanitem`
--

INSERT INTO `penjualanitem` (`id`, `penjualanId`, `barangId`, `namaBarangSnapshot`, `hargaJualSnapshot`, `qty`, `subtotal`, `hargaModalSnapshot`) VALUES
('cmsr6mxqh00047oucg2balt3n', 'cmsr6mxq700037oucg44vxusx', 'cmsr6g9i100027oucab0oo0o8', 'Noboo', 4000, 2, 8000, NULL),
('cmsr6wa8r00067ouct4otwd8c', 'cmsr6wa8n00057oucid1es1q8', 'cmsr6g9i100027oucab0oo0o8', 'Noboo', 4000, 3, 12000, NULL),
('cmt320lgn00015cucvpcm5ise', 'cmt320lg100005cucq5py9x56', 'cmsr6g9i100027oucab0oo0o8', 'Noboo', 4000, 5, 20000, 2800),
('cmt5w6in40001z4uc67ktjevm', 'cmt5w6ime0000z4uc4ratg3vx', 'cmt3t6lc90000wsucg3lmpzwf', 'Minyak', 21000, 3, 63000, 20000);

-- --------------------------------------------------------

--
-- Struktur dari tabel `user`
--

CREATE TABLE `user` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaPengguna` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `namaToko` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `user`
--

INSERT INTO `user` (`id`, `namaPengguna`, `namaToko`, `email`, `passwordHash`, `createdAt`) VALUES
('cmsr0u8bg00007ouci9m6kj21', 'Ahmad', 'Makmur', 'ahmadmldz@gmail.com', '$2b$10$S28mYl/xv.uS/Xgey3KTs.oaLqWV.5d6KSSHWrTTj7rNzqsyiAD3O', '2026-08-13 04:31:52.733'),
('cmt58j1c00000wgucadtn6g4o', NULL, NULL, 'fadhilrushdi@gmail.com', '$2b$10$JHTUkvZIJzN6opR1pbFPvew.FgaB6UxlgAJXDNnOhornhIu5kRwF6', '2026-08-23 03:15:53.856');

-- --------------------------------------------------------

--
-- Struktur dari tabel `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int UNSIGNED NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('0e866865-fba7-49a7-8f1a-c4a2986e56d6', '570927723149dfa07bb473650a24a263a4faa9d19158bb73b8ff37cc7e320f21', '2026-08-22 03:11:09.964', '20260822031109_tambah_stok_dan_deskripsi_barang', NULL, NULL, '2026-08-22 03:11:09.880', 1),
('1fc63fdd-0357-42af-a7b7-afc05f9fb8ae', 'd9a1ac164cd7d615230c53e2039d3fbbf219bef1bc67a97f0e827a0104e5f6a7', '2026-08-21 07:45:07.876', '20260821074507_tambah_snapshot_harga_modal', NULL, NULL, '2026-08-21 07:45:07.639', 1),
('45e5f267-283c-40c7-a964-d6b9cf0c4109', '520c64051b3c5ab5e698fe9c41e9b0c67ba2610f5af57d4418dc291ca1376b8a', '2026-08-21 07:34:54.603', '20260821073454_tambah_snapshot_harga_modal', NULL, NULL, '2026-08-21 07:34:54.430', 1),
('6cd8890a-706c-4553-bae2-43087a8d481d', '3d6c8c2ac3ea7b2eb487c700abecfb2182af844567b56559e7a1b7f5be0585cf', '2026-08-18 01:38:08.841', '20260818013808_buat_namapengguna_namatoko_opsional', NULL, NULL, '2026-08-18 01:38:08.384', 1),
('9699320f-c1af-423e-99f5-7cba60f0b96e', '09b0cacdf443cdd91d2b357db7a60d3d2abbd287999317cab84123c6a1794098', '2026-08-21 07:54:20.363', '20260821075420_tambah_kategori_barang', NULL, NULL, '2026-08-21 07:54:20.043', 1),
('ea1deef1-283c-473c-b7d8-1c0f879dfadf', '8ac9cb3984f26ac6aed759d0c347a71409ee8b11632776f02fba40ec4f3b2ad6', '2026-08-11 03:59:04.974', '20260811035903_create_initial_schema', NULL, NULL, '2026-08-11 03:59:03.957', 1);

--
-- Indeks untuk tabel yang dibuang
--

--
-- Indeks untuk tabel `barang`
--
ALTER TABLE `barang`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Barang_userId_idx` (`userId`);

--
-- Indeks untuk tabel `penjualan`
--
ALTER TABLE `penjualan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Penjualan_userId_idx` (`userId`);

--
-- Indeks untuk tabel `penjualanitem`
--
ALTER TABLE `penjualanitem`
  ADD PRIMARY KEY (`id`),
  ADD KEY `PenjualanItem_penjualanId_idx` (`penjualanId`),
  ADD KEY `PenjualanItem_barangId_idx` (`barangId`);

--
-- Indeks untuk tabel `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `User_email_key` (`email`);

--
-- Indeks untuk tabel `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `barang`
--
ALTER TABLE `barang`
  ADD CONSTRAINT `Barang_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `penjualan`
--
ALTER TABLE `penjualan`
  ADD CONSTRAINT `Penjualan_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `penjualanitem`
--
ALTER TABLE `penjualanitem`
  ADD CONSTRAINT `PenjualanItem_barangId_fkey` FOREIGN KEY (`barangId`) REFERENCES `barang` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `PenjualanItem_penjualanId_fkey` FOREIGN KEY (`penjualanId`) REFERENCES `penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
