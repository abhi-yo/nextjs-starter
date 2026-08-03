import { RiLock2Line } from "@remixicon/react"

import { getProfile } from "@/actions/user/getProfile"
import SignInButton from "@/components/client/auth/SignInButton"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default async function DemoPage() {
  let profile = null
  try {
    profile = await getProfile()
  } catch {
    // The example stays renderable when auth or its database is not configured.
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-medium text-muted-foreground">
          Example surface
        </p>
        <h1 className="text-3xl font-medium tracking-tight">
          Authentication demo
        </h1>
        <p className="text-sm text-muted-foreground">
          A server-rendered route with a client-side sign-in control.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex size-8 items-center justify-center rounded-md border bg-muted/50">
            <RiLock2Line className="size-4 text-muted-foreground" />
          </div>
          <CardTitle>
            {profile ? "Session active" : "No active session"}
          </CardTitle>
          <CardDescription>
            {profile
              ? "The current user was loaded through the server helper."
              : "Configure Google OAuth, then sign in to test the server session flow."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {profile ? (
            <div className="space-y-1 text-sm">
              <p className="font-medium">{profile.name || "Unnamed user"}</p>
              <p className="text-muted-foreground">{profile.email}</p>
            </div>
          ) : (
            <SignInButton />
          )}
        </CardContent>
      </Card>
    </main>
  )
}
