"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import VideoPlayer from "@/components/player/VideoPlayer"
import EpisodeModal from "@/components/player/EpisodeModal"
import CommentModal from "@/components/player/CommentModal"
import UnlockModal from "@/components/player/UnlockModal"
import { apiPost } from "@/lib/api"

const FREE_LIMIT = 20

export default function WatchPage({ params }) {
  const router = useRouter()
  const [drama, setDrama] = useState(null)
  const [episodes, setEpisodes] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentEpisode, setCurrentEpisode] = useState(null)
  const [showEpisodes, setShowEpisodes] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [unlockedIds, setUnlockedIds] = useState([])
  const [loadingUnlock, setLoadingUnlock] = useState(false)
  const [message, setMessage] = useState("")
  const [pendingLockedEpisode, setPendingLockedEpisode] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/episode?dramaId=${encodeURIComponent(params.id)}`)
        const data = await res.json()
        if (data.success) {
          setDrama(data.drama)
          setEpisodes(data.data || [])
          if (data.data?.length > 0) {
            setCurrentEpisode(data.data[0])
          }
        } else {
          setMessage(data.message || "Drama tidak ditemukan.")
        }
      } catch {
        setMessage("Gagal memuat drama.")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [params.id])

  const isUnlocked = (ep) => ep.isFree || unlockedIds.includes(ep.id)

  const handleSelectEpisode = (ep) => {
    if (isUnlocked(ep)) {
      setCurrentEpisode(ep)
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
        setCurrentEpisode(pendingLockedEpisode)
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
    const targetNumber = Math.max(1, pendingLockedEpisode.number - 1)
    const found = episodes.find((e) => e.number === targetNumber)
    if (found) setCurrentEpisode(found)
    setPendingLockedEpisode(null)
  }

  if (loading) {
    return (
      <div className="px-4 pt-10 text-xs text-muted max-w-md mx-auto">
        Memuat drama...
      </div>
    )
  }

  if (!drama) {
    return (
      <div className="px-4 pt-10 text-xs text-muted max-w-md mx-auto">
        {message || "Drama tidak ditemukan."}
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto pb-6">
      <div className="relative">
        <button
          onClick={() => router.back()}
          className="absolute top-3 left-3 z-30 w-9 h-9 rounded-full glass flex items-center justify-center"
        >
          <ChevronLeft size={18} />
        </button>

        <VideoPlayer
          src={currentEpisode?.videoUrl || ""}
          title={drama.title}
          provider={drama.provider}
          description={drama.description}
          onLike={() => {}}
          onComment={() => setShowComments(true)}
          onShare={() => {}}
        />
      </div>

      <div className="px-4 py-4 flex items-center justify-between border-b border-line">
        <div>
          <p className="text-xs text-muted">Episode</p>
          <p className="text-sm font-bold">
            Ep {currentEpisode?.number || 1} / {episodes.length}
          </p>
        </div>
        <button
          onClick={() => setShowEpisodes(true)}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white accent-gradient"
        >
          Daftar Episode
        </button>
      </div>

      {message && (
        <p className="px-4 py-2 text-xs text-red-400">{message}</p>
      )}

      <EpisodeModal
        isOpen={showEpisodes}
        onClose={() => setShowEpisodes(false)}
        episodes={episodes.map((ep) => ({
          ...ep,
          locked: !isUnlocked(ep),
        }))}
        currentEpisode={currentEpisode?.number || 1}
        onSelect={handleSelectEpisode}
        loading={loadingUnlock}
        freeLimit={FREE_LIMIT}
      />

      <CommentModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        dramaId={drama.id}
      />

      <UnlockModal
        isOpen={!!pendingLockedEpisode}
        episodeNumber={pendingLockedEpisode?.number}
        totalEpisodes={episodes.length}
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
    </div>
  )
}
