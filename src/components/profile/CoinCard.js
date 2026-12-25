"use client"

import { Coins } from "lucide-react"

export default function CoinCard({ balance = 0, onBuy }) {
  return (
    <div className="rounded-2xl p-4 bg-surface border border-line">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center">
            <Coins size={20} className="text-gold" />
          </div>
          <div>
            <p className="text-lg font-extrabold text-gold">
              {balance} Koin
            </p>
            <p className="text-[10px] text-muted">
              1 Koin = Buka 1 Episode terkunci
            </p>
          </div>
        </div>

        <button
          onClick={onBuy}
          className="px-3 py-2 rounded-xl text-xs font-bold text-gold border border-gold/40 bg-gold/10"
        >
          Beli Koin
        </button>
      </div>
    </div>
  )
}
