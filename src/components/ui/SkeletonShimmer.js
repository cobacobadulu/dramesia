"use client"

export default function SkeletonShimmer({
  variant = "card",
  count = 1,
  className = "",
}) {
  const items = Array.from({ length: count })

  const base = "relative overflow-hidden bg-surface-2"

  const shimmer = (
    <span
      aria-hidden="true"
      className="absolute inset-0 -translate-x-full"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
        animation: "dramesia-shimmer 1.2s infinite",
      }}
    />
  )

  const keyframes = (
    <style>{`
      @keyframes dramesia-shimmer {
        100% { transform: translateX(100%); }
      }
    `}</style>
  )

  if (variant === "text") {
    return (
      <>
        {keyframes}
        <div className={`space-y-2 ${className}`}>
          {items.map((_, i) => (
            <div key={i} className={`${base} h-3 rounded-lg w-full`}>
              {shimmer}
            </div>
          ))}
        </div>
      </>
    )
  }

  if (variant === "row") {
    return (
      <>
        {keyframes}
        <div className={`space-y-3 ${className}`}>
          {items.map((_, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-2xl p-3 bg-surface border border-line"
            >
              <div className={`${base} w-16 h-20 rounded-xl shrink-0`}>
                {shimmer}
              </div>
              <div className="flex-1 space-y-2 py-1">
                <div className={`${base} h-3.5 rounded-lg w-3/4`}>
                  {shimmer}
                </div>
                <div className={`${base} h-2.5 rounded-lg w-1/2`}>
                  {shimmer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }

  return (
    <>
      {keyframes}
      <div className={`grid grid-cols-2 gap-3 ${className}`}>
        {items.map((_, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden bg-surface border border-line"
          >
            <div className={`${base} aspect-[3/4] w-full`}>{shimmer}</div>
            <div className="p-2 space-y-1.5">
              <div className={`${base} h-3 rounded-md w-4/5`}>{shimmer}</div>
              <div className={`${base} h-2 rounded-md w-1/3`}>{shimmer}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
