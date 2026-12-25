import { NextResponse } from "next/server"

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const dramaId = searchParams.get("dramaId")

  return NextResponse.json({
    success: true,
    message: "API episode Dramesia siap.",
    dramaId: dramaId || null,
    data: [],
  })
}
