"use client"

import { CheckCircle2, Info } from "lucide-react"

export default function Toast({ message, type = "success" }) {
  if (!message) return null

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-toast-in">
      <div className="flex items-center gap-2 rounded-2xl bg-surface border border-line px-4 py-2.5 shadow-2xl">
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center ${
            type === "success"
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-gold/15 text-gold"
          }`}
        >
          {type === "success" ? (
            <CheckCircle2 size={14} />
          ) : (
            <Info size={14} />
          )}
        </span>
        <span className="text-xs font-semibold text-white whitespace-nowrap">
          {message}
        </span>
      </div>
    </div>
  )
}
