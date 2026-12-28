import { NextResponse } from "next/server"
import crypto from "crypto"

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

    const secret = process.env.BUATQRIS_SIGNING_SECRET || ""

    // Payload simulasi persis seperti BuatQris
    const payload = {
      event: "payment.success",
      transaction_id: String(transactionId),
      status: "success",
      amount: 0,
      is_test: true,
      paid_at: new Date().toISOString(),
    }

    const rawBody = JSON.stringify(payload)

    const headers = {
      "Content-Type": "application/json",
    }

    if (secret) {
      const signature =
        "sha256=" +
        crypto.createHmac("sha256", secret).update(rawBody).digest("hex")
      headers["X-BuatQris-Signature"] = signature
    }

    // Panggil webhook kita sendiri
    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      `https://${request.headers.get("host")}`

    const res = await fetch(`${baseUrl}/api/webhook`, {
      method: "POST",
      headers,
      body: rawBody,
    })

    const text = await res.text()

    return NextResponse.json({
      success: true,
      webhookStatus: res.status,
      webhookResponse: text,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
