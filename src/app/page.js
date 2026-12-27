"use client"

import { useEffect, useState } from "react"
import AnimatedTitle from "@/components/drama/AnimatedTitle"
import DramaSlider from "@/components/drama/DramaSlider"
import SkeletonShimmer from "@/components/ui/SkeletonShimmer"
import { fetchDramas } from "@/lib/api"

export default function Home() {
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

  return (
    <div className="px-4 pt-6">
      <AnimatedTitle
        text="Tonton Drama Pendek Favoritmu"
        className="text-2xl font-extrabold leading-tight"
      />

      <p className="text-muted mt-2 text-sm">
        Mini series & short drama pilihan, langsung dari HP kamu.
      </p>

      {loading ? (
        <div className="mt-6">
          <SkeletonShimmer variant="card" count={4} />
        </div>
      ) : dramas.length === 0 ? (
        <p className="text-xs text-muted mt-6">Belum ada drama.</p>
      ) : (
        <>
          <DramaSlider title="Untukmu" dramas={dramas} />
          <DramaSlider title="Terbaru" dramas={[...dramas].reverse()} />
        </>
      )}
    </div>
  )
}
