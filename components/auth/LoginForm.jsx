"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, LogIn, AlertCircle, ArrowLeft } from "lucide-react";
import { createClient } from "../../lib/supabase/client";

export default function LoginForm({ initialError = "" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState(
    initialError === "unauthorized"
      ? "Akun ini tidak punya akses admin."
      : ""
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }
    if (loading) return;

    setErrorMsg("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg("Email dan password wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error || !data?.user) {
        const msg = error?.message || "";
        if (msg.toLowerCase().includes("invalid login credentials")) {
          setErrorMsg("Email atau password salah.");
        } else if (msg) {
          setErrorMsg(`Gagal login: ${msg}`);
        } else {
          setErrorMsg("Email atau password salah.");
        }
        setLoading(false);
        return;
      }

      const { data: isAdmin, error: adminErr } = await supabase.rpc("is_admin");

      if (adminErr || !isAdmin) {
        await supabase.auth.signOut();
        setErrorMsg(
          adminErr
            ? `Gagal verifikasi admin: ${adminErr.message}`
            : "Akun ini tidak punya akses admin."
        );
        setLoading(false);
        return;
      }

      // Gunakan navigasi penuh agar cookie sesi langsung terbaca oleh proxy.js & Server Components
      window.location.assign(new URL("/admin", window.location.origin).href);
    } catch (err) {
      setErrorMsg(
        err?.message ||
          "Gagal terhubung ke layanan autentikasi. Pastikan konfigurasi Supabase di .env.local sudah diisi."
      );
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-surface-card border-[1.5px] border-ink rounded-xl p-6 shadow-[3px_3px_0px_#14171F] flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <span className="self-start inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 rounded bg-marker-highlight border border-ink text-ink">
          <Lock size={13} />
          <span>AKSES ADMIN TI 1A</span>
        </span>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink mt-1">
          Masuk Dashboard
        </h1>
        <p className="text-sm text-ink-muted">
          Khusus pengelola kelas untuk mengatur foto gallery, profil Tell Me,
          archive, dan credits.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          id="login-error"
          className="p-3 rounded-lg border-[1.5px] border-status-error bg-red-50 text-status-error text-sm font-semibold flex items-start gap-2"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="font-mono text-xs font-bold uppercase text-ink"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            disabled={loading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-invalid={Boolean(errorMsg)}
            aria-describedby={errorMsg ? "login-error" : undefined}
            placeholder="admin@contoh.com"
            className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm md:text-base text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-ink disabled:opacity-60"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="font-mono text-xs font-bold uppercase text-ink"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            disabled={loading}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-invalid={Boolean(errorMsg)}
            aria-describedby={errorMsg ? "login-error" : undefined}
            placeholder="Masukkan password"
            className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm md:text-base text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-ink disabled:opacity-60"
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="min-h-[48px] w-full rounded-lg bg-ink text-surface-card font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 border-[1.5px] border-ink shadow-[3px_3px_0px_#5B6170] hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <LogIn size={16} />
          <span>{loading ? "Memeriksa akun..." : "Masuk sebagai Admin"}</span>
        </button>
      </form>

      <div className="pt-3 border-t border-ink/15 flex items-center justify-between text-xs text-ink-muted">
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-mono font-bold text-ink hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Beranda</span>
        </Link>
        <span className="font-mono text-[10px] uppercase">
          Tanpa daftar publik
        </span>
      </div>
    </div>
  );
}
