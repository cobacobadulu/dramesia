"use client"

import { Lock } from "lucide-react"

export default function EpisodeGrid({
  episodes = [],
  currentEpisode = 1,
  onSelect,
}) {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold">
          Pilih Episode ({episodes.length})
        </h3>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {episodes.map((ep) => {
          const isCurrent = ep.number === currentEpisode
          const isLocked = ep.locked

          return (
            <button
              key={ep.number}
              onClick={() => onSelect?.(ep)}
              disabled={isLocked}
              className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold border transition-colors ${
                isCurrent
                  ? "accent-gradient text-white border-transparent"
                  : isLocked
                  ? "bg-surface border-line text-muted/50 cursor-not-allowed"
                  : "bg-surface-2 border-line text-white"
              }`}
            >
              {isLocked ? (
                <span className="flex items-center gap-1">
                  <Lock size={12} />
                  {ep.number}
                </span>
              ) : (
                ep.number
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
