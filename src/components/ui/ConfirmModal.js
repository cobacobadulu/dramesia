"use client"

import { AlertTriangle } from "lucide-react"

export default function ConfirmModal({
  isOpen,
  title = "Konfirmasi",
  message = "",
  confirmLabel = "Ya, Lanjutkan",
  cancelLabel = "Batal",
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl bg-surface border border-line p-5"
      >
        <div className="flex items-center gap-3 mb-3">
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              danger ? "bg-red-500/15 text-red-400" : "bg-gold/15 text-gold"
            }`}
          >
            <AlertTriangle size={18} />
          </span>
          <h3 className="text-sm font-bold">{title}</h3>
        </div>

        {message && (
          <p className="text-xs text-muted leading-relaxed">{message}</p>
        )}

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            onClick={onCancel}
            disabled={loading}
            className="py-2.5 rounded-xl text-xs font-bold border border-line text-muted disabled:opacity-60"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`py-2.5 rounded-xl text-xs font-bold text-white disabled:opacity-60 ${
              danger ? "bg-red-500" : "accent-gradient"
            }`}
          >
            {loading ? "Memproses..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
