import {
  RiCheckLine,
  RiMailLine,
  RiShieldCheckLine,
  RiUser3Line,
} from "@remixicon/react"

import { getProfile } from "@/actions/user/getProfile"
import SignInButton from "@/components/client/auth/SignInButton"
import SignOutButton from "@/components/client/auth/SignOutButton"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default async function ProfilePage() {
  let profile = null
  try {
    profile = await getProfile()
  } catch {
    // The starter stays renderable when auth or its database is not configured.
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <div className="mb-10 max-w-xl">
        <p className="mb-4 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          Account
        </p>
        <h1 className="text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
          Profile
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Your signed-in identity and session details, ready to extend for your
          product.
        </p>
      </div>
      {profile ? (
        <div className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
          <Card className="border-0 bg-muted/25 shadow-none ring-1 ring-foreground/[.08]">
            <CardHeader className="flex-row items-start justify-between gap-4 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                  <RiUser3Line className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">Your account</CardTitle>
                  <CardDescription>
                    Loaded through the server session.
                  </CardDescription>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600">
                <span className="size-1.5 rounded-full bg-emerald-500" /> Active
              </span>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-background/65 p-4 ring-1 ring-foreground/[.07]">
                <p className="text-lg font-medium">
                  {profile.name || "Unnamed user"}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <RiMailLine className="size-3.5" />
                  {profile.email}
                </p>
              </div>
              <div className="mt-5">
                <SignOutButton />
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 bg-muted/25 shadow-none ring-1 ring-foreground/[.08]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <RiShieldCheckLine className="size-4 text-primary" /> Session
              </CardTitle>
              <CardDescription>Current authentication state.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <RiCheckLine className="size-3.5 text-emerald-600" /> Google
                OAuth connected
              </p>
              <p className="flex items-center gap-2">
                <RiCheckLine className="size-3.5 text-emerald-600" /> Server
                session verified
              </p>
              <p className="pt-2 text-[11px]">
                {process.env.DATABASE_URL
                  ? "Persisted with the configured database."
                  : "Using a JWT session until a database is configured."}
              </p>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="border-0 bg-muted/25 shadow-none ring-1 ring-foreground/[.08]">
          <CardHeader>
            <div className="flex size-11 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <RiUser3Line className="size-5" />
            </div>
            <CardTitle className="mt-2">Sign in to view your profile</CardTitle>
            <CardDescription>
              Google OAuth is ready when configured. Your profile will appear
              here after authentication.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignInButton />
          </CardContent>
        </Card>
      )}
    </main>
  )
}
