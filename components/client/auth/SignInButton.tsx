"use client"

import React from "react"
import { signIn, signOut, useSession } from "@/lib/auth/client"
import { Button } from "@/components/ui/button"

export default function SignInButton({
  enabled = true,
}: {
  enabled?: boolean
}) {
  const { data: session, status } = useSession()

  if (status === "loading") return null

  if (!enabled && !session) {
    return (
      <Button
        variant="outline"
        disabled
        title="Add Google OAuth credentials to enable sign in"
      >
        Sign in
      </Button>
    )
  }

  if (!session) {
    return (
      <Button onClick={() => signIn("google", { callbackUrl: "/" })}>
        Sign in with Google
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm">
        {session.user?.name ?? session.user?.email}
      </span>
      <Button variant="ghost" onClick={() => signOut()}>
        Sign out
      </Button>
    </div>
  )
}
