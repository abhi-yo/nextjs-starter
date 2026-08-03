import { NextResponse } from "next/server"

import { getCurrentServerUser } from "@/lib/auth/server"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const user = await getCurrentServerUser()
    if (!user) return NextResponse.json({ user: null }, { status: 401 })
    return NextResponse.json({ user })
  } catch {
    return NextResponse.json(
      { error: "Authentication is not configured" },
      { status: 503 }
    )
  }
}
