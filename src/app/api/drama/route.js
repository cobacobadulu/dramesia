import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: dramas, error } = await supabase
      .from("dramas")
      .select("id, title, description, poster_url, provider, genre, total_episodes, base_likes")
      .order("created_at", { ascending: false })

    if (error) {
      return NextResponse.json(
        { success: false, message: "Gagal mengambil data drama." },
        { status: 500 }
      )
    }

    const admin = createAdminClient()
    const { data: favorites } = await admin
      .from("favorites")
      .select("drama_id")

    const favoriteCount = {}
    ;(favorites || []).forEach((f) => {
      favoriteCount[f.drama_id] = (favoriteCount[f.drama_id] || 0) + 1
    })

    const mapped = (dramas || []).map((d) => ({
      id: d.id,
      title: d.title,
      description: d.description,
      poster: d.poster_url,
      provider: d.provider,
      genre: d.genre,
      totalEpisodes: d.total_episodes,
      likes: (d.base_likes || 0) + (favoriteCount[d.id] || 0),
    }))

    return NextResponse.json({ success: true, data: mapped })
  } catch {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
