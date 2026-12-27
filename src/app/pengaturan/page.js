"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, Moon, ShieldCheck, LogOut, User } from "lucide-react"
import { getUser, signOut } from "@/lib/auth"

const SETTINGS_KEY = "dramesia_settings"

export default function PengaturanPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [darkMode, setDarkMode] = useState(true)
  const [adultContent, setAdultContent] = useState(false)

  useEffect(() => {
    const load = async () => {
      const u = await getUser()
      setUser(u)
    }
    load()

    try {
      const raw = localStorage.getItem(SETTINGS_KEY)
      if (raw) {
        const s = JSON.parse(raw)
        const nextDark = s.darkMode ?? true
        setDarkMode(nextDark)
        setAdultContent(s.adultContent ?? false)
        document.documentElement.setAttribute(
          "data-theme",
          nextDark ? "dark" : "light"
        )
      }
    } catch {
      // diam saja
    }
  }, [])

  const saveSettings = (next) => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next))
    } catch {
      // diam saja
    }
  }

  const toggleDark = () => {
    const next = !darkMode
    setDarkMode(next)
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light")
    saveSettings({ darkMode: next, adultContent })
  }

  const toggleAdult = () => {
    const next = !adultContent
    setAdultContent(next)
    saveSettings({ darkMode, adultContent: next })
  }

  const handleLogout = async () => {
    await signOut()
    setUser(null)
    router.push("/profil")
  }

  return (
    <div className="px-4 pt-6 max-w-md mx-auto">
      <div className="flex items-center gap-2 mb-5">
        <Link
          href="/profil"
          className="w-9 h-9 rounded-full glass flex items-center justify-center"
        >
          <ChevronLeft size={18} />
        </Link>
        <h1 className="text-xl font-extrabold">Pengaturan</h1>
      </div>

      <div className="rounded-2xl bg-surface border border-line overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-line">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-surface-2 border border-line flex items-center justify-center text-gold">
              <Moon size={18} />
            </span>
            <div>
              <p className="text-sm font-bold">Tema Tampilan</p>
              <p className="text-[10px] text-muted">
                {darkMode ? "Mode Gelap aktif" : "Mode Terang aktif"}
              </p>
            </div>
          </div>
          <button
            onClick={toggleDark}
            className={`w-11 h-6 rounded-full transition-colors flex items-center px-1 ${
              darkMode ? "accent-gradient justify-end" : "bg-surface-2 border border-line justify-start"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white" />
          </button>
        </div>

        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-surface-2 border border-line flex items-center justify-center text-gold">
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className="text-sm font-bold">Konten Dewasa</p>
              <p className="text-[10px] text-muted">
                {adultContent ? "Konten 18+ ditampilkan" : "Mode Aman · Konten 18+ disembunyikan"}
              </p>
            </div>
          </div>
          <button
            onClick={toggleAdult}
            className={`w-11 h-6 rounded-full transition-colors flex items-center px-1 ${
              adultContent ? "accent-gradient justify-end" : "bg-surface-2 border border-line justify-start"
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white" />
          </button>
        </div>
      </div>

      {user && (
        <div className="mt-4 rounded-2xl bg-surface border border-line overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-line">
            <span className="w-10 h-10 rounded-xl bg-surface-2 border border-line flex items-center justify-center text-gold">
              <User size={18} />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">
                {user.user_metadata?.full_name || user.email}
              </p>
              <p className="text-[10px] text-muted truncate">{user.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-4 active:opacity-70"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                <LogOut size={18} />
              </span>
              <div className="text-left">
                <p className="text-sm font-bold text-red-400">Keluar Akun</p>
                <p className="text-[10px] text-muted">Keluar dari akun Dramesia</p>
              </div>
            </div>
          </button>
        </div>
      )}
    </div>
  )
}
