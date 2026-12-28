import { NextResponse } from "next/server"
import crypto from "crypto"
import { createAdminClient } from "@/lib/supabase/admin"

export async function POST(request) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get("x-buatqris-signature") || ""
    const secret = process.env.BUATQRIS_SIGNING_SECRET || ""

    // Verifikasi HMAC-SHA256 (format: sha256=<hex>)
    if (secret) {
      const expected =
        "sha256=" +
        crypto.createHmac("sha256", secret).update(rawBody).digest("hex")

      const sigBuf = Buffer.from(signature)
      const expBuf = Buffer.from(expected)

      if (
        sigBuf.length !== expBuf.length ||
        !crypto.timingSafeEqual(sigBuf, expBuf)
      ) {
        return NextResponse.json(
          { success: false, message: "Signature tidak valid." },
          { status: 401 }
        )
      }
    }

    const body = JSON.parse(rawBody)
    const event = body.event || ""
    const transactionId = body.transaction_id || ""
    const status = body.status || ""

    if (event !== "payment.success" && status !== "success") {
      return NextResponse.json({
        success: true,
        message: "Diabaikan, bukan pembayaran sukses.",
      })
    }

    if (!transactionId) {
      return NextResponse.json(
        { success: false, message: "transaction_id tidak ada." },
        { status: 400 }
      )
    }

    const supabase = createAdminClient()

    // Cari transaksi pending berdasarkan reference
    const { data: tx } = await supabase
      .from("coin_transactions")
      .select("id, user_id, amount, status")
      .eq("reference", String(transactionId))
      .maybeSingle()

    if (!tx) {
      return NextResponse.json({
        success: true,
        message: "Transaksi tidak ditemukan, diabaikan.",
      })
    }

    // Idempotensi: kalau sudah paid, jangan proses ulang
    if (tx.status === "paid") {
      return NextResponse.json({
        success: true,
        message: "Transaksi sudah diproses sebelumnya.",
      })
    }

    // Tandai transaksi paid
    await supabase
      .from("coin_transactions")
      .update({ status: "paid" })
      .eq("id", tx.id)

    // Tambah koin ke profil (bagian koin ditangani di sini)
    if (tx.amount > 0) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("coin_balance")
        .eq("id", tx.user_id)
        .single()

      if (profile) {
        await supabase
          .from("profiles")
          .update({ coin_balance: (profile.coin_balance || 0) + tx.amount })
          .eq("id", tx.user_id)
      }
    }

    return NextResponse.json({
      success: true,
      message: "Pembayaran diterima & diproses.",
      transactionId,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Payload tidak valid." },
      { status: 400 }
    )
  }
}
