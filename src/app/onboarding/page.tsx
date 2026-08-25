"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { 
  User, 
  Store, 
  Info, 
  ArrowRight, 
  Loader2, 
  Lock 
} from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const { update } = useSession();

  const [namaPengguna, setNamaPengguna] = useState("");
  const [namaToko, setNamaToko] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ namaPengguna, namaToko }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Gagal menyimpan data");
        setLoading(false);
        return;
      }

      await update();
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan koneksi. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-text-primary flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-5xl w-full bg-white border border-border-light rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        
        {/* --- PANEL KIRI: HANYA TAMPIL DI DESKTOP (HIDDEN DI MOBILE) --- */}
        <div className="hidden lg:flex lg:col-span-5 border-r border-border-light relative items-center justify-center bg-slate-50/40 p-6 overflow-hidden">
          
          {/* Logo Brand Melayang di Atas Gambar */}
          <div className="absolute top-6 left-6 z-10">
            <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/60 shadow-sm">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white bg-brand-primary shadow-sm">
                <Store size={16} />
              </div>
              <span className="text-base font-extrabold tracking-tight text-text-primary">
                Kasir Toko
              </span>
            </div>
          </div>

          {/* Gambar Ilustrasi Utama */}
          <Image
            src="/images/onboarding-illustration.png"
            alt="Kasir Toko Onboarding"
            width={500}
            height={600}
            className="w-full h-auto block object-contain"
            priority
          />
        </div>

        {/* --- PANEL KANAN: FORM ONBOARDING --- */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center text-left bg-white h-full">
          <div className="w-full max-w-sm mx-auto">
            
            {/* Header Brand (Hanya Tampil di Mobile) */}
            <div className="flex lg:hidden items-center justify-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white bg-brand-primary shadow-sm">
                <Store size={16} />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-text-primary">
                Kasir Toko
              </span>
            </div>

            {/* Step Badge Indicator */}
            <div className="flex flex-col items-center mb-5 sm:mb-6">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs sm:text-sm font-bold shadow-brand">
                1
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-brand-primary mt-1.5">
                Data Diri &amp; Toko
              </span>
              <div className="w-8 sm:w-10 h-0.5 bg-brand-primary rounded-full mt-1.5" />
            </div>

            {/* Heading Form */}
            <div className="text-center mb-5 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-text-primary tracking-tight">
                Mari mulai dengan informasi dasar
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Informasi ini dapat diubah nanti di pengaturan.
              </p>
            </div>

            {error && (
              <div className="mb-4 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
              
              {/* Field: Nama Pengguna */}
              <div className="flex flex-col gap-1.5">
                <label className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                  <User size={14} className="text-brand-primary" />
                  Nama Pengguna
                </label>
                <input
                  type="text"
                  required
                  value={namaPengguna}
                  onChange={(e) => setNamaPengguna(e.target.value)}
                  placeholder="Masukkan nama pengguna"
                  className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-border-light bg-slate-50/60 text-xs sm:text-sm text-text-primary focus:bg-white focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all placeholder:text-text-muted"
                />
              </div>

              {/* Field: Nama Toko */}
              <div className="flex flex-col gap-1.5">
                <label className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                  <Store size={14} className="text-brand-primary" />
                  Nama Toko
                </label>
                <input
                  type="text"
                  required
                  value={namaToko}
                  onChange={(e) => setNamaToko(e.target.value)}
                  placeholder="Masukkan nama toko"
                  className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-border-light bg-slate-50/60 text-xs sm:text-sm text-text-primary focus:bg-white focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all placeholder:text-text-muted"
                />
              </div>

              {/* Tips Box */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-start gap-2.5 sm:gap-3 text-xs">
                <Info size={16} className="text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-brand-primary block text-xs">Tips</span>
                  <span className="text-[10px] sm:text-[11px] text-text-secondary leading-tight block mt-0.5">
                    Gunakan nama yang mudah diingat dan sesuai dengan identitas tokomu.
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 sm:py-3 rounded-xl bg-brand-primary text-white text-xs sm:text-sm font-bold hover:bg-brand-primary-dark transition-all shadow-brand flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 mt-1 sm:mt-2"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <span>Simpan &amp; Lanjutkan</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Footer Lock Text */}
            <p className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] text-text-muted text-center mt-4 sm:mt-5">
              <Lock size={12} className="shrink-0" />
              Data kamu aman dan hanya digunakan untuk keperluan aplikasi Kasir Toko.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}