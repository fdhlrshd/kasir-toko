"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  Eye,
  EyeOff,
  Store,
  Loader2,
  ArrowLeft,
  Check,
  X,
} from "lucide-react";

function PasswordCheck({ met, label }: { met: boolean; label: string }) {
  return (
    <div
      className={`flex items-center gap-1.5 text-[11px] transition-colors ${
        met ? "text-success font-medium" : "text-text-muted"
      }`}
    >
      {met ? (
        <Check size={13} className="shrink-0" />
      ) : (
        <X size={13} className="shrink-0" />
      )}
      <span>{label}</span>
    </div>
  );
}

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const checks = {
    minLength: password.length >= 6,
    hasLetter: /[a-zA-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    matches: confirmPassword.length > 0 && password === confirmPassword,
  };

  const isPasswordValid = checks.minLength && checks.hasLetter && checks.hasNumber;
  const canSubmit = Boolean(token) && isPasswordValid && checks.matches && !loading;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Tautan reset tidak valid atau token tidak ditemukan.");
      return;
    }

    if (!isPasswordValid) {
      setError(
        "Password baru minimal 6 karakter serta wajib mengandung huruf dan angka."
      );
      return;
    }

    if (!checks.matches) {
      setError("Konfirmasi password tidak cocok dengan password baru.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          password,
          confirmPassword,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data.error ||
            "Tautan reset tidak valid atau sudah kedaluwarsa. Silakan minta tautan baru."
        );
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1800);
    } catch {
      setError("Terjadi kesalahan koneksi. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-3 sm:p-6 bg-gradient-to-br from-[#dbeafe] via-[#e8efff] to-[#dfe7fb] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-20 w-[340px] h-[340px] rotate-12 bg-white/45 rounded-[44px]" />
        <div className="absolute top-12 left-28 w-[220px] h-[220px] rotate-45 bg-blue-300/20 rounded-[36px]" />
        <div className="absolute -bottom-24 -right-20 w-[380px] h-[380px] -rotate-12 bg-white/50 rounded-[48px]" />
        <div className="absolute bottom-14 right-32 w-[210px] h-[210px] rotate-45 bg-indigo-300/20 rounded-[36px]" />
      </div>

      <div className="relative z-10 w-full max-w-md bg-background rounded-2xl sm:rounded-3xl shadow-xl border border-white/80 px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-text-white bg-brand-primary shadow-brand">
            <Store size={20} />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-text-primary">
            Kasir Toko
          </span>
        </div>

        <div className="text-left mb-5">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
            Atur Ulang Password
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Masukkan password baru untuk mengamankan akses akun toko Anda.
          </p>
        </div>

        {!token && !success && (
          <div className="mb-4 px-3.5 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left space-y-1.5">
            <p className="font-semibold">Tautan reset tidak lengkap</p>
            <p className="text-amber-800/90 leading-relaxed">
              Token tidak ditemukan pada URL. Silakan ajukan permintaan reset
              password baru melalui halaman lupa password.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 px-3.5 py-2.5 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-medium text-left"
          >
            {error}
          </div>
        )}

        {success ? (
          <div className="space-y-4">
            <div className="px-4 py-3.5 rounded-xl bg-success/10 border border-success/30 text-text-primary text-xs leading-relaxed space-y-1">
              <p className="font-semibold text-success">
                Password berhasil diperbarui
              </p>
              <p className="text-text-secondary">
                Akun Anda sudah aktif dengan password baru. Mengalihkan ke
                halaman masuk...
              </p>
            </div>
            <Link
              href="/login"
              className="w-full h-10 bg-brand-primary text-text-white text-sm font-semibold rounded-xl hover:bg-brand-primary-dark transition-all flex items-center justify-center shadow-brand"
            >
              Masuk Sekarang
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 text-left w-full">
              <label
                htmlFor="new-password"
                className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider"
              >
                Password Baru
              </label>
              <div className="relative w-full">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
                  <Lock size={16} />
                </div>
                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password baru"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-border-light bg-background-soft pl-9 pr-9 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:bg-background focus:border-border-brand focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Tampilkan atau sembunyikan password baru"
                  className="text-text-muted hover:text-text-secondary p-0.5 absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {password.length > 0 && (
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 px-1 pt-1.5">
                  <PasswordCheck
                    met={checks.minLength}
                    label="Minimal 6 karakter"
                  />
                  <PasswordCheck
                    met={checks.hasLetter}
                    label="Mengandung huruf"
                  />
                  <PasswordCheck
                    met={checks.hasNumber}
                    label="Mengandung angka"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1 text-left w-full">
              <label
                htmlFor="confirm-new-password"
                className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider"
              >
                Konfirmasi Password Baru
              </label>
              <div className="relative w-full">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
                  <Lock size={16} />
                </div>
                <input
                  id="confirm-new-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Ulangi password baru"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-xl border border-border-light bg-background-soft pl-9 pr-9 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:bg-background focus:border-border-brand focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label="Tampilkan atau sembunyikan konfirmasi password"
                  className="text-text-muted hover:text-text-secondary p-0.5 absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>

              {confirmPassword.length > 0 && (
                <div className="px-1 pt-1">
                  <PasswordCheck
                    met={checks.matches}
                    label="Konfirmasi password cocok"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full h-10 bg-brand-primary text-text-white text-sm font-semibold rounded-xl hover:bg-brand-primary-dark hover:-translate-y-0.5 hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-brand active:scale-95 mt-1"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Menyimpan Password..." : "Simpan Password Baru"}
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-border-light flex items-center justify-between gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-brand-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Kembali ke halaman masuk</span>
          </Link>

          {!token && !success && (
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-brand-primary hover:underline"
            >
              Minta link baru
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}