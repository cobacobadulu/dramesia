import { NextResponse } from "next/server"

export async function POST(request) {
  try {
    const body = await request.json()

    return NextResponse.json({
      success: true,
      message: "Webhook Dramesia diterima.",
      received: body,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Payload tidak valid." },
      { status: 400 }
    )
  }
}
