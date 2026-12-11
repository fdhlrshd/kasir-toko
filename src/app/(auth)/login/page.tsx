"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Mail, Lock, Eye, EyeOff, Store, Loader2, ArrowRight, Check, X } from "lucide-react";
import Image from "next/image";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: React.ReactNode;
  rightElement?: React.ReactNode;
}

function FormField({ label, icon, rightElement, ...props }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1 text-left w-full">
      <label className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">
        {label}
      </label>
      <div className="relative w-full">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
          {icon}
        </div>
        <input
          {...props}
          className="w-full rounded-xl border border-border-light bg-background-soft pl-9 pr-9 py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted focus:bg-background focus:border-border-brand focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}

function ChecklistItem({ met, label }: { met: boolean; label: string }) {
  return (
    <div className={`flex items-center gap-1.5 text-[11px] transition-colors ${met ? "text-success" : "text-text-muted"}`}>
      {met ? <Check size={13} className="shrink-0" /> : <X size={13} className="shrink-0" />}
      <span>{label}</span>
    </div>
  );
}

function GoogleButton({
  label,
  onClick,
  disabled = false,
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full h-10 flex items-center justify-center gap-2.5 border border-border-light rounded-xl text-xs sm:text-sm font-semibold text-text-primary bg-background hover:bg-background-soft hover:border-border-medium hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <svg className="w-4 h-4" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
      </svg>
      {label}
    </button>
  );
}

function BrandHeader({ align = "left" }: { align?: "left" | "center" }) {
  return (
    <div className={`flex items-center gap-2.5 mb-4 ${align === "center" ? "justify-center" : "justify-start"}`}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-text-white bg-brand-primary shadow-brand">
        <Store size={20} />
      </div>
      <span className="text-xl font-extrabold tracking-tight text-text-primary">Kasir Toko</span>
    </div>
  );
}

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isRegister, setIsRegister] = useState(searchParams.get("mode") === "register");
  const [covering, setCovering] = useState(false);

  function toggleMode(target: boolean) {
    if (target === isRegister) return;
    setCovering(true);
    setTimeout(() => {
      setIsRegister(target);
      setCovering(false);
    }, 450);
  }

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [regForm, setRegForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [regError, setRegError] = useState("");
  const [regLoading, setRegLoading] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [agreeReg, setAgreeReg] = useState(false);

  const loginValid = loginForm.email.trim() !== "" && loginForm.password.trim() !== "";

  // Syarat password — dicek real-time
  const passwordChecks = {
    minLength: regForm.password.length >= 6,
    hasLetter: /[a-zA-Z]/.test(regForm.password),
    hasNumber: /[0-9]/.test(regForm.password),
    matches: regForm.confirmPassword.length > 0 && regForm.password === regForm.confirmPassword,
  };
  const passwordValid = passwordChecks.minLength && passwordChecks.hasLetter && passwordChecks.hasNumber;

  const regValid =
    regForm.email.trim() !== "" &&
    passwordValid &&
    passwordChecks.matches &&
    agreeReg;

  async function handleGoogleAuth() {
    setLoginError("");
    setRegError("");
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    const result = await signIn("credentials", {
      email: loginForm.email,
      password: loginForm.password,
      redirect: false,
    });

    if (result?.error) {
      setLoginError("Email atau password salah");
      setLoginLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setRegError("");

    if (!passwordValid) {
      setRegError("Password belum memenuhi semua syarat");
      return;
    }
    if (!passwordChecks.matches) {
      setRegError("Konfirmasi password tidak cocok");
      return;
    }

    setRegLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: regForm.email, password: regForm.password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setRegError(data.error || "Gagal mendaftar");
        setRegLoading(false);
        return;
      }

      const loginResult = await signIn("credentials", {
        email: regForm.email,
        password: regForm.password,
        redirect: false,
      });

      if (loginResult?.error) {
        setRegError("Pendaftaran berhasil. Silakan login manual.");
        setRegLoading(false);
        return;
      }

      router.push("/onboarding");
      router.refresh();
    } catch {
      setRegError("Terjadi kesalahan koneksi. Coba lagi.");
      setRegLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-3 sm:p-6 bg-gradient-to-br from-brand-primary-dark via-brand-primary to-brand-primary-mid overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rotate-45 bg-white/5 rounded-3xl" />
        <div className="absolute -bottom-32 -right-20 w-[460px] h-[460px] rotate-45 bg-white/5 rounded-3xl" />
      </div>

      <div className="relative w-full max-w-4xl min-h-[580px] bg-background rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* --- FORM REGISTRASI --- */}
        <div
          className={`w-full md:w-1/2 px-6 py-6 sm:px-8 sm:py-6 flex flex-col justify-center transition-all duration-300 ${
            isRegister ? "block" : "hidden md:block md:opacity-0 md:pointer-events-none"
          }`}
        >
          <div className="w-full max-w-sm mx-auto">
            <BrandHeader align="left" />
            
            <div className="text-left mb-4">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">Mulai Gratis Sekarang</h1>
              <p className="text-xs text-text-secondary mt-1">Buat akun tokomu hanya dalam 1 menit.</p>
            </div>

            {regError && (
              <div className="mb-3 px-3 py-2 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs text-left">
                {regError}
              </div>
            )}

            <form onSubmit={handleRegister} className="flex flex-col gap-3">
              <FormField
                label="Email Toko"
                icon={<Mail size={16} />}
                type="email"
                placeholder="Masukan email"
                required
                value={regForm.email}
                onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
              />

              <div className="flex flex-col gap-1.5">
                <FormField
                  label="Password"
                  icon={<Lock size={16} />}
                  type={showRegPassword ? "text" : "password"}
                  placeholder="Masukan password"
                  required
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((v) => !v)}
                      className="text-text-muted hover:text-text-secondary p-0.5"
                      tabIndex={-1}
                    >
                      {showRegPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />

                {/* Ceklis syarat password — muncul begitu mulai ngetik */}
                {regForm.password.length > 0 && (
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 px-1 pt-0.5">
                    <ChecklistItem met={passwordChecks.minLength} label="Minimal 6 karakter" />
                    <ChecklistItem met={passwordChecks.hasLetter} label="Mengandung huruf" />
                    <ChecklistItem met={passwordChecks.hasNumber} label="Mengandung angka" />
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <FormField
                  label="Konfirmasi Password"
                  icon={<Lock size={16} />}
                  type={showRegPassword ? "text" : "password"}
                  placeholder="Konfirmasi password"
                  required
                  value={regForm.confirmPassword}
                  onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })}
                />
                {regForm.confirmPassword.length > 0 && (
                  <div className="px-1">
                    <ChecklistItem met={passwordChecks.matches} label="Password cocok" />
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer my-0.5">
                <input
                  type="checkbox"
                  checked={agreeReg}
                  onChange={(e) => setAgreeReg(e.target.checked)}
                  className="rounded border-border-medium accent-brand-primary w-4 h-4"
                />
                <span className="text-xs leading-tight">
                  Saya setuju <a href="#" className="text-brand-primary font-semibold hover:underline">Syarat</a> &amp;{" "}
                  <a href="#" className="text-brand-primary font-semibold hover:underline">Privasi</a>
                </span>
              </label>

              <button
                type="submit"
                disabled={regLoading || !regValid}
                className="w-full h-10 bg-brand-primary text-text-white text-sm font-semibold rounded-xl hover:bg-brand-primary-dark hover:-translate-y-0.5 hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-brand active:scale-95"
              >
                {regLoading && <Loader2 size={16} className="animate-spin" />}
                {regLoading ? "Membuat Akun..." : "Daftar"}
              </button>

              <div className="flex items-center gap-3 my-0.5">
                <div className="flex-1 h-px bg-border-light" />
                <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">atau</span>
                <div className="flex-1 h-px bg-border-light" />
              </div>

              <GoogleButton
                label={googleLoading ? "Mengalihkan..." : "Daftar dengan Google"}
                onClick={handleGoogleAuth}
                disabled={googleLoading}
              />
            </form>

            <div className="mt-4 text-center md:hidden pt-3 border-t border-border-light">
              <p className="text-xs text-text-secondary">
                Sudah punya akun?{" "}
                <button
                  type="button"
                  onClick={() => setIsRegister(false)}
                  className="text-brand-primary font-bold hover:underline inline-flex items-center gap-0.5"
                >
                  Masuk sekarang <ArrowRight size={12} />
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* --- FORM LOGIN --- */}
        <div
          className={`w-full md:w-1/2 px-6 py-6 sm:px-8 sm:py-6 flex flex-col justify-center transition-all duration-300 ${
            !isRegister ? "block" : "hidden md:block md:opacity-0 md:pointer-events-none"
          }`}
        >
          <div className="w-full max-w-sm mx-auto">
            <BrandHeader align="left" />
            
            <div className="text-left mb-4">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">Masuk ke Toko</h1>
              <p className="text-xs text-text-secondary mt-1">Kelola transaksi dan stok barang dalam satu tempat.</p>
            </div>

            {loginError && (
              <div className="mb-3 px-3 py-2 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs text-left">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-3.5">
              <FormField
                label="Email"
                icon={<Mail size={16} />}
                type="email"
                placeholder="Masukan email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />

              <div>
                <FormField
                  label="Password"
                  icon={<Lock size={16} />}
                  type={showLoginPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((v) => !v)}
                      className="text-text-muted hover:text-text-secondary p-0.5"
                      tabIndex={-1}
                    >
                      {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />
                <div className="flex justify-end mt-1">
                  <a href="/forgot-password" className="text-xs font-medium text-brand-primary hover:underline">
                    Lupa password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                disabled={loginLoading || !loginValid}
                className="w-full h-10 bg-brand-primary text-text-white text-sm font-semibold rounded-xl hover:bg-brand-primary-dark hover:-translate-y-0.5 hover:shadow-md transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-brand active:scale-95"
              >
                {loginLoading && <Loader2 size={16} className="animate-spin" />}
                {loginLoading ? "Memproses..." : "Masuk"}
              </button>

              <div className="flex items-center gap-3 my-0.5">
                <div className="flex-1 h-px bg-border-light" />
                <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">atau</span>
                <div className="flex-1 h-px bg-border-light" />
              </div>

              <GoogleButton
                label={googleLoading ? "Mengalihkan..." : "Masuk dengan Google"}
                onClick={handleGoogleAuth}
                disabled={googleLoading}
              />
            </form>

            <div className="mt-4 text-center md:hidden pt-3 border-t border-border-light">
              <p className="text-xs text-text-secondary">
                Belum memiliki akun?{" "}
                <button
                  type="button"
                  onClick={() => setIsRegister(true)}
                  className="text-brand-primary font-bold hover:underline inline-flex items-center gap-0.5"
                >
                  Daftar sekarang <ArrowRight size={12} />
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* --- PANEL OVERLAY SLIDING (DESKTOP) --- */}
        <div
          className="hidden md:flex absolute inset-y-0 flex-col items-center justify-center text-text-white text-center p-8 bg-gradient-to-br from-brand-primary-dark to-brand-primary transition-all duration-500 ease-in-out z-20"
          style={{
            left: covering ? "0%" : isRegister ? "50%" : "0%",
            width: covering ? "100%" : "50%",
            borderRadius: covering 
              ? "0px" 
              : isRegister 
                ? "32px 0 0 32px" 
                : "0 32px 32px 0",
          }}
        >
          <div className={`relative z-10 flex flex-col items-center w-full max-w-sm px-4 transition-opacity duration-200 ${covering ? "opacity-0" : "opacity-100 delay-200"}`}>
            
            {/* --- PEMBARUAN DI SINI: MEMPERBESAR GAMBAR --- */}
            <div className="relative w-full aspect-square mb-6">
              <Image src="/images/login-illustrations.png" alt="Kasir Toko" fill className="object-contain" priority />
            </div>

            {isRegister ? (
              <>
                <h2 className="text-xl font-bold tracking-tight mb-1.5 text-center">Sudah Punya Akun?</h2>
                <p className="text-xs text-text-white/80 leading-relaxed mb-5 text-center">
                  Masuk untuk melanjutkan kelola transaksi kasir dan pantau laporan penjualan tokomu.
                </p>
                <button
                  onClick={() => toggleMode(false)}
                  className="w-full bg-background text-brand-primary text-sm font-bold rounded-xl py-2.5 shadow-md hover:bg-background-soft hover:-translate-y-0.5 transition-all active:scale-95"
                >
                  Masuk ke Akun
                </button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold tracking-tight mb-1.5 text-center">Belum Punya Akun?</h2>
                <p className="text-xs text-text-white/80 leading-relaxed mb-5 text-center">
                  Daftarkan tokomu sekarang! Nikmati kemudahan pengelolaan stok dan transaksi kasir.
                </p>
                <button
                  onClick={() => toggleMode(true)}
                  className="w-full bg-background text-brand-primary text-sm font-bold rounded-xl py-2.5 shadow-md hover:bg-background-soft hover:-translate-y-0.5 transition-all active:scale-95"
                >
                  Buat Akun Sekarang
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <AuthContent />
    </Suspense>
  );
}