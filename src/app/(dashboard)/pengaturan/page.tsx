"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  User,
  Mail,
  Store,
  Lock,
  Eye,
  EyeOff,
  Save,
  KeyRound,
  Loader2,
  Check,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export default function PengaturanPage() {
  const { data: session, update } = useSession();

  // State Informasi Pengguna
  const [namaPengguna, setNamaPengguna] = useState("");
  const [email, setEmail] = useState("");
  const [userLoading, setUserLoading] = useState(false);
  const [userSuccess, setUserSuccess] = useState(false);
  const [userError, setUserError] = useState("");

  // State Informasi Toko
  const [namaToko, setNamaToko] = useState("");
  const [tokoLoading, setTokoLoading] = useState(false);
  const [tokoSuccess, setTokoSuccess] = useState(false);
  const [tokoError, setTokoError] = useState("");

  // State Ubah Password
  const [passwordLama, setPasswordLama] = useState("");
  const [passwordBaru, setPasswordBaru] = useState("");
  const [konfirmasiPasswordBaru, setKonfirmasiPasswordBaru] = useState("");
  const [showPassLama, setShowPassLama] = useState(false);
  const [showPassBaru, setShowPassBaru] = useState(false);
  const [showPassKonfirm, setShowPassKonfirm] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setNamaPengguna(
        (session.user as any)?.namaPengguna || session.user.name || ""
      );
      setEmail(session.user.email || "");
      setNamaToko((session.user as any)?.namaToko || "");
    }
  }, [session]);

  // Submit Nama Pengguna
  async function handleUserSubmit(e: React.FormEvent) {
    e.preventDefault();
    setUserError("");
    setUserSuccess(false);
    setUserLoading(true);

    const targetNama = namaPengguna.trim();

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ namaPengguna: targetNama }),
      });

      const data = await res.json();

      if (!res.ok) {
        setUserError(data.error || "Gagal menyimpan informasi pengguna");
        setUserLoading(false);
        return;
      }

      setNamaPengguna(targetNama);
      await update();
      setUserSuccess(true);
    } catch {
      setUserError("Terjadi kesalahan koneksi ke server");
    } finally {
      setUserLoading(false);
    }
  }

  // Submit Nama Toko
  async function handleTokoSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTokoError("");
    setTokoSuccess(false);
    setTokoLoading(true);

    const targetToko = namaToko.trim();

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ namaToko: targetToko }),
      });

      const data = await res.json();

      if (!res.ok) {
        setTokoError(data.error || "Gagal menyimpan informasi toko");
        setTokoLoading(false);
        return;
      }

      setNamaToko(targetToko);
      await update();
      setTokoSuccess(true);
    } catch {
      setTokoError("Terjadi kesalahan koneksi ke server");
    } finally {
      setTokoLoading(false);
    }
  }

  // Submit Password
  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    if (passwordBaru !== konfirmasiPasswordBaru) {
      setPasswordError("Konfirmasi password baru tidak cocok");
      return;
    }

    setPasswordLoading(true);

    try {
      const res = await fetch("/api/profile/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passwordLama, passwordBaru }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPasswordError(data.error || "Gagal mengubah password");
        setPasswordLoading(false);
        return;
      }

      setPasswordSuccess(true);
      setPasswordLama("");
      setPasswordBaru("");
      setKonfirmasiPasswordBaru("");
    } catch {
      setPasswordError("Terjadi kesalahan koneksi ke server");
    } finally {
      setPasswordLoading(false);
    }
  }

  return (
    <div className="p-4 sm:p-8 flex-1 flex flex-col gap-5 max-w-5xl w-full mx-auto text-text-primary overflow-y-auto">
      {/* --- 1. INFORMASI PENGGUNA --- */}
      <form
        onSubmit={handleUserSubmit}
        className="bg-background border border-border-light rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b sm:border-b-0 border-border-light">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <User size={20} />
            </div>
            <div>
              <h2 className="font-bold text-text-primary text-sm sm:text-base">
                Informasi Pengguna
              </h2>
              <p className="text-xs text-text-muted">
                Perbarui nama tampilan akun Anda.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={userLoading}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-brand-primary text-text-white text-xs font-semibold hover:bg-brand-primary-dark transition-all flex items-center gap-2 shadow-xs disabled:opacity-50 shrink-0 cursor-pointer"
          >
            {userLoading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}
            {userLoading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>

        {userError && (
          <div className="px-3 py-2 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold">
            {userError}
          </div>
        )}
        {userSuccess && (
          <div className="px-3 py-2 rounded-xl bg-success/10 border border-success/30 text-success text-xs font-semibold flex items-center gap-2">
            <Check size={14} /> Informasi pengguna berhasil disimpan
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-text-primary block mb-1.5">
              Nama Pengguna
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                required
                value={namaPengguna}
                onChange={(e) => {
                  setNamaPengguna(e.target.value);
                  setUserSuccess(false);
                }}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs sm:text-sm text-text-primary focus:bg-background focus:border-border-brand focus:outline-none transition-all"
                placeholder="Nama Pengguna"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-text-primary block">
                Email
              </label>
              <div className="flex items-center gap-1 text-[10px] text-text-muted bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded-md">
                <AlertTriangle size={11} className="text-amber-500" />
                <span>Permanen</span>
              </div>
            </div>
            <div className="relative">
              <Mail
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="email"
                readOnly
                value={email}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-border-light bg-neutral-100 dark:bg-neutral-900 text-xs sm:text-sm text-text-muted cursor-not-allowed focus:outline-none transition-all"
                title="Email tidak dapat diubah"
              />
              <Lock
                size={14}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted/50"
              />
            </div>
          </div>
        </div>
      </form>

      {/* --- 2. INFORMASI TOKO --- */}
      <form
        onSubmit={handleTokoSubmit}
        className="bg-background border border-border-light rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b sm:border-b-0 border-border-light">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Store size={20} />
            </div>
            <div>
              <h2 className="font-bold text-text-primary text-sm sm:text-base">
                Informasi Toko
              </h2>
              <p className="text-xs text-text-muted">
                Perbarui nama toko Anda.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={tokoLoading}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-brand-primary text-text-white text-xs font-semibold hover:bg-brand-primary-dark transition-all flex items-center gap-2 shadow-xs disabled:opacity-50 shrink-0 cursor-pointer"
          >
            {tokoLoading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}
            {tokoLoading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>

        {tokoError && (
          <div className="px-3 py-2 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold">
            {tokoError}
          </div>
        )}
        {tokoSuccess && (
          <div className="px-3 py-2 rounded-xl bg-success/10 border border-success/30 text-success text-xs font-semibold flex items-center gap-2">
            <Check size={14} /> Informasi toko berhasil disimpan
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="text-xs font-semibold text-text-primary block mb-1.5">
              Nama Toko
            </label>
            <div className="relative">
              <Store
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                required
                value={namaToko}
                onChange={(e) => {
                  setNamaToko(e.target.value);
                  setTokoSuccess(false);
                }}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs sm:text-sm text-text-primary focus:bg-background focus:border-border-brand focus:outline-none transition-all"
                placeholder="Nama Toko Anda"
              />
            </div>
          </div>
        </div>
      </form>

      {/* --- 3. UBAH PASSWORD --- */}
      <form
        onSubmit={handlePasswordSubmit}
        className="bg-background border border-border-light rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Lock size={20} />
          </div>
          <div>
            <h2 className="font-bold text-text-primary text-sm sm:text-base">
              Ubah Password
            </h2>
            <p className="text-xs text-text-muted">
              Pastikan akun Anda menggunakan password yang kuat.
            </p>
          </div>
        </div>

        {passwordError && (
          <div className="px-3 py-2 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold">
            {passwordError}
          </div>
        )}
        {passwordSuccess && (
          <div className="px-3 py-2 rounded-xl bg-success/10 border border-success/30 text-success text-xs font-semibold flex items-center gap-2">
            <Check size={14} /> Password berhasil diubah
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-text-primary block mb-1.5">
              Password Saat Ini
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type={showPassLama ? "text" : "password"}
                required
                value={passwordLama}
                onChange={(e) => {
                  setPasswordLama(e.target.value);
                  setPasswordSuccess(false);
                }}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs sm:text-sm text-text-primary focus:bg-background focus:border-border-brand focus:outline-none transition-all"
                placeholder="Masukkan password saat ini"
              />
              <button
                type="button"
                onClick={() => setShowPassLama((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
              >
                {showPassLama ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-text-primary block mb-1.5">
              Password Baru
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type={showPassBaru ? "text" : "password"}
                required
                minLength={6}
                value={passwordBaru}
                onChange={(e) => {
                  setPasswordBaru(e.target.value);
                  setPasswordSuccess(false);
                }}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs sm:text-sm text-text-primary focus:bg-background focus:border-border-brand focus:outline-none transition-all"
                placeholder="Masukkan password baru"
              />
              <button
                type="button"
                onClick={() => setShowPassBaru((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
              >
                {showPassBaru ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-text-primary block mb-1.5">
              Konfirmasi Password Baru
            </label>
            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type={showPassKonfirm ? "text" : "password"}
                required
                minLength={6}
                value={konfirmasiPasswordBaru}
                onChange={(e) => {
                  setKonfirmasiPasswordBaru(e.target.value);
                  setPasswordSuccess(false);
                }}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-border-light bg-background-soft text-xs sm:text-sm text-text-primary focus:bg-background focus:border-border-brand focus:outline-none transition-all"
                placeholder="Konfirmasi password baru"
              />
              <button
                type="button"
                onClick={() => setShowPassKonfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
              >
                {showPassKonfirm ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
          <div className="bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 rounded-xl p-3.5 text-xs flex gap-3 max-w-md overflow-hidden shrink-0">
            <CheckCircle2
              size={16}
              className="text-blue-700 dark:text-blue-300 shrink-0 mt-0.5"
            />
            <div className="flex flex-col gap-1 text-slate-900 dark:text-slate-100">
              <span className="font-semibold text-blue-950 dark:text-blue-200">
                Tips membuat password yang kuat:
              </span>
              <ul className="list-disc list-inside text-[11px] text-slate-700 dark:text-slate-300 space-y-0.5">
                <li>Minimal 6 karakter</li>
                <li>Gunakan kombinasi huruf besar, kecil, angka, dan simbol</li>
                <li>Jangan gunakan informasi yang mudah ditebak</li>
              </ul>
            </div>
          </div>

          <button
            type="submit"
            disabled={passwordLoading}
            className="px-5 py-2.5 rounded-xl bg-brand-primary text-text-white text-xs font-semibold hover:bg-brand-primary-dark transition-all flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 shrink-0 cursor-pointer"
          >
            {passwordLoading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <KeyRound size={14} />
            )}
            {passwordLoading ? "Memproses..." : "Ubah Password"}
          </button>
        </div>
      </form>
    </div>
  );
}