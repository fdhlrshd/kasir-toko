"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  Package,
  X,
  Upload,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Boxes,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";

type Barang = {
  id: string;
  namaBarang: string;
  kategori: string | null;
  stok: number;
  stokMin: number | null;
  hargaModal: number;
  hargaJual: number;
  fotoUrl: string | null;
  deskripsi: string | null;
};

const KATEGORI_FORM_OPTIONS = ["Makanan & Minuman", "Sembako", "Perlengkapan", "Lainnya"];
const KATEGORI_FILTER_OPTIONS = ["Makanan & Minuman", "Sembako", "Perlengkapan"];
const ITEMS_PER_PAGE = 10;

function formatRupiah(angka: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

function getStatusStok(item: Barang): { label: string; className: string } {
  const batasMinimum = item.stokMin ?? 5;
  if (item.stok === 0) return { label: "Habis", className: "bg-danger/10 text-danger" };
  if (item.stok <= batasMinimum) return { label: "Menipis", className: "bg-warning/15 text-warning" };
  return { label: "Tersedia", className: "bg-success/10 text-success" };
}

export default function BarangPage() {
  const [barangList, setBarangList] = useState<Barang[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Barang | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [page, setPage] = useState(1);

  // Modal konfirmasi hapus — custom, bukan pakai confirm() bawaan browser
  const [deleteTarget, setDeleteTarget] = useState<Barang | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [namaBarang, setNamaBarang] = useState("");
  const [kategori, setKategori] = useState("Lainnya");
  const [hargaModal, setHargaModal] = useState("");
  const [hargaJual, setHargaJual] = useState("");
  const [stok, setStok] = useState("");
  const [stokMin, setStokMin] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [foto, setFoto] = useState<File | null>(null);
  const [fotoPreview, setFotoPreview] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  async function loadBarang() {
    setLoading(true);
    try {
      const res = await fetch("/api/barang");
      const data = await res.json();
      setBarangList(data);
    } catch {
      setDeleteError("Gagal memuat data barang");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBarang();
  }, []);

  function openAddForm() {
    setEditing(null);
    setNamaBarang("");
    setKategori("Lainnya");
    setHargaModal("");
    setHargaJual("");
    setStok("");
    setStokMin("");
    setDeskripsi("");
    setFoto(null);
    setFotoPreview(null);
    setError("");
    setShowForm(true);
  }

  function openEditForm(item: Barang) {
    setEditing(item);
    setNamaBarang(item.namaBarang);
    setKategori(item.kategori || "Lainnya");
    setHargaModal(String(item.hargaModal));
    setHargaJual(String(item.hargaJual));
    setStok(String(item.stok ?? 0));
    setStokMin(item.stokMin != null ? String(item.stokMin) : "");
    setDeskripsi(item.deskripsi || "");
    setFoto(null);
    setFotoPreview(item.fotoUrl);
    setError("");
    setShowForm(true);
  }

  function handleFotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    setFoto(file);
    if (file) setFotoPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const formData = new FormData();
    formData.append("namaBarang", namaBarang);
    formData.append("kategori", kategori);
    formData.append("hargaModal", hargaModal);
    formData.append("hargaJual", hargaJual);
    formData.append("stok", stok || "0");
    formData.append("stokMin", stokMin);
    formData.append("deskripsi", deskripsi);
    if (foto) formData.append("foto", foto);

    const url = editing ? `/api/barang/${editing.id}` : "/api/barang";
    const method = editing ? "PUT" : "POST";

    const res = await fetch(url, { method, body: formData });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Gagal menyimpan barang");
      setSubmitting(false);
      return;
    }

    setShowForm(false);
    setSubmitting(false);
    loadBarang();
  }

  // Buka modal konfirmasi, bukan langsung hapus
  function requestDelete(item: Barang) {
    setDeleteError("");
    setDeleteTarget(item);
  }

  // Beneran jalanin hapus, dipanggil dari tombol "Hapus" di dalam modal
  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");

    try {
      const res = await fetch(`/api/barang/${deleteTarget.id}`, { method: "DELETE" });

      if (!res.ok) {
        const data = await res.json();
        setDeleteError(data.error || "Gagal menghapus barang");
        setDeleting(false);
        setDeleteTarget(null);
        return;
      }

      setDeleteTarget(null);
      setDeleting(false);
      loadBarang();
    } catch {
      setDeleteError("Terjadi kesalahan koneksi saat menghapus barang");
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  const filteredBarang = barangList.filter((item) => {
    const matchSearch = item.namaBarang.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKategori = selectedKategori === "" || item.kategori === selectedKategori;
    const matchStatus = selectedStatus === "" || getStatusStok(item).label === selectedStatus;
    return matchSearch && matchKategori && matchStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredBarang.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedBarang = filteredBarang.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const totalBarang = barangList.length;
  const stokTersedia = barangList.filter((b) => getStatusStok(b).label === "Tersedia").length;
  const stokMenipis = barangList.filter((b) => getStatusStok(b).label === "Menipis").length;
  const stokHabis = barangList.filter((b) => getStatusStok(b).label === "Habis").length;

  const statCards = [
    { label: "Total Barang", value: totalBarang, subtitle: "Semua barang", icon: Boxes, bg: "bg-brand-primary-pale", color: "text-brand-primary" },
    { label: "Stok Tersedia", value: stokTersedia, subtitle: "Barang tersedia", icon: CheckCircle2, bg: "bg-success/10", color: "text-success" },
    { label: "Stok Menipis", value: stokMenipis, subtitle: "Perlu restock", icon: AlertTriangle, bg: "bg-warning/15", color: "text-warning" },
    { label: "Stok Habis", value: stokHabis, subtitle: "Perlu restock", icon: XCircle, bg: "bg-danger/10", color: "text-danger" },
  ];

  return (
    <div className="p-4 sm:p-8 flex-1 flex flex-col gap-4 sm:gap-6 max-w-7xl w-full mx-auto text-text-primary">
      {deleteError && (
        <div className="px-4 py-3 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold flex items-center justify-between">
          <span>{deleteError}</span>
          <button onClick={() => setDeleteError("")} className="hover:opacity-75">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="lg:hidden">
        <h1 className="text-xl font-bold text-text-primary">Barang</h1>
        <p className="text-xs text-text-secondary mt-0.5">Kelola data barang toko Anda</p>
      </div>

      {/* KARTU STATISTIK — geser horizontal & rata di mobile */}
      <div className="flex gap-3 overflow-x-auto -mx-4 px-4 pb-1 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:mx-0 lg:px-0 lg:overflow-visible">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="min-w-[150px] shrink-0 snap-start lg:min-w-0 lg:shrink p-4 rounded-2xl bg-background border border-border-light shadow-sm flex items-center gap-3"
          >
            <div className={`w-10 h-10 rounded-xl ${card.bg} ${card.color} flex items-center justify-center shrink-0`}>
              <card.icon size={20} />
            </div>
            <div className="text-left min-w-0">
              <div className="text-[11px] text-text-secondary font-medium truncate">{card.label}</div>
              <div className="text-lg sm:text-xl font-bold text-text-primary">{card.value}</div>
              <div className="text-[10px] text-text-muted truncate">{card.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-background border border-border-light rounded-2xl shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-border-light flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[180px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
                placeholder="Cari barang..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary focus:bg-background focus:border-border-brand focus:outline-none"
              />
            </div>

            <select
              value={selectedKategori}
              onChange={(e) => { setSelectedKategori(e.target.value); setPage(1); }}
              className="px-3 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs font-medium text-text-primary focus:outline-none"
            >
              <option value="">Semua Kategori</option>
              {KATEGORI_FILTER_OPTIONS.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setPage(1); }}
              className="px-3 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs font-medium text-text-primary focus:outline-none"
            >
              <option value="">Status Stok</option>
              <option value="Tersedia">Tersedia</option>
              <option value="Menipis">Menipis</option>
              <option value="Habis">Habis</option>
            </select>
          </div>

          <button
            onClick={openAddForm}
            className="px-4 py-2.5 rounded-xl bg-brand-primary text-text-white text-xs font-bold hover:bg-brand-primary-dark transition-all shadow-brand flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Tambah Barang
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-2 text-text-secondary">
            <Loader2 size={24} className="animate-spin text-brand-primary" />
            <p className="text-xs">Memuat data barang...</p>
          </div>
        ) : filteredBarang.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-background-soft text-text-muted flex items-center justify-center mb-1">
              <Package size={24} />
            </div>
            <p className="text-sm font-bold text-text-primary">Belum ada barang</p>
            <p className="text-xs text-text-secondary max-w-xs">
              Klik &quot;Tambah Barang&quot; untuk mulai menambahkan produk ke dalam sistem.
            </p>
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-background-soft border-b border-border-light text-text-secondary font-bold uppercase text-[10px] tracking-wider">
                    <th className="p-4">Barang</th>
                    <th className="p-4">Kategori</th>
                    <th className="p-4">Stok</th>
                    <th className="p-4">Harga Beli</th>
                    <th className="p-4">Harga Jual</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {paginatedBarang.map((item) => {
                    const status = getStatusStok(item);
                    return (
                      <tr key={item.id} className="hover:bg-background-soft/60 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-xl bg-background-soft border border-border-light overflow-hidden shrink-0 flex items-center justify-center">
                              {item.fotoUrl ? (
                                <Image src={item.fotoUrl} alt={item.namaBarang} fill className="object-cover" />
                              ) : (
                                <Package size={20} className="text-text-muted" />
                              )}
                            </div>
                            <div className="font-bold text-text-primary text-xs sm:text-sm">{item.namaBarang}</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-full font-bold text-[10px] bg-brand-primary-pale text-brand-primary">
                            {item.kategori || "Lainnya"}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-text-primary">{item.stok}</td>
                        <td className="p-4 text-text-secondary">{formatRupiah(item.hargaModal)}</td>
                        <td className="p-4 font-bold text-text-primary">{formatRupiah(item.hargaJual)}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${status.className}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1.5 text-text-muted">
                            <button
                              onClick={() => openEditForm(item)}
                              className="p-1.5 rounded-lg hover:bg-background-soft hover:text-brand-primary transition-colors"
                              title="Edit"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              onClick={() => requestDelete(item)}
                              className="p-1.5 rounded-lg hover:bg-danger/10 hover:text-danger transition-colors"
                              title="Hapus"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* MOBILE LIST */}
            <div className="block md:hidden divide-y divide-border-light">
              {paginatedBarang.map((item) => {
                const status = getStatusStok(item);
                return (
                  <div key={item.id} className="p-4 flex flex-col gap-3 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-11 h-11 rounded-xl bg-background-soft border border-border-light overflow-hidden shrink-0 flex items-center justify-center">
                          {item.fotoUrl ? (
                            <Image src={item.fotoUrl} alt={item.namaBarang} fill className="object-cover" />
                          ) : (
                            <Package size={20} className="text-text-muted" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-text-primary text-sm truncate">{item.namaBarang}</div>
                          <span className="text-[10px] text-text-secondary">{item.kategori || "Lainnya"}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] shrink-0 ${status.className}`}>
                        {status.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-background-soft text-xs">
                      <div>
                        <span className="text-[10px] text-text-muted block">Stok</span>
                        <span className="text-text-secondary font-bold">{item.stok}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">Modal</span>
                        <span className="text-text-secondary">{formatRupiah(item.hargaModal)}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-muted block">Jual</span>
                        <span className="font-bold text-brand-primary">{formatRupiah(item.hargaJual)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => openEditForm(item)}
                        className="px-3 py-1.5 rounded-lg border border-border-light text-text-secondary flex items-center gap-1 font-semibold"
                      >
                        <Edit3 size={13} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => requestDelete(item)}
                        className="px-3 py-1.5 rounded-lg bg-danger/10 text-danger flex items-center gap-1 font-semibold"
                      >
                        <Trash2 size={13} /> Hapus
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {filteredBarang.length > 0 && (
          <div className="p-4 border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
            <div>
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(currentPage * ITEMS_PER_PAGE, filteredBarang.length)} dari {filteredBarang.length} data
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-border-light hover:bg-background-soft disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="px-3 font-semibold text-text-primary">{currentPage} / {totalPages}</span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-border-light hover:bg-background-soft disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MODAL KONFIRMASI HAPUS — custom, gantiin confirm() bawaan browser */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            onClick={() => !deleting && setDeleteTarget(null)}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-sm bg-background rounded-2xl shadow-2xl p-6 text-left">
            <div className="w-12 h-12 rounded-2xl bg-danger/10 text-danger flex items-center justify-center mb-4">
              <Trash2 size={22} />
            </div>
            <h3 className="text-base font-bold text-text-primary mb-1">Hapus Barang?</h3>
            <p className="text-sm text-text-secondary mb-6">
              Barang <span className="font-semibold text-text-primary">"{deleteTarget.namaBarang}"</span> akan dihapus permanen dan tidak bisa dikembalikan.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="flex-1 px-4 py-2.5 rounded-xl border border-border-light text-text-primary text-sm font-semibold hover:bg-background-soft transition-all disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="flex-1 px-4 py-2.5 rounded-xl bg-danger text-white text-sm font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {deleting && <Loader2 size={14} className="animate-spin" />}
                {deleting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DRAWER FORM */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setShowForm(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />

          <div className="relative w-full max-w-md bg-background h-full shadow-2xl flex flex-col z-10">
            <div className="px-6 py-5 border-b border-border-light flex items-center justify-between">
              <div className="text-left">
                <h2 className="text-lg font-bold text-text-primary">{editing ? "Edit Barang" : "Tambah Barang"}</h2>
                <p className="text-xs text-text-secondary">Lengkapi informasi barang dengan benar</p>
              </div>
              <button onClick={() => setShowForm(false)} className="p-1.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-background-soft">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
              <div className="p-6 flex-1 overflow-y-auto space-y-4 text-left">
                {error && (
                  <div className="px-4 py-3 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-text-secondary block mb-1.5">Foto Barang</label>
                  <label className="border-2 border-dashed border-border-light rounded-2xl p-4 flex flex-col items-center justify-center text-center bg-background-soft hover:bg-background hover:border-brand-primary cursor-pointer transition-all">
                    <input type="file" accept="image/*" onChange={handleFotoChange} className="hidden" />
                    {fotoPreview ? (
                      <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-border-light shadow-sm">
                        <Image src={fotoPreview} alt="Preview" fill className="object-cover" />
                      </div>
                    ) : (
                      <>
                        <div className="w-10 h-10 rounded-xl bg-brand-primary-pale text-brand-primary flex items-center justify-center mb-2">
                          <Upload size={20} />
                        </div>
                        <span className="text-xs font-bold text-brand-primary">Upload foto barang</span>
                        <span className="text-[10px] text-text-muted mt-0.5">PNG, JPG maksimal 2MB</span>
                      </>
                    )}
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-primary">Nama Barang</label>
                  <input
                    type="text"
                    value={namaBarang}
                    onChange={(e) => setNamaBarang(e.target.value)}
                    required
                    className="px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-sm text-text-primary focus:outline-none focus:border-border-brand"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-primary">Kategori</label>
                  <select
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-sm text-text-primary focus:outline-none focus:border-border-brand"
                  >
                    {KATEGORI_FORM_OPTIONS.map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-text-secondary block mb-1">
                      Harga Modal <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      value={hargaModal}
                      onChange={(e) => setHargaModal(e.target.value)}
                      required
                      min={0}
                      placeholder="Contoh: 28000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary focus:bg-background focus:border-border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-text-secondary block mb-1">
                      Harga Jual <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      value={hargaJual}
                      onChange={(e) => setHargaJual(e.target.value)}
                      required
                      min={0}
                      placeholder="Contoh: 32500"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary focus:bg-background focus:border-border-brand focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-text-secondary block mb-1">
                      Stok <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      value={stok}
                      onChange={(e) => setStok(e.target.value)}
                      required
                      min={0}
                      placeholder="Contoh: 100"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary focus:bg-background focus:border-border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-text-secondary block mb-1">Stok Minimum</label>
                    <input
                      type="number"
                      value={stokMin}
                      onChange={(e) => setStokMin(e.target.value)}
                      min={0}
                      placeholder="Contoh: 5 (opsional)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary focus:bg-background focus:border-border-brand focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-text-secondary block mb-1">Deskripsi</label>
                  <textarea
                    rows={3}
                    value={deskripsi}
                    onChange={(e) => setDeskripsi(e.target.value)}
                    placeholder="Deskripsi barang (opsional)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs text-text-primary focus:bg-background focus:border-border-brand focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="p-4 border-t border-border-light flex items-center justify-end gap-3 bg-background shrink-0">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-xl border border-border-light text-xs font-semibold text-text-primary hover:bg-background-soft transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-brand-primary text-text-white text-xs font-bold hover:bg-brand-primary-dark transition-all shadow-brand flex items-center gap-2 disabled:opacity-50"
                >
                  {submitting && <Loader2 size={14} className="animate-spin" />}
                  {submitting ? "Menyimpan..." : "Simpan Barang"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}