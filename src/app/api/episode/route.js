import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const dramaId = searchParams.get("dramaId")

    if (!dramaId) {
      return NextResponse.json(
        { success: false, message: "dramaId wajib dikirim." },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: drama, error: dramaError } = await supabase
      .from("dramas")
      .select("id, title, description, poster_url, provider, total_episodes, base_likes, base_comments")
      .eq("id", dramaId)
      .single()

    if (dramaError || !drama) {
      return NextResponse.json(
        { success: false, message: "Drama tidak ditemukan." },
        { status: 404 }
      )
    }

    const { data: episodes, error: episodeError } = await supabase
      .from("episodes")
      .select("id, episode_number, video_url, is_free")
      .eq("drama_id", dramaId)
      .order("episode_number", { ascending: true })

    if (episodeError) {
      return NextResponse.json(
        { success: false, message: "Gagal mengambil episode." },
        { status: 500 }
      )
    }

    // ===== Agregat publik pakai admin client (bypass RLS) =====
    const admin = createAdminClient()

    const { count: favCount } = await admin
      .from("favorites")
      .select("id", { count: "exact", head: true })
      .eq("drama_id", dramaId)

    const { count: commentCount } = await admin
      .from("comments")
      .select("id", { count: "exact", head: true })
      .eq("drama_id", dramaId)

    // ===== Status unlocked + status VIP untuk user login =====
    let unlockedEpisodeIds = []
    let userVip = false
    const { data: userData } = await supabase.auth.getUser()

    if (userData?.user) {
      const { data: unlocked } = await supabase
        .from("unlocked_episodes")
        .select("episode_id")
        .eq("user_id", userData.user.id)

      if (unlocked) {
        unlockedEpisodeIds = unlocked.map((u) => u.episode_id)
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("is_vip, vip_expires_at")
        .eq("id", userData.user.id)
        .single()

      if (profile?.is_vip) {
        userVip =
          !profile.vip_expires_at ||
          new Date(profile.vip_expires_at) > new Date()
      }
    }

    return NextResponse.json({
      success: true,
      userVip,
      drama: {
        id: drama.id,
        title: drama.title,
        description: drama.description,
        poster: drama.poster_url,
        provider: drama.provider,
        totalEpisodes: drama.total_episodes,
        likes: (drama.base_likes || 0) + (favCount || 0),
        comments: (drama.base_comments || 0) + (commentCount || 0),
      },
      data: (episodes || []).map((ep) => ({
        id: ep.id,
        number: ep.episode_number,
        videoUrl: ep.video_url,
        isFree: ep.is_free,
        unlocked: unlockedEpisodeIds.includes(ep.id),
      })),
    })
  } catch {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
