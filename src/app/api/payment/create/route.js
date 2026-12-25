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
    const { type, packageId, amount, reference } = body

    if (!type || !amount || !reference) {
      return NextResponse.json(
        { success: false, message: "Data pembayaran tidak lengkap." },
        { status: 400 }
      )
    }

    const paykitakey = process.env.PAYKITA_API_KEY
    if (!paykitakey) {
      return NextResponse.json(
        { success: false, message: "Payment gateway belum dikonfigurasi." },
        { status: 500 }
      )
    }

    const res = await fetch("https://pay.digikita.id/api/orders", {
      method: "POST",
      headers: {
        "x-api-key": paykitakey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        base_amount: amount,
        reference,
      }),
    })

    const orderData = await res.json()

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: orderData.message || "Gagal membuat order." },
        { status: 500 }
      )
    }

    // Simpan transaksi pending ke database
    await supabase.from("coin_transactions").insert({
      user_id: userData.user.id,
      amount: type === "vip" ? 0 : amount / 20,
      type: type === "vip" ? "topup" : "topup",
      reference: reference,
      status: "pending",
    })

    return NextResponse.json({
      success: true,
      order: orderData,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
