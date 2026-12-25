"use client"

export default function VipCard({ isVip = false, onUpgrade }) {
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

      {!isVip && (
        <button
          onClick={onUpgrade}
          className="mt-4 w-full py-2.5 rounded-xl text-sm font-bold text-white accent-gradient"
        >
          Upgrade ke VIP · Buka 100% Episode
        </button>
      )}
    </div>
  )
}
