import { NextResponse } from "next/server"

export async function POST(request) {
  try {
    const body = await request.json()
    const { transactionId } = body

    if (!transactionId) {
      return NextResponse.json(
        { success: false, message: "transactionId wajib dikirim." },
        { status: 400 }
      )
    }

    const params = new URLSearchParams({
      action: "test_pay",
      id: String(transactionId),
    })

    const res = await fetch("https://api.buatqris.site", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    })

    const data = await res.json()

    if (!res.ok || !data?.success) {
      return NextResponse.json(
        {
          success: false,
          message: data?.message || "Gagal menandai lunas (sandbox).",
        },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
