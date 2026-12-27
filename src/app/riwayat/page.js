"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Clock } from "lucide-react"
import SkeletonShimmer from "@/components/ui/SkeletonShimmer"
import { createClient } from "@/lib/supabase/client"
import { getUser } from "@/lib/auth"

const HISTORY_KEY = "dramesia_watch_history"

export default function RiwayatPage() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadHistory = async () => {
      const user = await getUser()

      if (!user) {
        try {
          const raw = localStorage.getItem(HISTORY_KEY)
          const list = raw ? JSON.parse(raw) : []
          if (Array.isArray(list)) {
            setHistory(
              list
                .map((item) => ({
                  dramaId: item.dramaId,
                  title: item.title || "Drama",
                  poster: item.poster || "",
                  provider: item.provider || "",
                  episodeNumber: item.episodeNumber,
                  watchedAt: item.watchedAt,
                }))
                .sort((a, b) => new Date(b.watchedAt) - new Date(a.watchedAt))
            )
          }
        } catch {
          // diam saja
        }
        setLoading(false)
        return
      }

      const supabase = createClient()
      const { data } = await supabase
        .from("watch_history")
        .select("drama_id, episode_number, watched_at, dramas(id, title, poster_url, provider)")
        .eq("user_id", user.id)
        .order("watched_at", { ascending: false })

      if (data) {
        setHistory(
          data.map((item) => ({
            dramaId: item.drama_id,
            title: item.dramas?.title || "Drama",
            poster: item.dramas?.poster_url || "",
            provider: item.dramas?.provider || "",
            episodeNumber: item.episode_number,
            watchedAt: item.watched_at,
          }))
        )
      }
      setLoading(false)
    }

    loadHistory()
  }, [])

  return (
    <div className="px-4 pt-6 max-w-md mx-auto">
      <h1 className="text-xl font-extrabold mb-4">Riwayat</h1>

      {loading ? (
        <SkeletonShimmer variant="row" count={3} />
      ) : history.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-8 text-center">
          <Clock size={28} className="text-muted mx-auto mb-2" />
          <p className="text-sm font-medium">Belum ada riwayat tontonan</p>
          <p className="text-xs text-muted mt-1">
            Episode yang kamu tonton akan tercatat di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <Link
              key={`${item.dramaId}-${item.episodeNumber}`}
              href={`/watch/${item.dramaId}`}
              className="flex gap-3 rounded-2xl p-3 bg-surface border border-line"
            >
              <div className="w-16 h-20 rounded-xl overflow-hidden bg-surface-2 shrink-0">
                {item.poster ? (
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[10px] text-muted">
                    No Poster
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold line-clamp-2">{item.title}</p>
                <p className="text-[10px] text-muted mt-0.5">
                  {item.provider} · Ep {item.episodeNumber}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
