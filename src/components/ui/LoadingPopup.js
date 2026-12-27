"use client"

export default function LoadingPopup({
  isOpen = false,
  message = "Memuat...",
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <style>{`
        @keyframes dramesia-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes dramesia-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(0.96); }
        }
      `}</style>

      <div
        className="flex flex-col items-center gap-3 px-6 py-5 rounded-3xl bg-surface border border-line shadow-2xl"
        style={{ animation: "dramesia-pulse 1.6s ease-in-out infinite" }}
      >
        <span className="relative w-12 h-12 rounded-full accent-gradient flex items-center justify-center">
          <span
            className="absolute inset-0 rounded-full border-2 border-white/30 border-t-white"
            style={{ animation: "dramesia-spin 0.9s linear infinite" }}
          />
          <span className="w-2.5 h-2.5 rounded-full bg-white/90" />
        </span>

        <p className="text-xs font-semibold text-muted">{message}</p>
      </div>
    </div>
  )
}
