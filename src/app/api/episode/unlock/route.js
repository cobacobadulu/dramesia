import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request) {
  try {
    const supabase = await createClient()
    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userError || !userData?.user) {
      return NextResponse.json(
        { success: false, message: "Kamu harus login dulu." },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { episodeId } = body

    if (!episodeId) {
      return NextResponse.json(
        { success: false, message: "episodeId wajib dikirim." },
        { status: 400 }
      )
    }

    // Cek apakah sudah pernah dibuka
    const { data: existing } = await supabase
      .from("unlocked_episodes")
      .select("id")
      .eq("user_id", userData.user.id)
      .eq("episode_id", episodeId)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ success: true, message: "Episode sudah terbuka." })
    }

    // Ambil saldo koin user
    const { data: profile } = await supabase
      .from("profiles")
      .select("coin_balance")
      .eq("id", userData.user.id)
      .single()

    if (!profile || profile.coin_balance < 1) {
      return NextResponse.json(
        { success: false, message: "Koin tidak cukup." },
        { status: 400 }
      )
    }

    // Potong 1 koin
    await supabase
      .from("profiles")
      .update({ coin_balance: profile.coin_balance - 1 })
      .eq("id", userData.user.id)

    // Catat transaksi
    await supabase.from("coin_transactions").insert({
      user_id: userData.user.id,
      amount: -1,
      type: "spend",
      status: "paid",
    })

    // Tandai episode terbuka
    await supabase.from("unlocked_episodes").insert({
      user_id: userData.user.id,
      episode_id: episodeId,
    })

    return NextResponse.json({ success: true, message: "Episode berhasil dibuka." })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
