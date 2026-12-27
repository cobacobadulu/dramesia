"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { LogOut, User, Settings } from "lucide-react"
import VipCard from "@/components/profile/VipCard"
import CoinCard from "@/components/profile/CoinCard"
import TransactionModal from "@/components/profile/TransactionModal"
import { getUser, signOut } from "@/lib/auth"
import { createClient } from "@/lib/supabase/client"

const HISTORY_KEY = "dramesia_watch_history"

export default function ProfilPage() {
  const [user, setUser] = useState(null)
  const [loadingUser, setLoadingUser] = useState(true)
  const [coinBalance, setCoinBalance] = useState(0)
  const [watchedCount, setWatchedCount] = useState(0)
  const [likedCount, setLikedCount] = useState(0)
  const [commentCount, setCommentCount] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTab, setModalTab] = useState("vip")

  useEffect(() => {
    const loadUser = async () => {
      const u = await getUser()
      setUser(u)

      if (u) {
        const supabase = createClient()
        const { data } = await supabase
          .from("profiles")
          .select("coin_balance, is_vip")
          .eq("id", u.id)
          .single()

        if (data) {
          setCoinBalance(data.coin_balance ?? 0)
        }

        const { count: watched } = await supabase
          .from("watch_history")
          .select("id", { count: "exact", head: true })
          .eq("user_id", u.id)
        setWatchedCount(watched ?? 0)

        const { count: liked } = await supabase
          .from("favorites")
          .select("id", { count: "exact", head: true })
          .eq("user_id", u.id)
        setLikedCount(liked ?? 0)

        const { count: comments } = await supabase
          .from("comments")
          .select("id", { count: "exact", head: true })
          .eq("user_id", u.id)
        setCommentCount(comments ?? 0)
      } else {
        try {
          const raw = localStorage.getItem(HISTORY_KEY)
          const list = raw ? JSON.parse(raw) : []
          setWatchedCount(Array.isArray(list) ? list.length : 0)
        } catch {
          setWatchedCount(0)
        }
        setLikedCount(0)
        setCommentCount(0)
      }

      setLoadingUser(false)
    }

    loadUser()
  }, [])

  const openVip = () => {
    setModalTab("vip")
    setModalOpen(true)
  }

  const openCoin = () => {
    setModalTab("coin")
    setModalOpen(true)
  }

  const handleLogout = async () => {
    await signOut()
    setUser(null)
    setCoinBalance(0)
    setWatchedCount(0)
    setLikedCount(0)
    setCommentCount(0)
  }

  return (
    <div className="px-4 pt-6 space-y-4 max-w-md mx-auto">
      <div className="rounded-2xl p-4 bg-surface border border-line flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-line flex items-center justify-center">
          <User size={26} className="text-gold" />
        </div>

        <div className="flex-1 min-w-0">
          {loadingUser ? (
            <p className="text-xs text-muted">Memuat akun...</p>
          ) : user ? (
            <>
              <p className="text-sm font-bold truncate">
                {user.user_metadata?.full_name || user.email}
              </p>
              <p className="text-[10px] text-muted truncate">{user.email}</p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold">Guest</p>
              <p className="text-xs text-muted">Masuk atau daftar akun</p>
            </>
          )}
        </div>

        {user ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-[10px] font-bold border border-line text-muted"
          >
            <LogOut size={12} />
            Keluar
          </button>
        ) : (
          <Link
            href="/login"
            className="px-3 py-2 rounded-xl text-[10px] font-bold text-white accent-gradient"
          >
            Masuk
          </Link>
        )}
      </div>

      <VipCard isVip={false} isLoggedIn={!!user} onUpgrade={openVip} />
      <CoinCard balance={coinBalance} onBuy={openCoin} />

      <div className="rounded-2xl p-4 bg-surface border border-line">
        <p className="text-sm font-bold mb-3">Statistik</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <Link
            href="/riwayat"
            className="rounded-xl bg-surface-2 p-3 block active:opacity-70"
          >
            <p className="text-lg font-extrabold">{watchedCount}</p>
            <p className="text-[10px] text-muted">Ditonton</p>
          </Link>

          <Link
            href="/favorit"
            className="rounded-xl bg-surface-2 p-3 block active:opacity-70"
          >
            <p className="text-lg font-extrabold">{likedCount}</p>
            <p className="text-[10px] text-muted">Disukai</p>
          </Link>

          <div className="rounded-xl bg-surface-2 p-3">
            <p className="text-lg font-extrabold">{commentCount}</p>
            <p className="text-[10px] text-muted">Komentar</p>
          </div>
        </div>
      </div>

      <Link
        href="/pengaturan"
        className="rounded-2xl p-4 bg-surface border border-line flex items-center gap-3 active:opacity-70"
      >
        <span className="w-10 h-10 rounded-xl bg-surface-2 border border-line flex items-center justify-center text-gold">
          <Settings size={18} />
        </span>
        <span className="text-sm font-bold flex-1">Pengaturan</span>
        <span className="text-muted">›</span>
      </Link>

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalTab}
      />
    </div>
  )
}
