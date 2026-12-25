"use client"

import { Crown } from "lucide-react"

export default function VipCard({ isVip = false, isLoggedIn = false, onUpgrade }) {
  return (
    <div className="rounded-2xl p-4 bg-surface border border-line">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold">
            Status Akun
          </p>
          <p className="text-xs text-muted mt-0.5">
            {isVip
              ? "Kamu menikmati akses penuh semua episode."
              : "Upgrade ke VIP untuk membuka 100% episode."}
          </p>
        </div>

        <span
          className={`text-[10px] font-bold px-2 py-1 rounded-full border ${
            isVip
              ? "text-gold border-gold/40 bg-gold/10"
              : "text-muted border-line"
          }`}
        >
          {isVip ? "VIP" : "Non-VIP"}
        </span>
      </div>

      {!isVip && isLoggedIn && (
        <button
          onClick={onUpgrade}
          className="mt-4 w-full py-2.5 rounded-xl text-sm font-bold text-white accent-gradient flex items-center justify-center gap-2"
        >
          <Crown size={16} className="text-gold" />
          Upgrade ke VIP · Buka 100% Episode
        </button>
      )}
    </div>
  )
}
