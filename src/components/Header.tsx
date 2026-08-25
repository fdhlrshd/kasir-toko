"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Hook baru
import { useSession, signOut } from "next-auth/react";
import { Store, Bell, ChevronDown, LogOut, Settings, AlertTriangle } from "lucide-react";

type Barang = {
  id: string;
  namaBarang: string;
  stok: number;
  stokMin: number | null;
};

// 1. DEFINISI MAP JUDUL HALAMAN (UI/UX Config)
// Diperbarui untuk mencakup Penjualan dan Riwayat
const pageHeaders: { [key: string]: { title: string; subtitle: string } } = {
  "/dashboard": {
    title: "Ringkasan Bisnis",
    subtitle: "Pantau performa tokomu hari ini",
  },
  "/barang": {
    title: "Daftar Barang",
    subtitle: "Kelola stok dan harga produkmu",
  },
  "/penjualan": { 
    title: "Penjualan",
    subtitle: "Proses transaksi",
  },
  "/riwayat": { 
    title: "Riwayat Transaksi",
    subtitle: "Lihat data penjualan yang lalu",
  },
  "/laporan": {
    title: "Laporan Keuangan",
    subtitle: "Analisis keuntungan dan arus kas",
  },
  "/pengaturan": {
    title: "Pengaturan",
    subtitle: "Kelola informasi akun dan toko kamu",
  },
  // Default jika path tidak ditemukan
  "default": {
    title: "Selamat datang kembali",
    subtitle: "Kelola tokomu hari ini",
  },
};

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname(); // 2. AMBIL PATH SAAT INI
  const [showMenu, setShowMenu] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [lowStock, setLowStock] = useState<Barang[]>([]);

  const namaToko = (session?.user as any)?.namaToko || "Toko Kamu";
  const namaPengguna = session?.user?.name || "Pengguna";
  const inisial = namaToko.charAt(0).toUpperCase();

  // 3. TENTUKAN JUDUL DINAMIS BERDASARKAN PATHNAME
  const currentHeader = pageHeaders[pathname] || pageHeaders["default"];

  useEffect(() => {
    async function loadStok() {
      try {
        const res = await fetch("/api/barang");
        const data: Barang[] = await res.json();
        const rendah = data.filter((b) => b.stok <= (b.stokMin ?? 5));
        setLowStock(rendah);
      } catch {
        // gagal load notifikasi, biarkan kosong
      }
    }
    if (session?.user) loadStok();
  }, [session]);

  return (
    <header className="sticky top-0 z-30 bg-background border-b border-border-light">
      {/* ===== Desktop ===== */}
      <div className="hidden lg:flex items-center justify-between px-8 py-4">
        {/* 4. UPDATE BAGIAN INI JADI DINAMIS */}
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">
            {currentHeader.title}
          </h1>
          <p className="text-sm text-text-secondary mt-0.5">
            {currentHeader.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setShowNotif((v) => !v)}
              className="relative p-2 rounded-xl border border-border-light text-text-secondary hover:bg-background-soft transition-colors"
            >
              <Bell size={18} />
              {lowStock.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-danger text-white text-[9px] font-bold flex items-center justify-center">
                  {lowStock.length}
                </span>
              )}
            </button>

            {showNotif && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotif(false)} />
                <div className="absolute right-0 top-full mt-2 w-72 bg-background border border-border-light rounded-xl shadow-lg py-2 z-50 max-h-80 overflow-y-auto">
                  <div className="px-3.5 py-1.5 text-[11px] font-bold text-text-secondary uppercase tracking-wider">
                    Notifikasi Stok
                  </div>
                  {lowStock.length === 0 ? (
                    <p className="px-3.5 py-3 text-xs text-text-muted">Semua stok aman</p>
                  ) : (
                    lowStock.map((b) => (
                      <div key={b.id} className="px-3.5 py-2 flex items-center gap-2.5 hover:bg-background-soft">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${b.stok === 0 ? "bg-danger/10 text-danger" : "bg-warning/15 text-warning"}`}>
                          <AlertTriangle size={14} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-text-primary truncate">{b.namaBarang}</p>
                          <p className="text-[10px] text-text-muted">
                            {b.stok === 0 ? "Stok habis" : `Stok tersisa ${b.stok}`}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                  <Link
                    href="/barang"
                    onClick={() => setShowNotif(false)}
                    className="block text-center text-xs font-bold text-brand-primary py-2 border-t border-border-light mt-1"
                  >
                    Lihat Semua Barang
                  </Link>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setShowMenu((v) => !v)}
              className="flex items-center gap-2.5 pl-3 border-l border-border-light"
            >
              <div className="w-9 h-9 rounded-full bg-brand-primary-pale text-brand-primary flex items-center justify-center font-bold text-sm shrink-0">
                {inisial}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-text-primary">{namaPengguna}</div>
                <div className="text-[10px] text-text-secondary">{namaToko}</div>
              </div>
              <ChevronDown size={14} className="text-text-muted" />
            </button>

            {showMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
                <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border-light rounded-xl shadow-lg py-1.5 z-50">
                  <Link
                    href="/pengaturan"
                    onClick={() => setShowMenu(false)}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-text-primary hover:bg-background-soft transition-colors"
                  >
                    <Settings size={14} /> Pengaturan
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-danger hover:bg-danger/5 transition-colors"
                  >
                    <LogOut size={14} /> Keluar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ===== Mobile ===== */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3.5">
        <div className="w-9" />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-primary text-text-white flex items-center justify-center shrink-0">
            <Store size={16} />
          </div>
          <span className="text-base font-extrabold tracking-tight text-text-primary truncate max-w-[140px]">
            {namaToko}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <div className="relative">
            <button
              onClick={() => setShowNotif((v) => !v)}
              className="relative p-1.5 rounded-lg text-text-secondary"
            >
              <Bell size={19} />
              {lowStock.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-danger border border-background" />
              )}
            </button>

            {showNotif && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotif(false)} />
                <div className="fixed left-3 right-3 top-16 bg-background border border-border-light rounded-xl shadow-lg py-2 z-50 max-h-80 overflow-y-auto">
                  <div className="px-3.5 py-1.5 text-[11px] font-bold text-text-secondary uppercase tracking-wider">
                    Notifikasi Stok
                  </div>
                  {lowStock.length === 0 ? (
                    <p className="px-3.5 py-3 text-xs text-text-muted">Semua stok aman</p>
                  ) : (
                    lowStock.map((b) => (
                      <div key={b.id} className="px-3.5 py-2 flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${b.stok === 0 ? "bg-danger/10 text-danger" : "bg-warning/15 text-warning"}`}>
                          <AlertTriangle size={14} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-text-primary truncate">{b.namaBarang}</p>
                          <p className="text-[10px] text-text-muted">{b.stok === 0 ? "Stok habis" : `Stok tersisa ${b.stok}`}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>

          <Link href="/pengaturan" className="p-1.5 rounded-lg text-text-secondary">
            <Settings size={19} />
          </Link>
        </div>
      </div>
    </header>
  );
}