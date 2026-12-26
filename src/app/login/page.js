"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, User } from "lucide-react"
import { signInWithEmail, signUpWithEmail, signInWithGoogle } from "@/lib/auth"

export default function LoginPage() {
  const router = useRouter()
  const [tab, setTab] = useState("masuk")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [form, setForm] = useState({
    identifier: "",
    password: "",
    username: "",
    fullName: "",
    email: "",
    phone: "",
    confirmPassword: "",
  })

  const update = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleMasuk = async (e) => {
    e.preventDefault()
    setErrorMsg("")
    setLoading(true)
    try {
      await signInWithEmail(form.identifier, form.password)
      router.push("/profil")
    } catch (err) {
      setErrorMsg(err.message || "Gagal masuk. Cek email dan kata sandi.")
    } finally {
      setLoading(false)
    }
  }

  const handleDaftar = async (e) => {
    e.preventDefault()
    setErrorMsg("")
    if (form.password.length < 6) {
      setErrorMsg("Kata sandi minimal 6 karakter.")
      return
    }
    if (form.password !== form.confirmPassword) {
      setErrorMsg("Kata sandi dan ulangi kata sandi tidak sama.")
      return
    }
    setLoading(true)
    try {
      await signUpWithEmail(form.email, form.password, {
        username: form.username,
        full_name: form.fullName,
        phone: form.phone,
      })
      setErrorMsg("Berhasil daftar! Cek email untuk verifikasi.")
    } catch (err) {
      setErrorMsg(err.message || "Gagal daftar.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="px-4 pt-6 max-w-md mx-auto">
      <div className="rounded-3xl p-5 bg-surface border border-line">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-line flex items-center justify-center">
            <User size={26} className="text-gold" />
          </div>
          <div>
            <p className="text-base font-bold">Guest</p>
            <p className="text-xs text-muted">Masuk atau daftar akun</p>
          </div>
          <span className="ml-auto text-[10px] font-bold px-2 py-1 rounded-full border border-line text-muted">
            Non-VIP
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            onClick={() => { setTab("masuk"); setErrorMsg("") }}
            className={`py-2 rounded-xl text-xs font-bold border ${
              tab === "masuk"
                ? "text-gold border-gold/40 bg-gold/10"
                : "text-muted border-line"
            }`}
          >
            Masuk
          </button>
          <button
            onClick={() => { setTab("daftar"); setErrorMsg("") }}
            className={`py-2 rounded-xl text-xs font-bold border ${
              tab === "daftar"
                ? "text-gold border-gold/40 bg-gold/10"
                : "text-muted border-line"
            }`}
          >
            Daftar
          </button>
        </div>

        {errorMsg && (
          <div className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-[11px] text-red-400">
            {errorMsg}
          </div>
        )}

        {tab === "masuk" ? (
          <form onSubmit={handleMasuk} className="space-y-3">
            <input
              type="email"
              placeholder="Email"
              value={form.identifier}
              onChange={update("identifier")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
              required
            />
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Kata Sandi"
                value={form.password}
                onChange={update("password")}
                className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-muted">
                <input type="checkbox" className="w-4 h-4" />
                Ingat saya
              </label>
              <button
                type="button"
                onClick={() => setErrorMsg("Fitur lupa sandi segera hadir.")}
                className="text-xs font-bold text-gold"
              >
                Lupa sandi?
              </button>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-bold text-white accent-gradient disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleDaftar} className="space-y-3">
            <div className="rounded-xl border border-gold/30 bg-gold/5 px-3 py-2 text-[11px] text-gold">
              Promo Spesial: Daftar sekarang langsung dapat 50 Koin gratis!
            </div>
            <input
              type="text"
              placeholder="Username (huruf, angka, _ atau .)"
              value={form.username}
              onChange={update("username")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
              required
            />
            <input
              type="text"
              placeholder="Nama Lengkap"
              value={form.fullName}
              onChange={update("fullName")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={update("email")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
              required
            />
            <input
              type="text"
              placeholder="No. HP (contoh: 08123456789)"
              value={form.phone}
              onChange={update("phone")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
            />
            <input
              type="password"
              placeholder="Kata Sandi (min. 6 karakter)"
              value={form.password}
              onChange={update("password")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
              required
            />
            <input
              type="password"
              placeholder="Ulangi Kata Sandi"
              value={form.confirmPassword}
              onChange={update("confirmPassword")}
              className="w-full bg-surface-2 border border-line rounded-xl px-4 py-3 text-sm outline-none"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-bold text-white accent-gradient disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Daftar Akun"}
            </button>
          </form>
        )}

        <div className="my-4 flex items-center gap-2">
          <div className="h-px flex-1 bg-line" />
          <span className="text-[10px] text-muted">atau</span>
          <div className="h-px flex-1 bg-line" />
        </div>

        <button
          onClick={signInWithGoogle}
          className="w-full py-3 rounded-xl text-sm font-bold border border-line bg-surface-2 flex items-center justify-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="w-5 h-5"
          >
            <path
              fill="#FFC107"
              d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            />
            <path
              fill="#FF3D00"
              d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            />
            <path
              fill="#4CAF50"
              d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            />
            <path
              fill="#1976D2"
              d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            />
          </svg>
          Login dengan Google
        </button>
      </div>
    </div>
  )
}
