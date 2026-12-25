"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { LogOut } from "lucide-react"
import VipCard from "@/components/profile/VipCard"
import CoinCard from "@/components/profile/CoinCard"
import TransactionModal from "@/components/profile/TransactionModal"
import { getUser, signOut } from "@/lib/auth"
import { createClient } from "@/lib/supabase/client"

export default function ProfilPage() {
  const [user, setUser] = useState(null)
  const [loadingUser, setLoadingUser] = useState(true)
  const [coinBalance, setCoinBalance] = useState(0)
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
  }

  return (
    <div className="px-4 pt-6 space-y-4 max-w-md mx-auto">
      <div className="rounded-2xl p-4 bg-surface border border-line flex items-center gap-3">
        <div className="w-14 h-14 rounded-full accent-gradient flex items-center justify-center text-xl font-extrabold text-white">
          {user?.email ? user.email.charAt(0).toUpperCase() : "D"}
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

      <VipCard isVip={false} onUpgrade={openVip} />
      <CoinCard balance={coinBalance} onBuy={openCoin} />

      <div className="rounded-2xl p-4 bg-surface border border-line">
        <p className="text-sm font-bold mb-3">Statistik</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-surface-2 p-3">
            <p className="text-lg font-extrabold">0</p>
            <p className="text-[10px] text-muted">Ditonton</p>
          </div>
          <div className="rounded-xl bg-surface-2 p-3">
            <p className="text-lg font-extrabold">0</p>
            <p className="text-[10px] text-muted">Disukai</p>
          </div>
          <div className="rounded-xl bg-surface-2 p-3">
            <p className="text-lg font-extrabold">0</p>
            <p className="text-[10px] text-muted">Komentar</p>
          </div>
        </div>
      </div>

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalTab}
      />
    </div>
  )
}
