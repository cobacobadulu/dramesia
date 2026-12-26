import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

const MELOLO_BASE = "https://melolo-api-azure.vercel.app"

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const mode = searchParams.get("mode") || "latest" // latest | trending | search
    const query = searchParams.get("query") || ""
    const limit = searchParams.get("limit") || "10"

    let url = `${MELOLO_BASE}/melolo/${mode}`
    if (mode === "search") {
      url += `?query=${encodeURIComponent(query)}&limit=${limit}`
    }

    const res = await fetch(url)
    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: "Gagal mengambil data dari Melolo." },
        { status: 500 }
      )
    }

    const json = await res.json()
    return NextResponse.json({
      success: true,
      mode,
      count: Array.isArray(json) ? json.length : json?.data?.length || 0,
      raw: json,
    })
  } catch {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
