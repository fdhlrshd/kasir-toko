"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Package,
  Loader2,
  X,
  Receipt,
  RotateCcw,
  CheckCircle2,
  ShoppingCart,
  ArrowLeft,
  Filter,
} from "lucide-react";

type Barang = {
  id: string;
  namaBarang: string;
  fotoUrl: string | null;
  hargaJual: number;
  kategori: string | null;
};

type CartItem = {
  barangId: string;
  namaBarang: string;
  hargaJual: number;
  qty: number;
  fotoUrl: string | null;
};

function formatRupiah(angka: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

const kategoris = ["Semua Produk", "Makanan & Minuman", "Sembako", "Perlengkapan", "Lainnya"];

export default function PenjualanPage() {
  const [barangList, setBarangList] = useState<Barang[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [uangDiterima, setUangDiterima] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState("Semua Produk");
  const [showFilter, setShowFilter] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sukses, setSukses] = useState<{ kembalian: number; total: number } | null>(null);
  const [mobileView, setMobileView] = useState<"catalog" | "cart">("catalog");

  const searchInputRef = useRef<HTMLInputElement>(null);

  async function loadBarang() {
    setLoading(true);
    try {
      const res = await fetch("/api/barang");
      const data = await res.json();
      setBarangList(data);
    } catch {
      setError("Gagal memuat data barang");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBarang();
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "F2") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "F5") {
        e.preventDefault();
        if (cart.length > 0 && !submitting) handleBayar();
      } else if (e.key === "F6") {
        e.preventDefault();
        bersihkanKeranjang();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cart, uangDiterima, submitting]);

  function tambahKeKeranjang(barang: Barang) {
    setCart((prev) => {
      const existing = prev.find((c) => c.barangId === barang.id);
      if (existing) {
        return prev.map((c) => (c.barangId === barang.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        { barangId: barang.id, namaBarang: barang.namaBarang, hargaJual: barang.hargaJual, qty: 1, fotoUrl: barang.fotoUrl },
      ];
    });
  }

  function ubahQty(barangId: string, qty: number) {
    if (qty <= 0) {
      setCart((prev) => prev.filter((c) => c.barangId !== barangId));
      return;
    }
    setCart((prev) => prev.map((c) => (c.barangId === barangId ? { ...c, qty } : c)));
  }

  function bersihkanKeranjang() {
    setCart([]);
    setUangDiterima("");
    setError("");
  }

  const totalHarga = cart.reduce((sum, c) => sum + c.hargaJual * c.qty, 0);
  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  const uang = parseInt(uangDiterima) || 0;
  const kembalian = uang - totalHarga;

  async function handleBayar() {
    setError("");

    if (cart.length === 0) {
      setError("Pilih minimal satu barang terlebih dahulu");
      return;
    }
    if (uang < totalHarga) {
      setError("Uang yang diterima kurang dari total pembayaran");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/penjualan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((c) => ({ barangId: c.barangId, qty: c.qty })),
          uangDiterima: uang,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Gagal menyimpan transaksi");
        setSubmitting(false);
        return;
      }

      setSukses({ kembalian: data.kembalian ?? uang - totalHarga, total: totalHarga });
      setCart([]);
      setUangDiterima("");
      setMobileView("catalog");
    } catch {
      setError("Terjadi kesalahan koneksi. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  const filteredBarang = barangList.filter((item) => {
    const matchSearch = item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKategori = selectedKategori === "Semua Produk" || item.kategori === selectedKategori;
    return matchSearch && matchKategori;
  });

  if (sukses) {
    return (
      <div className="min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-background rounded-3xl border border-border-light p-8 text-center shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-4 border border-success/20">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-2xl font-black text-text-primary mb-1">Pembayaran Berhasil!</h2>
          <p className="text-xs text-text-secondary mb-6">Transaksi telah tercatat.</p>

          <div className="p-4 rounded-2xl bg-background-soft border border-border-light mb-6 space-y-3 text-left">
            <div className="flex justify-between items-center text-xs text-text-secondary border-b border-border-light/60 pb-2.5">
              <span>Total Pembayaran</span>
              <span className="font-bold text-text-primary">{formatRupiah(sukses.total)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-text-secondary">Kembalian</span>
              <span className="text-2xl font-black text-brand-primary">
                {formatRupiah(sukses.kembalian < 0 ? 0 : sukses.kembalian)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => setSukses(null)}
              className="w-full bg-brand-primary text-text-white text-sm font-bold rounded-xl py-3 hover:bg-brand-primary-dark transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} /> Transaksi Baru
            </button>
            <button
              onClick={() => window.print()}
              className="w-full bg-background-soft border border-border-light text-text-primary text-xs font-semibold rounded-xl py-2.5 hover:bg-background transition-all flex items-center justify-center gap-2"
            >
              <Receipt size={15} /> Cetak Struk
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-text-primary">
      {/* ===== KATALOG (Di sebelah kiri pada web) ===== */}
      <div
        className={`${mobileView === "cart" ? "hidden lg:flex" : "flex"} lg:col-span-7 xl:col-span-8 flex-col gap-4 lg:order-first order-2`}
      >
        <div className="lg:hidden flex items-center justify-between">
          <h1 className="text-xl font-bold text-text-primary">Penjualan</h1>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-border-light bg-background text-sm text-text-primary focus:outline-none focus:border-border-brand focus:ring-1 focus:ring-brand-primary/20 transition-all shadow-sm"
            />
          </div>
          <button
            onClick={() => setShowFilter((v) => !v)}
            className={`relative shrink-0 w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
              showFilter || selectedKategori !== "Semua Produk"
                ? "bg-brand-primary-pale border-brand-primary/30 text-brand-primary"
                : "bg-background border-border-light text-text-secondary hover:bg-background-soft hover:border-border-medium"
            }`}
          >
            <Filter size={16} />
            {selectedKategori !== "Semua Produk" && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brand-primary border-2 border-background" />
            )}
          </button>
        </div>

        {showFilter && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {kategoris.map((kat) => (
              <button
                key={kat}
                onClick={() => setSelectedKategori(kat)}
                className={`px-3.5 py-1.5 rounded-xl text-[11px] font-semibold transition-all shrink-0 ${
                  selectedKategori === kat
                    ? "bg-brand-primary text-text-white shadow-md"
                    : "bg-background text-text-secondary hover:bg-background-soft border border-border-light"
                }`}
              >
                {kat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="p-16 text-center flex flex-col items-center justify-center gap-2 text-text-secondary">
            <Loader2 size={24} className="animate-spin text-brand-primary" />
            <p className="text-xs">Memuat katalog barang...</p>
          </div>
        ) : filteredBarang.length === 0 ? (
          <div className="p-16 bg-background rounded-2xl border border-border-light text-center flex flex-col items-center justify-center gap-2">
            <Package size={32} className="text-text-muted" />
            <p className="text-sm font-bold text-text-primary">Produk Tidak Ditemukan</p>
            <p className="text-xs text-text-secondary max-w-xs">Coba kata kunci lain atau pilih kategori yang berbeda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2.5">
            {filteredBarang.map((item) => {
              const cartItem = cart.find((c) => c.barangId === item.id);
              const qtyInCart = cartItem?.qty ?? 0;

              return (
                <div
                  key={item.id}
                  onClick={() => tambahKeKeranjang(item)}
                  className={`bg-background rounded-xl border p-2 flex flex-col transition-all cursor-pointer hover:shadow-lg ${
                    qtyInCart > 0 ? "border-brand-primary/40 ring-1 ring-brand-primary/20" : "border-border-light hover:border-border-brand"
                  }`}
                >
                  <div className="relative w-full aspect-square rounded-lg bg-background-soft border border-border-light/60 overflow-hidden mb-2 flex items-center justify-center">
                    {item.fotoUrl ? (
                      <Image src={item.fotoUrl} alt={item.namaBarang} fill className="object-contain" sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 15vw" />
                    ) : (
                      <Package size={20} className="text-text-muted" />
                    )}
                    {qtyInCart > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-4.5 h-4.5 rounded-full bg-brand-primary text-text-white text-[9px] font-black flex items-center justify-center shadow-md">
                        {qtyInCart}
                      </span>
                    )}
                  </div>

                  <div className="text-left flex-1 space-y-0.5">
                    <h3 className="font-bold text-text-primary text-[10px] sm:text-xs line-clamp-1">
                      {item.namaBarang}
                    </h3>
                    <span className="font-extrabold text-brand-primary text-[10px] sm:text-xs">
                      {formatRupiah(item.hargaJual)}
                    </span>
                  </div>

                  {qtyInCart > 0 ? (
                    <div
                      className="mt-2 flex items-center justify-between border border-brand-primary/20 bg-brand-primary-pale rounded-lg p-0.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => ubahQty(item.id, qtyInCart - 1)}
                        className="w-5 h-5 rounded-md bg-background flex items-center justify-center text-brand-primary shadow-xs transition-colors hover:bg-background-soft"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="text-xs font-bold text-brand-primary">{qtyInCart}</span>
                      <button
                        onClick={() => ubahQty(item.id, qtyInCart + 1)}
                        className="w-5 h-5 rounded-md bg-background flex items-center justify-center text-brand-primary shadow-xs transition-colors hover:bg-background-soft"
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2 w-full py-1 rounded-lg bg-brand-primary text-text-white text-[9px] sm:text-[10px] font-bold flex items-center justify-center gap-1 transition-colors hover:bg-brand-primary-dark shadow-sm">
                      <Plus size={11} /> Tambah
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ===== KERANJANG (Di sebelah kanan pada web) ===== */}
      <div
        className={`${mobileView === "catalog" ? "hidden lg:flex" : "flex"} lg:col-span-5 xl:col-span-4 bg-background lg:border lg:border-border-light rounded-2xl p-4 sm:p-5 lg:shadow-sm flex-col gap-4 lg:order-last order-1 text-left`}
      >
        <button
          onClick={() => setMobileView("catalog")}
          className="lg:hidden flex items-center gap-1.5 text-text-secondary text-xs font-semibold mb-1"
        >
          <ArrowLeft size={16} /> Kembali ke Katalog
        </button>

        {cart.length === 0 ? (
          <div className="py-14 text-center flex flex-col items-center justify-center gap-2 text-text-muted">
            <ShoppingCart size={32} />
            <p className="text-xs font-semibold text-text-secondary mt-1">Keranjang masih kosong</p>
            <p className="text-[10px] text-text-muted max-w-[220px]">Klik produk di Katalog untuk mulai transaksi</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-border-light pb-3">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-text-primary text-sm sm:text-base">Keranjang Belanja</h2>
                <span className="px-2 py-0.5 rounded-full bg-brand-primary text-text-white font-bold text-xs">{totalQty}</span>
              </div>
              <button onClick={bersihkanKeranjang} className="text-xs font-semibold text-danger hover:underline flex items-center gap-1">
                <Trash2 size={13} /> Bersihkan
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
              {cart.map((c) => (
                <div key={c.barangId} className="p-2.5 rounded-xl border border-border-light bg-background-soft flex items-center justify-between gap-2 transition-all">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="relative w-9 h-9 rounded-lg bg-background border border-border-light overflow-hidden shrink-0 flex items-center justify-center">
                      {c.fotoUrl ? <Image src={c.fotoUrl} alt={c.namaBarang} fill className="object-contain" sizes="36px" /> : <Package size={16} className="text-text-muted" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-text-primary truncate">{c.namaBarang}</p>
                      <p className="text-[10px] text-text-secondary">{formatRupiah(c.hargaJual)} x {c.qty}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1 border border-border-light rounded-lg bg-background p-0.5 shadow-xs">
                      <button onClick={() => ubahQty(c.barangId, c.qty - 1)} className="w-5 h-5 rounded-md hover:bg-background-soft flex items-center justify-center text-text-secondary transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-text-primary">{c.qty}</span>
                      <button onClick={() => ubahQty(c.barangId, c.qty + 1)} className="w-5 h-5 rounded-md hover:bg-background-soft flex items-center justify-center text-text-secondary transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                    <button onClick={() => ubahQty(c.barangId, 0)} className="text-text-muted hover:text-danger p-1 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border-light pt-3.5 space-y-2 text-xs">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal ({totalQty} item)</span>
                <span className="font-semibold text-text-primary">{formatRupiah(totalHarga)}</span>
              </div>
              <div className="flex justify-between text-base font-black text-text-primary pt-2.5 border-t border-border-light">
                <span>Total</span>
                <span className="text-brand-primary">{formatRupiah(totalHarga)}</span>
              </div>
            </div>

            <div className="space-y-2.5 mt-1">
              <label className="text-[11px] font-bold text-text-secondary uppercase tracking-wider block">Uang Diterima</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-text-muted">Rp</span>
                <input
                  type="number"
                  value={uangDiterima}
                  onChange={(e) => setUangDiterima(e.target.value)}
                  placeholder="0"
                  min={0}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-border-light bg-background-soft text-sm font-bold text-text-primary focus:outline-none focus:border-border-brand text-right"
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {[10000, 20000, 50000].map((nominal) => (
                  <button
                    key={nominal}
                    onClick={() => setUangDiterima(String(nominal))}
                    className="py-1 rounded-lg border border-border-light bg-background-soft hover:bg-background text-[10px] font-bold text-text-secondary transition-all"
                  >
                    {(nominal / 1000).toLocaleString("id-ID")}k
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border-light">
              <span className="text-xs font-bold text-text-secondary">Kembalian</span>
              <span className={`text-base font-black ${kembalian < 0 ? "text-danger" : "text-success"}`}>
                {formatRupiah(kembalian < 0 ? 0 : kembalian)}
              </span>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold flex items-center justify-between">
                <span>{error}</span>
                <button onClick={() => setError("")}>
                  <X size={14} />
                </button>
              </div>
            )}

            <button
              onClick={handleBayar}
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-brand-primary text-text-white text-xs font-bold hover:bg-brand-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
            >
              {submitting && <Loader2 size={14} className="animate-spin" />}
              <span>{submitting ? "Memproses..." : "Transaksi"}</span>
            </button>
          </>
        )}
      </div>

      {mobileView === "catalog" && cart.length > 0 && (
        <button
          onClick={() => setMobileView("cart")}
          style={{ bottom: "calc(4.75rem + env(safe-area-inset-bottom))" }}
          className="lg:hidden fixed left-4 right-4 z-30 bg-brand-primary text-text-white rounded-2xl py-3.5 px-4 shadow-lg flex items-center justify-between transition-transform active:scale-95"
        >
          <span className="flex items-center gap-2 text-sm font-bold">
            <ShoppingCart size={18} /> Lihat Keranjang ({totalQty})
          </span>
          <span className="text-sm font-black">{formatRupiah(totalHarga)}</span>
        </button>
      )}
    </div>
  );
}