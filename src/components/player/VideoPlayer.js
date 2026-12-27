"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, MessageCircle, Share2, Volume2, VolumeX, Play } from "lucide-react"

export default function VideoPlayer({
  src,
  title,
  provider,
  description,
  onLike,
  onComment,
  onShare,
  onEnded,
  episodeLabel,
  onOpenEpisodes,
  liked = false,
  likeLoading = false,
  likeCount = 0,
  commentCount = 0,
}) {
  const videoRef = useRef(null)
  const hideTimer = useRef(null)
  const [muted, setMuted] = useState(false)
  const [uiVisible, setUiVisible] = useState(true)
  const [paused, setPaused] = useState(false)

  const scheduleHide = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => {
      setUiVisible(false)
    }, 3000)
  }

  useEffect(() => {
    scheduleHide()
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current)
    }
  }, [])

  const handleTapVideo = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play()
      setPaused(false)
      setUiVisible(true)
      scheduleHide()
    } else {
      video.pause()
      setPaused(true)
      setUiVisible(true)
      if (hideTimer.current) clearTimeout(hideTimer.current)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !muted
    setMuted(!muted)
  }

  return (
    <div
      onClick={handleTapVideo}
      className="relative w-full h-full bg-black overflow-hidden"
    >
      {src ? (
        <video
          ref={videoRef}
          src={src}
          className="w-full h-full object-cover"
          autoPlay
          playsInline
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onEnded={() => onEnded?.()}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-muted text-sm">
          Video belum tersedia
        </div>
      )}

      {paused && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center">
            <Play size={26} className="text-white ml-0.5" />
          </div>
        </div>
      )}

      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          uiVisible || paused ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-x-0 bottom-0 p-4 pb-16 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
          {provider && (
            <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-gold/20 text-gold mb-2">
              {provider}
            </span>
          )}
          <h2 className="text-base font-bold leading-snug">{title}</h2>
          {description && (
            <p className="text-xs text-muted mt-1 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        {episodeLabel && (
          <div
            className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl glass px-3 py-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[10px] text-muted">Episode</p>
              <p className="text-xs font-bold">{episodeLabel}</p>
            </div>
            <button
              onClick={onOpenEpisodes}
              className="px-3 py-1.5 rounded-xl text-[10px] font-bold text-white accent-gradient"
            >
              Daftar Episode
            </button>
          </div>
        )}

        <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4">
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (!likeLoading) onLike?.()
            }}
            className="flex flex-col items-center gap-1"
          >
            <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
              <Heart
                size={18}
                className={liked ? "text-red-500 fill-red-500" : "text-white"}
              />
            </span>
            <span className="text-[10px]">
              {likeCount > 0 ? likeCount : "Suka"}
            </span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onComment?.()
            }}
            className="flex flex-col items-center gap-1"
          >
            <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
              <MessageCircle size={18} />
            </span>
            <span className="text-[10px]">
              {commentCount > 0 ? commentCount : "Komentar"}
            </span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onShare?.()
            }}
            className="flex flex-col items-center gap-1"
          >
            <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
              <Share2 size={18} />
            </span>
            <span className="text-[10px]">Bagikan</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              toggleMute()
            }}
            className="flex flex-col items-center gap-1"
          >
            <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </span>
            <span className="text-[10px]">Suara</span>
          </button>
        </div>
      </div>
    </div>
  )
}
