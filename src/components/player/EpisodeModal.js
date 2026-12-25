"use client"

import { X, Lock, Coins } from "lucide-react"

export default function EpisodeModal({
  isOpen,
  onClose,
  episodes = [],
  currentEpisode = 1,
  onSelect,
  loading = false,
  freeLimit = 20,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[80vh] rounded-t-3xl bg-surface border-t border-line overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-line shrink-0">
          <div>
            <h3 className="text-sm font-bold">
              Pilih Episode ({episodes.length})
            </h3>
            <p className="text-[10px] text-muted">
              Ep 1–{freeLimit} gratis · sisanya 1 koin/episode
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-line text-muted"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto p-4">
          {loading && (
            <p className="text-[10px] text-gold mb-2">Memproses...</p>
          )}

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
                      ? "bg-surface-2 border-line text-muted/60"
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
      </div>
    </div>
  )
}
