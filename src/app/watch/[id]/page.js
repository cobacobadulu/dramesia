"use client"

import { useState } from "react"
import VideoPlayer from "@/components/player/VideoPlayer"
import EpisodeGrid from "@/components/player/EpisodeGrid"
import CommentSection from "@/components/player/CommentSection"

const dummyEpisodes = Array.from({ length: 46 }, (_, i) => ({
  number: i + 1,
  locked: i >= 14,
}))

export default function WatchPage({ params }) {
  const [currentEpisode, setCurrentEpisode] = useState(1)
  const [showEpisodes, setShowEpisodes] = useState(false)

  const handleSelectEpisode = (ep) => {
    if (ep.locked) return
    setCurrentEpisode(ep.number)
    setShowEpisodes(false)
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
            Ep {currentEpisode} / {dummyEpisodes.length}
          </p>
        </div>
        <button
          onClick={() => setShowEpisodes(!showEpisodes)}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white accent-gradient"
        >
          Daftar Episode
        </button>
      </div>

      {showEpisodes && (
        <EpisodeGrid
          episodes={dummyEpisodes}
          currentEpisode={currentEpisode}
          onSelect={handleSelectEpisode}
        />
      )}

      <CommentSection comments={[]} />
    </div>
  )
}
