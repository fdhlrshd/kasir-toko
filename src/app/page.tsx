"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Store,
  Lock,
  PlayCircle,
  ShieldCheck,
  Clock,
  Headphones,
  Zap,
  Package,
  BarChart3,
  Wallet,
  Smartphone,
  Star,
  ArrowRight,
  Menu,
  X,
  Smile,
  HelpCircle,
  MessageCircle,
  FileText,
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-text-primary overflow-x-hidden">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-primary flex items-center justify-center text-text-white shadow-brand">
              <Store size={20} className="sm:hidden" />
              <Store size={22} className="hidden sm:block" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-text-primary">
              Kasir Toko
            </span>
          </div>

          {/* Navigasi Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-text-secondary">
            <a
              href="#beranda"
              className="text-brand-primary relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-primary"
            >
              Beranda
            </a>
            <a href="#fitur" className="hover:text-text-primary transition-colors">
              Fitur
            </a>
            <a href="#testimoni" className="hover:text-text-primary transition-colors">
              Testimoni
            </a>
            <a href="#blog" className="hover:text-text-primary transition-colors">
              Blog
            </a>
            <a href="#bantuan" className="hover:text-text-primary transition-colors">
              Bantuan
            </a>
          </nav>

          {/* Action Buttons Desktop */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/login"
              className="px-4 py-2.5 rounded-xl border border-border-light text-sm font-semibold text-text-primary hover:bg-background-soft hover:-translate-y-0.5 transition-all flex items-center gap-2 active:scale-95"
            >
              <Lock size={16} />
              Masuk
            </a>
            <a
              href="/login?mode=register"
              className="px-5 py-2.5 rounded-xl bg-brand-primary text-text-white text-sm font-semibold hover:bg-brand-primary-dark hover:-translate-y-0.5 hover:shadow-md transition-all shadow-sm active:scale-95"
            >
              Coba Sekarang
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-text-primary hover:bg-background-soft transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-border-light px-4 pt-3 pb-6 flex flex-col gap-3 transition-all">
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="text-brand-primary font-semibold py-2 border-b border-border-light"
            >
              Beranda
            </a>
            <a
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-secondary font-medium py-1.5 hover:text-text-primary"
            >
              Fitur
            </a>
            <a
              href="#testimoni"
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-secondary font-medium py-1.5 hover:text-text-primary"
            >
              Testimoni
            </a>
            <a
              href="#blog"
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-secondary font-medium py-1.5 hover:text-text-primary"
            >
              Blog
            </a>
            <a
              href="#bantuan"
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-secondary font-medium py-1.5 hover:text-text-primary"
            >
              Bantuan
            </a>

            <div className="flex flex-col gap-2.5 pt-3 mt-1 border-t border-border-light">
              <a
                href="/login"
                className="w-full py-2.5 rounded-xl border border-border-light text-center text-sm font-semibold text-text-primary bg-background-soft"
              >
                Masuk ke Akun
              </a>
              <a
                href="/login?mode=register"
                className="w-full py-2.5 rounded-xl bg-brand-primary text-center text-sm font-semibold text-text-white shadow-brand"
              >
                Coba Sekarang
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="beranda"
        className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 overflow-hidden"
        style={{
          background: `
            radial-gradient(
              circle at 52% 45%,
              rgba(37, 99, 235, 0.10) 0%,
              rgba(37, 99, 235, 0.04) 28%,
              transparent 55%
            ),
            radial-gradient(
              circle at 85% 20%,
              rgba(96, 165, 250, 0.14) 0%,
              transparent 35%
            ),
            linear-gradient(
              135deg,
              #EEF0FD 0%,
              #F4F6FF 45%,
              #E9EDFC 100%
            )
          `,
        }}
      >
        <div className="absolute -left-32 top-20 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-blue-200/20 blur-3xl pointer-events-none" />
        <div className="absolute right-[-100px] top-[-80px] h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] rounded-full bg-blue-300/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Teks Sisi Kiri */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-brand-primary-light/60 text-brand-primary text-[11px] sm:text-xs font-bold mb-4 sm:mb-6 shadow-sm">
                <Star size={13} className="fill-accent-yellow text-accent-yellow" />
                Aplikasi Kasir &amp; Manajemen Toko #1 di Indonesia
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-text-primary tracking-tight leading-[1.18] sm:leading-[1.15] mb-4 sm:mb-6">
                Kelola Toko Lebih Mudah,{" "}
                <span className="text-brand-primary inline">Bisnis Makin Maju</span>
              </h1>

              <p className="text-sm sm:text-lg text-text-secondary font-normal leading-relaxed mb-6 sm:mb-8 max-w-xl">
                Semua yang kamu butuhkan untuk mengelola penjualan, stok, hingga laporan keuangan dalam satu aplikasi yang mudah digunakan.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-10">
                <a
                  href="/login?mode=register"
                  className="group w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-brand-primary text-text-white text-sm sm:text-base font-bold hover:bg-brand-primary-dark hover:-translate-y-1 hover:shadow-lg transition-all duration-300 shadow-brand flex items-center justify-center gap-2 active:scale-95"
                >
                  Coba Sekarang{" "}
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#demo"
                  className="group w-full sm:w-auto px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl border border-border-light bg-background/90 backdrop-blur-sm text-sm sm:text-base font-bold text-text-primary hover:bg-background hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
                >
                  <PlayCircle size={18} className="text-brand-primary transition-transform duration-300 group-hover:scale-110 sm:w-5 sm:h-5" />
                  Lihat Demo
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-6 pt-4 sm:pt-6 border-t border-border-medium/30 w-full text-[11px] sm:text-sm font-bold text-text-secondary">
                <div className="flex items-center gap-1.5 sm:gap-2 justify-center sm:justify-start">
                  <ShieldCheck size={16} className="text-brand-primary shrink-0 sm:w-[18px] sm:h-[18px]" />
                  <span>Aman</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 justify-center sm:justify-start">
                  <Clock size={16} className="text-brand-primary shrink-0 sm:w-[18px] sm:h-[18px]" />
                  <span>Mudah</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 justify-center sm:justify-start">
                  <Headphones size={16} className="text-brand-primary shrink-0 sm:w-[18px] sm:h-[18px]" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Visual Sisi Kanan */}
            <div className="lg:col-span-6 relative flex justify-center items-center py-2 sm:py-4">
              <div 
                className="absolute w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] lg:w-[520px] lg:h-[520px] rounded-full bg-brand-primary translate-x-4 sm:translate-x-12 -translate-y-1 -z-0 shadow-lg shadow-brand/20" 
              />
              <div className="relative z-10 w-full max-w-[340px] sm:max-w-[520px] lg:max-w-[650px] transition-transform duration-300 hover:scale-[1.01]">
                <Image
                  src="/images/hero-illustration.png"
                  alt="Kasir Toko Preview"
                  width={1400}
                  height={930}
                  className="w-full h-auto object-contain mix-blend-multiply drop-shadow-2xl"
                  priority
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURE GRID SECTION */}
      <section id="fitur" className="py-10 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5">
            
            {/* Card 1 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background-soft border border-border-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:hover:-translate-y-2 sm:hover:shadow-xl hover:border-brand-primary-light hover:bg-background group cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-brand-primary-pale text-brand-primary flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110">
                <Zap size={18} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary mb-1 sm:mb-1.5">Kasir Cepat &amp; Praktis</h3>
              <p className="text-[11px] sm:text-xs text-text-secondary leading-normal sm:leading-relaxed">
                Proses transaksi lebih cepat dengan tampilan kasir yang mudah digunakan.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background-soft border border-border-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:hover:-translate-y-2 sm:hover:shadow-xl hover:border-success/40 hover:bg-background group cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-success/10 text-success flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110">
                <Package size={18} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary mb-1 sm:mb-1.5">Kelola Stok Mudah</h3>
              <p className="text-[11px] sm:text-xs text-text-secondary leading-normal sm:leading-relaxed">
                Pantau stok barang secara real-time dan dapatkan peringatan stok menipis.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background-soft border border-border-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:hover:-translate-y-2 sm:hover:shadow-xl hover:border-accent-yellow/40 hover:bg-background group cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-accent-yellow/15 text-accent-yellow flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110">
                <BarChart3 size={18} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary mb-1 sm:mb-1.5">Laporan Lengkap</h3>
              <p className="text-[11px] sm:text-xs text-text-secondary leading-normal sm:leading-relaxed">
                Laporan penjualan, laba, dan stok dalam bentuk grafik yang informatif.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background-soft border border-border-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:hover:-translate-y-2 sm:hover:shadow-xl hover:border-accent-purple/40 hover:bg-background group cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-accent-purple/10 text-accent-purple flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110">
                <Smile size={18} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary mb-1 sm:mb-1.5">Mudah Digunakan</h3>
              <p className="text-[11px] sm:text-xs text-text-secondary leading-normal sm:leading-relaxed">
                Tanpa perlu pelatihan khusus, siap dipakai transaksi dalam hitungan menit.
              </p>
            </div>

            {/* Card 5 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background-soft border border-border-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:hover:-translate-y-2 sm:hover:shadow-xl hover:border-accent-green/40 hover:bg-background group cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-accent-green/10 text-accent-green flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110">
                <Wallet size={18} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary mb-1 sm:mb-1.5">Catat Keuangan</h3>
              <p className="text-[11px] sm:text-xs text-text-secondary leading-normal sm:leading-relaxed">
                Kelola pemasukan, pengeluaran, dan laba dengan lebih akurat.
              </p>
            </div>

            {/* Card 6 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-background-soft border border-border-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:hover:-translate-y-2 sm:hover:shadow-xl hover:border-brand-primary-light hover:bg-background group cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-brand-primary-pale text-brand-primary flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110">
                <Smartphone size={18} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-text-primary mb-1 sm:mb-1.5">Akses di Mana Saja</h3>
              <p className="text-[11px] sm:text-xs text-text-secondary leading-normal sm:leading-relaxed">
                Akses data tokomu kapan pun dan di mana pun melalui cloud.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BANNER BIRU BAWAH */}
      <section className="pb-12 sm:pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-background-brand p-6 sm:p-10 text-text-white shadow-brand">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              
              <div className="md:col-span-4 flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm shrink-0">
                  <ShieldCheck size={24} className="sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold">Data toko kamu aman bersama kami</h4>
                  <p className="text-[11px] sm:text-xs text-text-white/80 mt-0.5 sm:mt-1">Sistem cloud dengan enkripsi berlapis dan backup otomatis.</p>
                </div>
              </div>

              <div className="md:col-span-4 flex items-center justify-around border-y md:border-y-0 md:border-x border-white/20 py-3 sm:py-4 md:py-0">
                <div className="text-center">
                  <div className="text-xl sm:text-3xl font-black">10.000+</div>
                  <div className="text-[10px] sm:text-xs text-text-white/80 mt-0.5">Toko Aktif</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-3xl font-black">1jt+</div>
                  <div className="text-[10px] sm:text-xs text-text-white/80 mt-0.5">Transaksi/Bulan</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-3xl font-black flex items-center justify-center gap-1">
                    4.9 / 5
                  </div>
                  <div className="text-[10px] sm:text-xs text-text-white/80 mt-0.5">Rating Pengguna</div>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col items-stretch sm:items-start md:items-end gap-2.5 sm:gap-3">
                <p className="text-xs text-text-white/90 font-medium text-center sm:text-left">Bergabunglah dengan ribuan pemilik toko lainnya</p>
                <a
                  href="/login?mode=register"
                  className="group w-full sm:w-auto px-6 py-3 rounded-xl bg-background text-brand-primary text-sm font-bold hover:bg-background-soft hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 shadow-sm flex items-center justify-center gap-2 active:scale-95"
                >
                  Coba Sekarang{" "}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}