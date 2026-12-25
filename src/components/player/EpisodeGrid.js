"use client"

import { Lock, Coins } from "lucide-react"

export default function EpisodeGrid({
  episodes = [],
  currentEpisode = 1,
  onSelect,
  loading = false,
  freeLimit = 20,
}) {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold">
          Pilih Episode ({episodes.length})
        </h3>
        {loading && (
          <span className="text-[10px] text-gold">Memproses...</span>
        )}
      </div>

      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-[10px] text-muted">
        <Coins size={12} className="text-gold" />
        Ep 1–{freeLimit} gratis · sisanya 1 koin/episode
      </div>

      <div className="grid grid-cols-5 gap-2">
        {episodes.map((ep) => {
          const isCurrent = ep.number === currentEpisode
          const isLocked = ep.locked

          return (
            <button
              key={ep.number}
              onClick={() => onSelect?.(ep)}
              className={`relative aspect-square rounded-xl flex items-center justify-center text-xs font-bold border transition-colors ${
                isCurrent
                  ? "accent-gradient text-white border-transparent"
                  : isLocked
                  ? "bg-surface border-line text-muted/60"
                  : "bg-surface-2 border-line text-white"
              }`}
            >
              {ep.number}
              {isLocked && (
                <Lock
                  size={10}
                  className="absolute top-1 right-1 text-gold/70"
                />
              )}
              {isCurrent && (
                <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-white" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
