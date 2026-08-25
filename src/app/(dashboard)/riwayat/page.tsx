"use client";

import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import {
  ShoppingBag,
  TrendingUp,
  Receipt,
  Printer,
  X,
  ArrowLeft,
  Banknote,
  Search,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Package,
} from "lucide-react";

type PenjualanItem = {
  id: string;
  namaBarangSnapshot: string;
  hargaJualSnapshot: number;
  hargaModalSnapshot: number | null;
  qty: number;
  subtotal: number;
};

type Penjualan = {
  id: string;
  totalHarga: number;
  uangDiterima: number;
  kembalian: number;
  createdAt: string;
  items: PenjualanItem[];
};

function formatRupiah(angka: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(angka);
}
function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}
function formatJam(iso: string) {
  return new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB";
}

export default function RiwayatPage() {
  const { data: session } = useSession();
  const namaKasir = session?.user?.name || "Kasir Toko";

  const [riwayat, setRiwayat] = useState<Penjualan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTx, setSelectedTx] = useState<Penjualan | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const strukRef = useRef<HTMLDivElement>(null);
  const ITEMS_PER_PAGE = 10;

  async function loadRiwayat() {
    setLoading(true);
    try {
      const res = await fetch("/api/penjualan");
      const data = await res.json();
      setRiwayat(data);
    } catch (err) {
      console.error("Gagal memuat data riwayat:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRiwayat();
  }, []);

  function cetakStruk() {
    if (!selectedTx) return;
    const jendelaBaru = window.open("", "_blank", "width=380,height=600");
    if (!jendelaBaru) return;

    jendelaBaru.document.write(`
      <html>
        <head>
          <title>Struk ${selectedTx.id}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Courier New', monospace; }
            body { padding: 16px; width: 300px; color: #000; }
            .center { text-align: center; }
            .bold { font-weight: bold; }
            .line { border-top: 1px dashed #000; margin: 8px 0; }
            .row { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px; }
            .item-row { margin-bottom: 6px; }
            .item-name { font-size: 12px; font-weight: bold; }
            .item-detail { font-size: 11px; color: #444; }
            h1 { font-size: 16px; margin-bottom: 2px; }
            .small { font-size: 10px; color: #444; }
          </style>
        </head>
        <body>
          <div class="center">
            <h1>Kasir Toko</h1>
            <div class="small">${formatTanggal(selectedTx.createdAt)} - ${formatJam(selectedTx.createdAt)}</div>
            <div class="small">TRX-${selectedTx.id.substring(0, 8).toUpperCase()}</div>
          </div>
          <div class="line"></div>
          ${selectedTx.items
            .map(
              (item) => `
            <div class="item-row">
              <div class="item-name">${item.namaBarangSnapshot}</div>
              <div class="row">
                <span class="item-detail">${item.qty} x ${formatRupiah(item.hargaJualSnapshot)}</span>
                <span>${formatRupiah(item.subtotal)}</span>
              </div>
            </div>
          `
            )
            .join("")}
          <div class="line"></div>
          <div class="row bold"><span>Total</span><span>${formatRupiah(selectedTx.totalHarga)}</span></div>
          <div class="row"><span>Uang Diterima</span><span>${formatRupiah(selectedTx.uangDiterima)}</span></div>
          <div class="row bold"><span>Kembalian</span><span>${formatRupiah(selectedTx.kembalian)}</span></div>
          <div class="line"></div>
          <div class="center small">Terima kasih telah berbelanja</div>
        </body>
      </html>
    `);
    jendelaBaru.document.close();
    jendelaBaru.focus();
    jendelaBaru.print();
  }

  const filteredRiwayat = riwayat.filter((trx) => {
    const matchId = trx.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchItems = trx.items?.some((item) => item.namaBarangSnapshot.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchId || matchItems;
  });

  const totalPages = Math.max(1, Math.ceil(filteredRiwayat.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedRiwayat = filteredRiwayat.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const totalTransaksiCount = riwayat.length;
  const totalOmset = riwayat.reduce((sum, item) => sum + item.totalHarga, 0);
  const totalKeuntungan = riwayat.reduce((sum, trx) => {
  const modalTransaksi = trx.items.reduce((s, item) => s + (item.hargaModalSnapshot ?? 0) * item.qty, 0);
  return sum + (trx.totalHarga - modalTransaksi);
  }, 0);

  const statCards = [
    { label: "Total Transaksi", value: String(totalTransaksiCount), subtitle: "Semua riwayat", icon: ShoppingBag, bg: "bg-brand-primary-pale", color: "text-brand-primary" },
    { label: "Total Penjualan", value: formatRupiah(totalOmset), subtitle: "Omset terakumulasi", icon: Receipt, bg: "bg-success/10", color: "text-success" },
    { label: "Total Keuntungan", value: formatRupiah(totalKeuntungan), subtitle: "Sepanjang waktu", icon: TrendingUp, bg: "bg-accent-purple/10", color: "text-accent-purple" },
  ];

  return (
    <div className="text-text-primary flex flex-col gap-5">
      <div className="lg:hidden">
        <h1 className="text-xl font-bold text-text-primary">Riwayat</h1>
        <p className="text-xs text-text-secondary mt-0.5">Semua transaksi penjualan tokomu</p>
      </div>

      {/* KARTU STATISTIK — geser horizontal & rata di mobile, grid 3 kolom di desktop */}
      <div className="flex gap-3 overflow-x-auto -mx-4 px-4 pb-1 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-3 lg:mx-0 lg:px-0 lg:overflow-visible">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="min-w-[160px] shrink-0 snap-start lg:min-w-0 lg:shrink p-4 rounded-2xl bg-background border border-border-light shadow-sm flex items-center gap-3.5"
          >
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${card.bg} ${card.color} flex items-center justify-center shrink-0`}>
              <card.icon size={20} />
            </div>
            <div className="text-left min-w-0">
              <div className="text-[11px] text-text-secondary font-medium truncate">{card.label}</div>
              <div className="text-base sm:text-xl font-bold text-text-primary truncate">{card.value}</div>
              <div className="text-[10px] text-text-muted truncate">{card.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Search — nempel langsung di atas daftar yang difilter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div
          className={`transition-all duration-300 ${
            selectedTx ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-12"
          } bg-background border border-border-light rounded-2xl shadow-sm overflow-hidden flex flex-col`}
        >
          <div className="p-4 border-b border-border-light">
            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
                placeholder="Cari ID transaksi atau nama barang..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-brand focus:bg-background transition-all"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-16 text-center flex flex-col items-center justify-center gap-2 text-text-secondary">
              <Loader2 size={24} className="animate-spin text-brand-primary" />
              <p className="text-xs">Memuat data riwayat transaksi...</p>
            </div>
          ) : filteredRiwayat.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-background-soft text-text-muted flex items-center justify-center mb-1">
                <Package size={24} />
              </div>
              <p className="text-sm font-bold text-text-primary">Belum Ada Transaksi</p>
              <p className="text-xs text-text-secondary max-w-xs">
                {searchQuery ? "Tidak ada transaksi yang cocok dengan pencarian." : "Belum ada transaksi penjualan yang dilakukan."}
              </p>
            </div>
          ) : (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-background-soft border-b border-border-light text-text-secondary font-bold uppercase text-[10px] tracking-wider">
                      <th className="p-4">No. Transaksi</th>
                      <th className="p-4">Tanggal</th>
                      <th className="p-4">Kasir</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Metode</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light">
                    {paginatedRiwayat.map((trx) => {
                      const isSelected = selectedTx?.id === trx.id;
                      return (
                        <tr
                          key={trx.id}
                          onClick={() => setSelectedTx(trx)}
                          className={`cursor-pointer transition-colors ${isSelected ? "bg-brand-primary-pale/30" : "hover:bg-background-soft/60"}`}
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-brand-primary-pale text-brand-primary flex items-center justify-center shrink-0">
                                <ShoppingBag size={18} />
                              </div>
                              <div>
                                <div className="font-bold text-text-primary font-mono">TRX-{trx.id.substring(0, 8).toUpperCase()}</div>
                                <div className="text-[10px] text-text-muted">{formatJam(trx.createdAt)}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 font-semibold text-text-primary whitespace-nowrap">{formatTanggal(trx.createdAt)}</td>
                          <td className="p-4 text-text-secondary font-medium">{namaKasir}</td>
                          <td className="p-4 font-extrabold text-text-primary whitespace-nowrap">{formatRupiah(trx.totalHarga)}</td>
                          <td className="p-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-primary-pale text-brand-primary font-bold text-[10px]">
                              <Banknote size={12} /> Tunai
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full bg-success/10 text-success font-bold text-[10px]">Selesai</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="block md:hidden divide-y divide-border-light">
                {paginatedRiwayat.map((trx) => (
                  <div
                    key={trx.id}
                    onClick={() => setSelectedTx(trx)}
                    className="p-4 flex flex-col gap-3 text-left cursor-pointer active:bg-background-soft transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-brand-primary-pale text-brand-primary flex items-center justify-center shrink-0">
                          <ShoppingBag size={16} />
                        </div>
                        <div>
                          <div className="font-bold text-text-primary text-xs font-mono">TRX-{trx.id.substring(0, 8).toUpperCase()}</div>
                          <div className="text-[10px] text-text-muted">{formatTanggal(trx.createdAt)} • {formatJam(trx.createdAt)}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-success/10 text-success font-bold text-[10px]">Selesai</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-border-light/60">
                      <span className="text-text-secondary">{trx.items.length} jenis barang</span>
                      <span className="font-extrabold text-brand-primary text-sm">{formatRupiah(trx.totalHarga)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {filteredRiwayat.length > 0 && (
            <div className="p-4 border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
              <div>
                Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredRiwayat.length)} dari {filteredRiwayat.length} data
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1.5 rounded-lg border border-border-light hover:bg-background-soft disabled:opacity-30">
                  <ChevronLeft size={16} />
                </button>
                <span className="px-3 font-semibold text-text-primary">{currentPage} / {totalPages}</span>
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1.5 rounded-lg border border-border-light hover:bg-background-soft disabled:opacity-30">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedTx && (
          <div
            ref={strukRef}
            className="fixed inset-0 z-50 lg:z-auto lg:relative lg:inset-auto lg:col-span-5 xl:col-span-4 bg-background border-0 lg:border lg:border-border-light rounded-none lg:rounded-2xl p-5 shadow-none lg:shadow-sm flex flex-col gap-4 text-left overflow-y-auto lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between border-b border-border-light pb-3">
              <div className="flex items-center gap-2">
                <button onClick={() => setSelectedTx(null)} className="lg:hidden p-1 -ml-1 rounded-lg text-text-primary hover:bg-background-soft">
                  <ArrowLeft size={20} />
                </button>
                <h3 className="font-bold text-text-primary text-base">Detail Transaksi</h3>
              </div>
              <button onClick={() => setSelectedTx(null)} className="hidden lg:block p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-background-soft">
                <X size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between bg-background-soft p-3 rounded-xl border border-border-light">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-primary-pale text-brand-primary flex items-center justify-center shrink-0">
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <div className="font-extrabold text-text-primary text-xs font-mono">TRX-{selectedTx.id.substring(0, 8).toUpperCase()}</div>
                  <div className="text-[10px] text-text-muted">{formatTanggal(selectedTx.createdAt)} - {formatJam(selectedTx.createdAt)}</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-success/10 text-success font-bold text-[10px]">Selesai</span>
            </div>

            <div className="space-y-2 text-xs border-b border-border-light pb-3">
              <div className="text-[11px] font-bold text-text-secondary uppercase tracking-wider mb-1">Informasi Transaksi</div>
              <div className="flex justify-between">
                <span className="text-text-muted">Kasir</span>
                <span className="font-semibold text-text-primary">{namaKasir}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-muted">Metode Pembayaran</span>
                <span className="font-bold text-brand-primary flex items-center gap-1">
                  <Banknote size={14} /> Tunai
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">No. Invoice</span>
                <span className="font-mono font-bold text-text-primary">INV-{selectedTx.id.substring(0, 8).toUpperCase()}</span>
              </div>
            </div>

            <div className="space-y-2.5 border-b border-border-light pb-3">
              <div className="text-[11px] font-bold text-text-secondary uppercase tracking-wider mb-2">Daftar Produk</div>
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {selectedTx.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-text-primary">{item.namaBarangSnapshot}</div>
                      <div className="text-[10px] text-text-muted">{item.qty} x {formatRupiah(item.hargaJualSnapshot)}</div>
                    </div>
                    <div className="font-bold text-text-primary">{formatRupiah(item.subtotal)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs border-b border-border-light pb-3">
              <div className="flex justify-between items-center text-sm font-black text-text-primary pt-1">
                <span>Total</span>
                <span className="text-brand-primary text-base">{formatRupiah(selectedTx.totalHarga)}</span>
              </div>
              <div className="flex justify-between text-text-muted pt-1">
                <span>Uang Diterima</span>
                <span className="font-semibold text-text-primary">{formatRupiah(selectedTx.uangDiterima)}</span>
              </div>
              <div className="flex justify-between text-success font-bold pt-1 border-t border-dashed border-border-light">
                <span>Kembalian</span>
                <span className="text-sm">{formatRupiah(selectedTx.kembalian)}</span>
              </div>
            </div>

            <button
              onClick={cetakStruk}
              className="w-full py-2.5 px-3 rounded-xl border border-border-light bg-background hover:bg-background-soft text-text-primary text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm mb-4 lg:mb-0"
            >
              <Printer size={15} className="text-brand-primary" /> Cetak Struk
            </button>
          </div>
        )}
      </div>
    </div>
  );
}