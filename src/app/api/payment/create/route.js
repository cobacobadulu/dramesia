import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"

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
    const { type, packageId, amount, coins } = body

    if (!type || !amount) {
      return NextResponse.json(
        { success: false, message: "Data pembayaran tidak lengkap." },
        { status: 400 }
      )
    }

    const accountId = process.env.BUATQRIS_ACCOUNT_ID
    const secretToken = process.env.BUATQRIS_SECRET_TOKEN

    if (!accountId || !secretToken) {
      return NextResponse.json(
        { success: false, message: "Payment gateway belum dikonfigurasi." },
        { status: 500 }
      )
    }

    const description =
      type === "vip"
        ? `Upgrade VIP ${packageId || ""}`.trim()
        : `Beli ${coins || ""} Koin`.trim()

    const params = new URLSearchParams({
      action: "api_create_qris",
      account_id: accountId,
      secret_token: secretToken,
      amount: String(amount),
      description: description || "Pembayaran Dramesia",
      qris_method: "qris_two",
      fee_by: "user",
      test: "1",
    })

    const res = await fetch("https://api.buatqris.site", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    })

    const orderData = await res.json()

    if (!res.ok || !orderData?.success || !orderData?.data) {
      return NextResponse.json(
        {
          success: false,
          message: orderData?.message || "Gagal membuat order QRIS.",
        },
        { status: 500 }
      )
    }

    const qr = orderData.data

    // Simpan transaksi pending (pakai admin agar tidak terkena RLS)
    const admin = createAdminClient()
    const { error: insertError } = await admin
      .from("coin_transactions")
      .insert({
        user_id: userData.user.id,
        amount: type === "vip" ? 0 : Number(coins || 0),
        type: type === "vip" ? "vip" : "topup",
        package: packageId || null,
        reference: String(qr.transaction_id),
        status: "pending",
      })

    if (insertError) {
      return NextResponse.json(
        {
          success: false,
          message: `Gagal menyimpan transaksi: ${insertError.message}`,
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      order: {
        transactionId: qr.transaction_id,
        qrUrl: qr.qr_url,
        qrisImage: qr.qris_image,
        paymentUrl: qr.payment_url,
        amount: qr.amount,
        totalAmount: qr.total_amount,
        status: qr.status,
      },
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan server." },
      { status: 500 }
    )
  }
}
