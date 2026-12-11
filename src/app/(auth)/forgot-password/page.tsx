"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Store, Loader2, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Email wajib diisi");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data.error || "Terjadi kesalahan saat memproses permintaan reset password"
        );
        return;
      }

      setSuccessMessage(
        data.message ||
          "Jika email terdaftar, tautan reset password telah dikirim."
      );
    } catch {
      setError("Terjadi kesalahan koneksi. Coba lagi.");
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
            Lupa Password
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Masukkan email akun Anda untuk menerima tautan reset password.
          </p>
        </div>

        {error && (
          <div className="mb-3.5 px-3 py-2 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs text-left">
            {error}
          </div>
        )}

        {successMessage ? (
          <div className="space-y-4">
            <div className="px-3.5 py-3 rounded-xl bg-success/10 border border-success/30 text-text-primary text-xs leading-relaxed">
              {successMessage} Silakan cek kotak masuk atau folder spam email
              Anda.
            </div>
            <button
              type="button"
              onClick={() => {
                setSuccessMessage("");
                setError("");
              }}
              className="w-full h-10 border border-border-light rounded-xl text-xs sm:text-sm font-semibold text-text-primary bg-background hover:bg-background-soft transition-all"
            >
              Kirim Ulang
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-1 text-left w-full">
              <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">
                Email
              </label>
              <div className="relative w-full">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  placeholder="Masukan email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-border-light bg-background-soft pl-9 pr-3 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:bg-background focus:border-border-brand focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full h-10 bg-brand-primary text-text-white text-sm font-semibold rounded-xl hover:bg-brand-primary-dark hover:-translate-y-0.5 hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-brand active:scale-95 mt-1"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Mengirim..." : "Kirim Tautan Reset"}
            </button>
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-border-light">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-brand-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Kembali ke halaman masuk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}