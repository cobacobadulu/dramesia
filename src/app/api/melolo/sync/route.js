import { NextResponse } from "next/server"

const APISHORT_BASE = "https://apishort.com"

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const action = searchParams.get("action") || "home"
    const lang = searchParams.get("lang") || "id"
    const id = searchParams.get("id") || ""
    const q = searchParams.get("q") || ""
    const page = searchParams.get("page") || "1"

    const apiKey = process.env.APISHORT_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: "APISHORT_API_KEY belum diset." },
        { status: 500 }
      )
    }

    let path = ""
    if (action === "home") {
      path = `/v1/melolo/api/home?lang=${lang}&page=${page}`
    } else if (action === "search") {
      path = `/v1/melolo/api/search?q=${encodeURIComponent(q)}&lang=${lang}`
    } else if (action === "detail") {
      path = `/v1/melolo/api/detail/${encodeURIComponent(id)}?lang=${lang}`
    } else if (action === "video") {
      path = `/v1/melolo/api/video?id=${encodeURIComponent(id)}&lang=${lang}`
    } else {
      return NextResponse.json(
        { success: false, message: "Action tidak dikenal." },
        { status: 400 }
      )
    }

    const res = await fetch(`${APISHORT_BASE}${path}`, {
      headers: {
        "X-API-Key": apiKey,
        "Accept": "application/json",
      },
      cache: "no-store",
    })

    const text = await res.text()
    let json = null
    try {
      json = JSON.parse(text)
    } catch {
      // bukan JSON
    }

    if (!res.ok) {
      return NextResponse.json({
        success: false,
        status: res.status,
        message: `APIShort membalas status ${res.status}`,
        preview: text.slice(0, 300),
      })
    }

    return NextResponse.json({
      success: true,
      action,
      lang,
      raw: json ?? text.slice(0, 500),
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Gagal fetch ke APIShort.",
      error: error.message,
    })
  }
}
