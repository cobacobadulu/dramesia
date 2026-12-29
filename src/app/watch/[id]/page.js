"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import VideoPlayer from "@/components/player/VideoPlayer"
import EpisodeModal from "@/components/player/EpisodeModal"
import CommentModal from "@/components/player/CommentModal"
import UnlockModal from "@/components/player/UnlockModal"
import RewardedAdModal from "@/components/player/RewardedAdModal"
import Toast from "@/components/ui/Toast"
import LoadingPopup from "@/components/ui/LoadingPopup"
import { apiPost } from "@/lib/api"
import { getUser } from "@/lib/auth"
import { createClient } from "@/lib/supabase/client"

const FREE_LIMIT = 20
const HISTORY_KEY = "dramesia_watch_history"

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
  const [showRewardedAd, setShowRewardedAd] = useState(false)
  const [liked, setLiked] = useState(false)
  const [likeLoading, setLikeLoading] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [commentCount, setCommentCount] = useState(0)
  const [shareToast, setShareToast] = useState("")
  const [userVip, setUserVip] = useState(false)
  const shareToastTimer = useRef(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/episode?dramaId=${encodeURIComponent(params.id)}`)
        const data = await res.json()
        if (data.success) {
          setDrama(data.drama)
          setEpisodes(data.data || [])
          setLikeCount(data.drama?.likes || 0)
          setCommentCount(data.drama?.comments || 0)
          setUserVip(!!data.userVip)

          const list = data.data || []
          if (list.length > 0) {
            let lastEpNumber = null
            const user = await getUser()

            if (user) {
              const supabase = createClient()
              const { data: hist } = await supabase
                .from("watch_history")
                .select("episode_number")
                .eq("user_id", user.id)
                .eq("drama_id", data.drama.id)
                .maybeSingle()
              if (hist?.episode_number) lastEpNumber = hist.episode_number
            } else {
              try {
                const raw = localStorage.getItem(HISTORY_KEY)
                const arr = raw ? JSON.parse(raw) : []
                if (Array.isArray(arr)) {
                  const found = arr.find((h) => h.dramaId === data.drama.id)
                  if (found?.episodeNumber) lastEpNumber = found.episodeNumber
                }
              } catch {
                // diam saja
              }
            }

            const target = lastEpNumber
              ? list.find((e) => e.number === lastEpNumber)
              : null

            setCurrentEpisode(target || list[0])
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

  useEffect(() => {
    const checkLike = async () => {
      if (!drama) return
      const user = await getUser()
      if (!user) return
      const supabase = createClient()
      const { data } = await supabase
        .from("favorites")
        .select("id")
        .eq("user_id", user.id)
        .eq("drama_id", drama.id)
        .maybeSingle()
      setLiked(!!data)
    }
    checkLike()
  }, [drama])

  useEffect(() => {
    return () => {
      if (shareToastTimer.current) clearTimeout(shareToastTimer.current)
    }
  }, [])

  // ===== Watch History otomatis =====
  useEffect(() => {
    const recordHistory = async () => {
      if (!drama?.id || !currentEpisode?.number) return

      try {
        const user = await getUser()
        const watchedAt = new Date().toISOString()

        if (user) {
          const supabase = createClient()
          const { error } = await supabase.from("watch_history").upsert(
            {
              user_id: user.id,
              drama_id: drama.id,
              episode_number: currentEpisode.number,
              watched_at: watchedAt,
            },
            { onConflict: "user_id,drama_id" }
          )
          if (error) {
            console.error("watch_history upsert error:", error)
            setMessage(`Gagal mencatat riwayat: ${error.message}`)
          }
        } else {
          const raw = localStorage.getItem(HISTORY_KEY)
          let list = []
          try {
            list = raw ? JSON.parse(raw) : []
          } catch {
            list = []
          }
          if (!Array.isArray(list)) list = []

          const entry = {
            dramaId: drama.id,
            title: drama.title || "Drama",
            poster: drama.poster || drama.poster_url || "",
            provider: drama.provider || "",
            episodeNumber: currentEpisode.number,
            watchedAt,
          }

          const idx = list.findIndex((h) => h.dramaId === drama.id)
          if (idx >= 0) {
            list[idx] = entry
          } else {
            list.unshift(entry)
          }

          localStorage.setItem(HISTORY_KEY, JSON.stringify(list))
        }
      } catch (err) {
        console.error("recordHistory error:", err)
        setMessage(`Riwayat gagal: ${err.message || "unknown"}`)
      }
    }

    recordHistory()
  }, [drama?.id, currentEpisode?.number])

  const isUnlocked = (ep) =>
    userVip || ep.isFree || ep.unlocked || unlockedIds.includes(ep.id)

  const showToast = (text) => {
    setShareToast(text)
    if (shareToastTimer.current) clearTimeout(shareToastTimer.current)
    shareToastTimer.current = setTimeout(() => setShareToast(""), 2000)
  }

  const handleShare = async () => {
    if (!drama) return

    const url = `https://dramesia.vercel.app/watch/${drama.id}`
    const shareTitle = drama.title
    const shareText = `${drama.title} — tonton di Dramesia`

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url })
        return
      } catch (err) {
        if (err?.name === "AbortError") return
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      showToast("Link disalin")
    } catch {
      // diam saja
    }
  }

  const handleLike = async () => {
    if (!drama) return
    setLikeLoading(true)
    try {
      const user = await getUser()
      if (!user) {
        router.push("/profil")
        return
      }

      const supabase = createClient()

      if (liked) {
        await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("drama_id", drama.id)
        setLiked(false)
        setLikeCount((c) => Math.max(0, c - 1))
      } else {
        await supabase
          .from("favorites")
          .insert({ user_id: user.id, drama_id: drama.id })
        setLiked(true)
        setLikeCount((c) => c + 1)
      }
    } finally {
      setLikeLoading(false)
    }
  }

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
    const targetNumber = pendingLockedEpisode.number
    try {
      const res = await apiPost("/api/episode/unlock", {
        episodeId: pendingLockedEpisode.id,
      })
      if (res.success) {
        setUnlockedIds((prev) => [...prev, pendingLockedEpisode.id])
        setCurrentEpisode(pendingLockedEpisode)
        setPendingLockedEpisode(null)
        showToast(`Episode ${targetNumber} berhasil dibuka`)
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

  const handleRewardedComplete = async () => {
    if (!pendingLockedEpisode) return
    setShowRewardedAd(false)
    setLoadingUnlock(true)
    setMessage("")
    const targetNumber = pendingLockedEpisode.number
    try {
      const res = await apiPost("/api/episode/unlock", {
        episodeId: pendingLockedEpisode.id,
        reward: true,
      })
      if (res.success) {
        setUnlockedIds((prev) => [...prev, pendingLockedEpisode.id])
        setCurrentEpisode(pendingLockedEpisode)
        setPendingLockedEpisode(null)
        showToast(`Episode ${targetNumber} berhasil dibuka gratis`)
      } else {
        setMessage(res.message || "Gagal membuka episode.")
      }
    } catch {
      setMessage("Gagal membuka episode lewat iklan.")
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

  const handleNextEpisode = () => {
    if (!currentEpisode) return
    const nextNumber = currentEpisode.number + 1
    const nextEp = episodes.find((e) => e.number === nextNumber)

    if (!nextEp) {
      showToast("Ini episode terakhir")
      return
    }

    if (isUnlocked(nextEp)) {
      setCurrentEpisode(nextEp)
      setShowEpisodes(false)
      return
    }

    setPendingLockedEpisode(nextEp)
    setShowEpisodes(false)
  }

  const handleCommentAdded = () => {
    setCommentCount((c) => c + 1)
  }

  if (loading) {
    return <LoadingPopup isOpen message="Memuat drama..." />
  }

  if (!drama) {
    return (
      <div className="px-4 pt-10 text-xs text-muted max-w-md mx-auto">
        {message || "Drama tidak ditemukan."}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-40 bg-background overflow-hidden">
      <div className="relative w-full h-full max-w-md mx-auto">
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
          episodeLabel={`Ep ${currentEpisode?.number || 1} / ${episodes.length}`}
          onOpenEpisodes={() => setShowEpisodes(true)}
          onLike={handleLike}
          liked={liked}
          likeLoading={likeLoading}
          likeCount={likeCount}
          commentCount={commentCount}
          onComment={() => setShowComments(true)}
          onShare={handleShare}
          onEnded={handleNextEpisode}
        />
      </div>

      {message && (
        <p className="px-4 py-2 text-xs text-red-400 max-w-md mx-auto">
          {message}
        </p>
      )}

      <Toast message={shareToast} type="success" />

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
        baseCount={commentCount}
        onCommentAdded={handleCommentAdded}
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
        onWatchAd={() => setShowRewardedAd(true)}
        onPlayLast={handlePlayLastUnlocked}
        loading={loadingUnlock}
      />

      <RewardedAdModal
        isOpen={showRewardedAd}
        onClose={() => setShowRewardedAd(false)}
        onReward={handleRewardedComplete}
      />
    </div>
  )
}
