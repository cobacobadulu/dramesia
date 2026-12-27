"use client"

import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import DramaCard from "@/components/drama/DramaCard"
import SkeletonShimmer from "@/components/ui/SkeletonShimmer"
import { fetchDramas } from "@/lib/api"

const genres = ["Semua", "CEO", "Romansa", "Fantasi", "Keluarga", "Aksi"]

export default function TemukanPage() {
  const [query, setQuery] = useState("")
  const [activeGenre, setActiveGenre] = useState("Semua")
  const [dramas, setDramas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchDramas()
        setDramas(res.data || [])
      } catch {
        setDramas([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = dramas.filter((d) => {
    const matchQuery = d.title.toLowerCase().includes(query.toLowerCase())
    const genreList = Array.isArray(d.genre) ? d.genre : []
    const matchGenre = activeGenre === "Semua" || genreList.includes(activeGenre)
    return matchQuery && matchGenre
  })

  return (
    <div className="px-4 pt-6 max-w-md mx-auto">
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari drama..."
          className="w-full bg-surface border border-line rounded-xl pl-9 pr-4 py-3 text-sm outline-none"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGenre(g)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border shrink-0 ${
              activeGenre === g
                ? "text-white accent-gradient border-transparent"
                : "text-muted border-line bg-surface"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {loading ? (
        <SkeletonShimmer variant="card" count={4} />
      ) : filtered.length === 0 ? (
        <p className="text-center text-xs text-muted py-10">
          Drama tidak ditemukan.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((drama) => (
            <DramaCard key={drama.id} drama={drama} />
          ))}
        </div>
      )}
    </div>
  )
}
