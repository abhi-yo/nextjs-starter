import { NextResponse } from "next/server"

import { getStarterStatus } from "@/lib/starter-status"

export const dynamic = "force-dynamic"

export function GET() {
  const checks = getStarterStatus()
  return NextResponse.json({
    status: "ok",
    service: "next-app",
    timestamp: new Date().toISOString(),
    checks: Object.fromEntries(
      checks.map((check) => [check.key, check.configured])
    ),
  })
}
