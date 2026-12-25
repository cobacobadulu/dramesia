"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import DramaCard from "@/components/drama/DramaCard"

const genres = ["Semua", "CEO", "Romansa", "Fantasi", "Keluarga", "Aksi"]

const dummyDramas = [
  { id: "pewaris-raja-naga", title: "Pewaris Tersembunyi Raja Naga", poster: "https://picsum.photos/seed/drama1/300/400", provider: "DramaBox", genre: "Fantasi" },
  { id: "ksatria", title: "Kisah Asmara Sang Ksatria", poster: "https://picsum.photos/seed/drama2/300/400", provider: "ReelShort", genre: "Romansa" },
  { id: "konglomerat", title: "Modal Suara, Taklukkan Konglomerat", poster: "https://picsum.photos/seed/drama3/300/400", provider: "DramaBox", genre: "CEO" },
  { id: "game-cinta-pewaris", title: "Game Cinta Para Pewaris", poster: "https://picsum.photos/seed/drama4/300/400", provider: "ReelShort", genre: "CEO" },
]

export default function TemukanPage() {
  const [query, setQuery] = useState("")
  const [activeGenre, setActiveGenre] = useState("Semua")

  const filtered = dummyDramas.filter((d) => {
    const matchQuery = d.title.toLowerCase().includes(query.toLowerCase())
    const matchGenre = activeGenre === "Semua" || d.genre === activeGenre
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

      <div className="grid grid-cols-2 gap-3">
        {filtered.map((drama) => (
          <DramaCard key={drama.id} drama={drama} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-xs text-muted py-10">
          Drama tidak ditemukan.
        </p>
      )}
    </div>
  )
}
