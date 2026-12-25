"use client"

import { useState } from "react"
import VipCard from "@/components/profile/VipCard"
import CoinCard from "@/components/profile/CoinCard"
import TransactionModal from "@/components/profile/TransactionModal"

export default function ProfilPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTab, setModalTab] = useState("vip")

  const openVip = () => {
    setModalTab("vip")
    setModalOpen(true)
  }

  const openCoin = () => {
    setModalTab("coin")
    setModalOpen(true)
  }

  return (
    <div className="px-4 pt-6 space-y-4">
      <div className="rounded-2xl p-4 bg-surface border border-line flex items-center gap-3">
        <div className="w-14 h-14 rounded-full accent-gradient flex items-center justify-center text-xl font-extrabold text-white">
          D
        </div>
        <div>
          <p className="text-base font-bold">Guest</p>
          <p className="text-xs text-muted">Masuk atau daftar akun</p>
        </div>
      </div>

      <VipCard isVip={false} onUpgrade={openVip} />
      <CoinCard balance={100} onBuy={openCoin} />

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
