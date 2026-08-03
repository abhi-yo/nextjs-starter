import Link from "next/link"
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiCheckboxCircleLine,
  RiCodeBoxLine,
  RiDatabase2Line,
  RiFlashlightLine,
  RiLock2Line,
  RiMailLine,
  RiServerLine,
  RiStackLine,
} from "@remixicon/react"

import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getStarterStatus } from "@/lib/starter-status"
import { cn } from "@/lib/utils"

const capabilities = [
  {
    icon: RiCodeBoxLine,
    title: "Typed by default",
    description: "Strict TypeScript and clean server/client boundaries.",
  },
  {
    icon: RiDatabase2Line,
    title: "Data layer ready",
    description: "Drizzle schemas, migrations, and Postgres helpers.",
  },
  {
    icon: RiLock2Line,
    title: "Auth included",
    description: "Google OAuth, sessions, and protected server helpers.",
  },
]

const routes = [
  ["/api/health", "Deployment health and environment checks", "GET"],
  ["/api/me", "Current authenticated user", "GET"],
  ["/api/contact", "Validated contact form handler", "POST"],
  ["/api/auth/*", "NextAuth OAuth and session endpoints", "AUTH"],
]

export default function Page() {
  const checks = getStarterStatus()
  const ready = checks.filter((check) => check.configured).length

  return (
    <main className="flex-1">
      <section className="relative isolate overflow-hidden px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_at_top,oklch(0.96_0.04_264/.7),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top,oklch(0.28_0.08_264/.45),transparent_68%)]" />
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Next.js starter
            </p>
            <h1 className="max-w-2xl text-5xl leading-[0.94] font-medium tracking-[-0.035em] sm:text-7xl">
              Start with the parts that usually slow you down.
            </h1>
            <p className="mt-7 max-w-xl text-[0.9375rem] leading-6 text-muted-foreground">
              A practical foundation with shadcn/ui, authentication, data
              access, typed API examples, and a clean app shell already wired
              together.
            </p>
            <div className="mt-9 flex flex-wrap gap-2">
              <Link href="/demo" className={cn(buttonVariants({ size: "lg" }))}>
                Try the starter <RiArrowRightLine />
              </Link>
              <Link
                href="/status"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" })
                )}
              >
                Check setup
              </Link>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-xs text-muted-foreground sm:mt-20">
              <span className="inline-flex items-center gap-2">
                <RiCheckboxCircleLine className="size-4 text-primary" /> App
                Router ready
              </span>
              <span className="inline-flex items-center gap-2">
                <RiCheckboxCircleLine className="size-4 text-primary" /> Strict
                TypeScript
              </span>
              <span className="inline-flex items-center gap-2">
                <RiCheckboxCircleLine className="size-4 text-primary" />{" "}
                shadcn/ui included
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-gradient-to-b from-muted/30 via-muted/15 to-background py-16 sm:py-20"
        aria-labelledby="capabilities-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2
              id="capabilities-heading"
              className="text-xs font-medium text-muted-foreground"
            >
              What ships with it
            </h2>
            <span className="text-xs text-muted-foreground">
              Built to be replaced with your product
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-2xl bg-background/65 p-5 shadow-[0_1px_2px_oklch(0_0_0/.04)] ring-1 ring-foreground/[.06] transition-[background-color,transform,box-shadow] hover:-translate-y-0.5 hover:bg-background hover:shadow-md"
              >
                <div className="mb-10 flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-4" />
                </div>
                <p className="text-sm font-medium">{title}</p>
                <p className="mt-2 max-w-xs text-xs leading-5 text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
        aria-labelledby="setup-heading"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="max-w-sm">
            <p className="mb-4 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
              First run
            </p>
            <h2
              id="setup-heading"
              className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl"
            >
              Connect what you need, when you need it.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              The app runs before services are configured. Use the status page
              to see what is ready and what each integration unlocks.
            </p>
            <Link
              href="/status"
              className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary"
            >
              Open setup status <RiArrowRightUpLine className="size-3.5" />
            </Link>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-muted/55 via-muted/25 to-background p-2 shadow-[0_20px_60px_oklch(0_0_0/.06)] ring-1 ring-foreground/[.07]">
            {checks.map((check) => (
              <Link
                key={check.key}
                href="/status"
                className="flex items-center justify-between gap-4 rounded-2xl px-3 py-4 transition-[background-color,transform] hover:-translate-y-px hover:bg-background/75 sm:px-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-md",
                      check.configured
                        ? "bg-emerald-500/10 text-emerald-600"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {check.configured ? (
                      <RiCheckboxCircleLine className="size-4" />
                    ) : (
                      <RiServerLine className="size-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{check.label}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {check.description}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {check.configured ? "Ready" : "Set up"}{" "}
                  <RiArrowRightLine className="ml-1 inline-block size-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-gradient-to-b from-background via-muted/20 to-muted/35"
        aria-labelledby="routes-heading"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                Ready to extend
              </p>
              <h2
                id="routes-heading"
                className="text-3xl font-medium tracking-tight sm:text-4xl"
              >
                Useful routes, from day one.
              </h2>
            </div>
            <RiFlashlightLine className="hidden size-5 text-muted-foreground sm:block" />
          </div>
          <Card className="border-0 bg-background/75 shadow-[0_20px_70px_oklch(0_0_0/.07)] ring-1 ring-foreground/[.07] backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RiStackLine className="size-4 text-muted-foreground" /> API
                surface
              </CardTitle>
              <CardDescription>
                Small, working examples you can adapt to your own domain.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-2">
              {routes.map(([path, description, method]) => (
                <div
                  key={path}
                  className="grid gap-2 rounded-xl px-3 py-3.5 transition-[background-color,transform] hover:-translate-y-px hover:bg-muted/45 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-4"
                >
                  <code className="text-xs font-medium text-foreground">
                    {path}
                  </code>
                  <span className="text-xs text-muted-foreground">
                    {description}
                  </span>
                  <span className="text-[0.625rem] font-medium tracking-wider text-muted-foreground uppercase">
                    {method}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20 pb-10 sm:px-8 sm:pt-24 sm:pb-12">
        <div className="relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-muted/65 via-muted/35 to-background px-5 py-8 shadow-[0_18px_60px_oklch(0_0_0/.06)] ring-1 ring-foreground/[.07] sm:flex-row sm:items-center sm:px-8">
          <div className="pointer-events-none absolute -right-20 -bottom-28 -z-10 size-72 rounded-full bg-primary/10 blur-3xl" />
          <div>
            <h2 className="text-2xl font-medium tracking-tight">
              Make it yours.
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Replace the examples, keep the foundation.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              <RiMailLine /> Contact
            </Link>
            <Link
              href="/status"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Check services <RiArrowRightLine />
            </Link>
            <Link href="/demo" className={cn(buttonVariants())}>
              Open demo <RiArrowRightLine />
            </Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {ready}/{checks.length} optional services configured in this
          environment.
        </p>
      </section>
    </main>
  )
}
