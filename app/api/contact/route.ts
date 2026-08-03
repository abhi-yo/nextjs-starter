import { NextResponse } from "next/server"

import { contactFormSchema } from "@/lib/form/schema"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const result = contactFormSchema.safeParse(body)
  if (!result.success)
    return NextResponse.json(
      { error: "Invalid form submission" },
      { status: 400 }
    )

  // Replace this with an email provider or persistence call when the product is connected.
  return NextResponse.json({ ok: true }, { status: 200 })
}
