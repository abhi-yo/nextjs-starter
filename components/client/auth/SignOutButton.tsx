"use client"

import { RiLogoutBoxRLine } from "@remixicon/react"

import { signOut } from "@/lib/auth/client"
import { Button } from "@/components/ui/button"

export default function SignOutButton() {
  return (
    <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
      <RiLogoutBoxRLine className="size-3.5" /> Sign out
    </Button>
  )
}
