"use client"

import { Lock, Crown, Coins, Play } from "lucide-react"

export default function UnlockModal({
  isOpen,
  episodeNumber,
  totalEpisodes,
  freeLimit,
  onClose,
  onUpgradeVip,
  onBuyCoin,
  onPlayLast,
  loading = false,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl bg-surface border-t border-line p-5 pb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-full bg-surface-2 border border-line flex items-center justify-center">
            <Lock size={18} className="text-gold" />
          </div>
          <div>
            <p className="text-sm font-bold">
              Episode {episodeNumber} Terkunci
            </p>
            <p className="text-[10px] text-muted">
              Ep 1–{freeLimit} gratis · {totalEpisodes} episode total
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <button
            onClick={onUpgradeVip}
            className="w-full py-3 rounded-xl text-sm font-bold text-white accent-gradient flex items-center justify-center gap-2"
          >
            <Crown size={16} className="text-gold" />
            Buka Semua dengan VIP
          </button>

          <button
            onClick={onBuyCoin}
            disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-bold text-gold border border-gold/40 bg-gold/10 flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Coins size={16} />
            {loading
              ? "Memproses..."
              : `Buka Episode Ini · 1 Koin`}
          </button>

          <button
            onClick={onPlayLast}
            className="w-full py-3 rounded-xl text-xs font-bold text-muted border border-line bg-surface-2 flex items-center justify-center gap-2"
          >
            <Play size={14} />
            Putar Episode Sebelumnya
          </button>
        </div>
      </div>
    </div>
  )
}
