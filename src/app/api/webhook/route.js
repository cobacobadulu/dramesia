import { NextResponse } from "next/server"
import crypto from "crypto"

export async function POST(request) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get("x-signature") || ""
    const secret = process.env.PAYKITA_WEBHOOK_SECRET || ""

    // Verifikasi HMAC jika secret tersedia
    if (secret) {
      const expected = crypto
        .createHmac("sha256", secret)
        .update(rawBody)
        .digest("hex")

      if (expected !== signature) {
        return NextResponse.json(
          { success: false, message: "Signature tidak valid." },
          { status: 401 }
        )
      }
    }

    const body = JSON.parse(rawBody)
    const { reference, status, amount } = body

    if (status !== "paid") {
      return NextResponse.json({ success: true, message: "Diabaikan, belum lunas." })
    }

    // TODO: hubungkan ke Supabase service role untuk update koin/VIP user
    // berdasarkan reference transaksi yang tersimpan sebelumnya.

    return NextResponse.json({
      success: true,
      message: "Pembayaran diterima.",
      reference,
      amount,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Payload tidak valid." },
      { status: 400 }
    )
  }
}
