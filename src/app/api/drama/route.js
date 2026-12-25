import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("dramas")
      .select("id, title, description, poster_url, provider, genre, total_episodes")
      .order("created_at", { ascending: false })

    if (error) {
      return NextResponse.json(
        { success: false, message: "Gagal mengambil data drama." },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: data.map((d) => ({
        id: d.id,
        title: d.title,
        description: d.description,
        poster: d.poster_url,
        provider: d.provider,
        genre: d.genre,
        totalEpisodes: d.total_episodes,
      })),
    })
  } catch {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
