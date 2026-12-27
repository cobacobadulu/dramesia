"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"
import DramaCard from "@/components/drama/DramaCard"
import SkeletonShimmer from "@/components/ui/SkeletonShimmer"
import { createClient } from "@/lib/supabase/client"
import { getUser } from "@/lib/auth"

export default function FavoritPage() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFavorites = async () => {
      const user = await getUser()
      if (!user) {
        setLoading(false)
        return
      }

      const supabase = createClient()
      const { data } = await supabase
        .from("favorites")
        .select("drama_id, dramas(id, title, poster_url, provider)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (data) {
        setFavorites(
          data
            .filter((f) => f.dramas)
            .map((f) => ({
              id: f.dramas.id,
              title: f.dramas.title,
              poster: f.dramas.poster_url,
              provider: f.dramas.provider,
            }))
        )
      }
      setLoading(false)
    }

    loadFavorites()
  }, [])

  return (
    <div className="px-4 pt-6 max-w-md mx-auto">
      <h1 className="text-xl font-extrabold mb-4">Favorit</h1>

      {loading ? (
        <SkeletonShimmer variant="card" count={4} />
      ) : favorites.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-8 text-center">
          <Heart size={28} className="text-muted mx-auto mb-2" />
          <p className="text-sm font-medium">Belum ada drama favorit</p>
          <p className="text-xs text-muted mt-1">
            Tandai drama yang kamu suka untuk muncul di sini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {favorites.map((drama) => (
            <DramaCard key={drama.id} drama={drama} />
          ))}
        </div>
      )}
    </div>
  )
}
