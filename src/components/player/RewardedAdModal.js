"use client"

import { useEffect, useRef, useState } from "react"
import { X, Gift, Volume2, VolumeX } from "lucide-react"

const TOTAL_ADS = 3
const AD_DURATION = 15 // detik per iklan

export default function RewardedAdModal({
  isOpen,
  onClose,
  onReward,
}) {
  const [adIndex, setAdIndex] = useState(1)
  const [remaining, setRemaining] = useState(AD_DURATION)
  const [muted, setMuted] = useState(true)
  const [finished, setFinished] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    setAdIndex(1)
    setRemaining(AD_DURATION)
    setFinished(false)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || finished) return
    if (remaining <= 0) {
      if (adIndex < TOTAL_ADS) {
        setAdIndex((i) => i + 1)
        setRemaining(AD_DURATION)
      } else {
        setFinished(true)
        if (timerRef.current) clearInterval(timerRef.current)
      }
      return
    }
    timerRef.current = setInterval(() => {
      setRemaining((r) => r - 1)
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isOpen, remaining, adIndex, finished])

  if (!isOpen) return null

  const progress = ((adIndex - 1) * AD_DURATION + (AD_DURATION - remaining)) / (TOTAL_ADS * AD_DURATION) * 100

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-white/10 text-white">
          {finished ? "Iklan selesai" : `Iklan ${adIndex}/${TOTAL_ADS} · Sisa ${remaining} dtk`}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted((m) => !m)}
            className="px-3 py-1.5 rounded-full text-[10px] font-bold bg-white/10 text-white flex items-center gap-1"
          >
            {muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
            {muted ? "Bisu" : "Suara"}
          </button>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-full text-[10px] font-bold bg-white/10 text-white"
          >
            Tutup
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-sm aspect-[9/16] rounded-2xl bg-gradient-to-b from-indigo-900 via-purple-900 to-black flex flex-col items-center justify-center gap-4 border border-line">
          <Gift size={48} className="text-gold" />
          <p className="text-sm font-bold text-white text-center px-6">
            {finished ? "Iklan selesai! Episode dibuka gratis." : `Iklan ${adIndex} dari ${TOTAL_ADS}`}
          </p>
          {!finished && (
            <p className="text-[10px] text-white/70">
              Tunggu {remaining} detik untuk melanjutkan
            </p>
          )}
          {finished && (
            <button
              onClick={onReward}
              className="mt-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white accent-gradient"
            >
              Lanjut Nonton
            </button>
          )}
        </div>
      </div>

      <div className="px-4 pb-6">
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full accent-gradient transition-all"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
      </div>
    </div>
  )
}
