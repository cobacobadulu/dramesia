"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import VideoPlayer from "@/components/player/VideoPlayer"
import EpisodeGrid from "@/components/player/EpisodeGrid"
import CommentSection from "@/components/player/CommentSection"
import UnlockModal from "@/components/player/UnlockModal"
import { apiPost } from "@/lib/api"

const FREE_LIMIT = 20
const TOTAL_EPISODES = 50

const dummyEpisodes = Array.from({ length: TOTAL_EPISODES }, (_, i) => ({
  number: i + 1,
  id: `ep-${i + 1}`,
  locked: i >= FREE_LIMIT,
}))

export default function WatchPage({ params }) {
  const router = useRouter()
  const [currentEpisode, setCurrentEpisode] = useState(1)
  const [showEpisodes, setShowEpisodes] = useState(false)
  const [unlockedIds, setUnlockedIds] = useState([])
  const [loadingUnlock, setLoadingUnlock] = useState(false)
  const [message, setMessage] = useState("")
  const [pendingLockedEpisode, setPendingLockedEpisode] = useState(null)

  const isUnlocked = (ep) => !ep.locked || unlockedIds.includes(ep.id)

  const handleSelectEpisode = (ep) => {
    if (isUnlocked(ep)) {
      setCurrentEpisode(ep.number)
      setShowEpisodes(false)
      return
    }
    setPendingLockedEpisode(ep)
    setShowEpisodes(false)
  }

  const handleUnlockWithCoin = async () => {
    if (!pendingLockedEpisode) return
    setLoadingUnlock(true)
    setMessage("")
    try {
      const res = await apiPost("/api/episode/unlock", {
        episodeId: pendingLockedEpisode.id,
      })
      if (res.success) {
        setUnlockedIds((prev) => [...prev, pendingLockedEpisode.id])
        setCurrentEpisode(pendingLockedEpisode.number)
        setPendingLockedEpisode(null)
      } else {
        setMessage(res.message || "Gagal membuka episode.")
      }
    } catch {
      setMessage("Koin tidak cukup atau kamu belum login.")
      setPendingLockedEpisode(null)
      router.push("/profil")
    } finally {
      setLoadingUnlock(false)
    }
  }

  const handlePlayLastUnlocked = () => {
    if (!pendingLockedEpisode) return
    setCurrentEpisode(Math.max(1, pendingLockedEpisode.number - 1))
    setPendingLockedEpisode(null)
  }

  return (
    <div className="max-w-md mx-auto">
      <VideoPlayer
        src=""
        title="Pewaris Tersembunyi Raja Naga"
        provider="DramaBox"
        description="Kisah pewaris rahasia yang bangkit menaklukkan kerajaan."
        onLike={() => {}}
        onComment={() => {}}
        onShare={() => {}}
      />

      <div className="px-4 py-4 flex items-center justify-between border-b border-line">
        <div>
          <p className="text-xs text-muted">Episode</p>
          <p className="text-sm font-bold">
            Ep {currentEpisode} / {TOTAL_EPISODES}
          </p>
        </div>
        <button
          onClick={() => setShowEpisodes(!showEpisodes)}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white accent-gradient"
        >
          Daftar Episode
        </button>
      </div>

      {message && (
        <p className="px-4 py-2 text-xs text-red-400">{message}</p>
      )}

      {showEpisodes && (
        <EpisodeGrid
          episodes={dummyEpisodes.map((ep) => ({
            ...ep,
            locked: !isUnlocked(ep),
          }))}
          currentEpisode={currentEpisode}
          onSelect={handleSelectEpisode}
          loading={loadingUnlock}
          freeLimit={FREE_LIMIT}
        />
      )}

      <UnlockModal
        isOpen={!!pendingLockedEpisode}
        episodeNumber={pendingLockedEpisode?.number}
        totalEpisodes={TOTAL_EPISODES}
        freeLimit={FREE_LIMIT}
        onClose={() => setPendingLockedEpisode(null)}
        onUpgradeVip={() => {
          setPendingLockedEpisode(null)
          router.push("/profil")
        }}
        onBuyCoin={handleUnlockWithCoin}
        onPlayLast={handlePlayLastUnlocked}
        loading={loadingUnlock}
      />

      <CommentSection comments={[]} />
    </div>
  )
}
