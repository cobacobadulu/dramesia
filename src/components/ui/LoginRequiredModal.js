"use client"

import { useRouter } from "next/navigation"
import { LogIn } from "lucide-react"

export default function LoginRequiredModal({
  isOpen,
  message = "Kamu harus login dulu untuk melanjutkan.",
  onClose,
}) {
  const router = useRouter()

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl bg-surface border border-line p-5"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center">
            <LogIn size={18} />
          </span>
          <h3 className="text-sm font-bold">Login Diperlukan</h3>
        </div>

        <p className="text-xs text-muted leading-relaxed">{message}</p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            onClick={onClose}
            className="py-2.5 rounded-xl text-xs font-bold border border-line text-muted"
          >
            Nanti Saja
          </button>
          <button
            onClick={() => {
              onClose?.()
              router.push("/login")
            }}
            className="py-2.5 rounded-xl text-xs font-bold text-white accent-gradient"
          >
            Masuk Sekarang
          </button>
        </div>
      </div>
    </div>
  )
}
