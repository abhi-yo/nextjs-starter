import Link from "next/link"
import { RiCheckLine, RiCloseLine } from "@remixicon/react"

import StarterArchitecture from "@/components/client/status/StarterArchitecture"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getStarterStatus } from "@/lib/starter-status"

const detailMeta = {
  database: { file: "db/index.ts", route: "pnpm db:migrate" },
  auth: { file: "lib/auth/next.ts", route: "/api/auth/*" },
  storage: { file: "lib/storage/index.ts", route: "upload(path, data)" },
  analytics: { file: "lib/analytics/index.ts", route: "PostHog events" },
} as const

export default function StatusPage() {
  const checks = getStarterStatus()

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-10 max-w-xl space-y-3">
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          Starter status
        </p>
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          See the whole foundation.
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          The starter is intentionally modular. Select a service to understand
          what it does, where it lives, and whether it is ready to use.
        </p>
      </div>
      <StarterArchitecture checks={checks} />
      <section className="mt-10 border-y" aria-labelledby="details-heading">
        <div className="flex items-center justify-between border-b py-3.5">
          <h2
            id="details-heading"
            className="text-xs font-medium text-muted-foreground"
          >
            Full service details
          </h2>
          <span className="text-xs text-muted-foreground">
            Copy the pattern into your app
          </span>
        </div>
        <div className="divide-y">
          {checks.map((check) => {
            const meta = detailMeta[check.key as keyof typeof detailMeta]
            return (
              <div
                key={check.key}
                className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={
                      check.configured
                        ? "mt-1 text-emerald-600"
                        : "mt-1 text-muted-foreground"
                    }
                  >
                    {check.configured ? (
                      <RiCheckLine className="size-4" />
                    ) : (
                      <RiCloseLine className="size-4" />
                    )}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{check.label}</p>
                    <p className="mt-1 max-w-xl text-xs leading-5 text-muted-foreground">
                      {check.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 pl-7 text-[11px] text-muted-foreground sm:pl-0 sm:text-right">
                  <code>{meta?.file}</code>
                  <code>{meta?.route}</code>
                </div>
              </div>
            )
          })}
        </div>
      </section>
      <div className="mt-6 flex items-center gap-4 text-xs">
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
          Back home
        </Link>
        <Link
          href="/api/health"
          className="text-muted-foreground hover:text-foreground"
        >
          View health JSON ↗
        </Link>
      </div>
    </main>
  )
}
