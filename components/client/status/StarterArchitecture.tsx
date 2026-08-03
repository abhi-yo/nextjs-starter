"use client"

import * as React from "react"
import {
  RiBarChartBoxLine,
  RiCheckLine,
  RiCloseLine,
  RiDatabase2Line,
  RiLock2Line,
  RiServerLine,
  RiUploadCloud2Line,
} from "@remixicon/react"

import { cn } from "@/lib/utils"

type Check = {
  key: string
  label: string
  description: string
  configured: boolean
}

const serviceMeta = {
  database: {
    icon: RiDatabase2Line,
    short: "Drizzle + Postgres",
    file: "db/index.ts",
    route: "pnpm db:migrate",
    detail:
      "Schemas, migrations, and the adapter for users, accounts, and sessions.",
  },
  auth: {
    icon: RiLock2Line,
    short: "OAuth + sessions",
    file: "lib/auth/next.ts",
    route: "/api/auth/*",
    detail:
      "Google OAuth and persisted sessions, ready to protect your routes.",
  },
  storage: {
    icon: RiUploadCloud2Line,
    short: "S3-compatible files",
    file: "lib/storage/index.ts",
    route: "upload(path, data)",
    detail: "Upload, delete, and signed URL helpers for files and media.",
  },
  analytics: {
    icon: RiBarChartBoxLine,
    short: "PostHog events",
    file: "lib/analytics/index.ts",
    route: "track(event, data)",
    detail:
      "A server-side event helper that stays quiet until you add your key.",
  },
} as const

export default function StarterArchitecture({
  checks,
}: {
  checks: readonly Check[]
}) {
  const [selectedKey, setSelectedKey] = React.useState(
    checks[0]?.key ?? "database"
  )
  const selectedCheck =
    checks.find((check) => check.key === selectedKey) ?? checks[0]
  const selected =
    serviceMeta[selectedKey as keyof typeof serviceMeta] ?? serviceMeta.database
  const SelectedIcon = selected.icon

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-muted/55 via-background to-primary/[.04] p-2 shadow-[0_24px_80px_oklch(0_0_0/.08)] ring-1 ring-foreground/[.08]">
      <div className="grid gap-2 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl bg-background/80 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                Starter foundation
              </p>
              <h2 className="mt-4 max-w-sm text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
                Everything has a place.
              </h2>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
              {checks.filter((check) => check.configured).length}/
              {checks.length} ready
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
            Pick a service to see the files, routes, and helpers already wired
            into your app.
          </p>
          <div className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {checks.map((check) => {
              const meta = serviceMeta[check.key as keyof typeof serviceMeta]
              const Icon = meta?.icon ?? RiServerLine
              const active = check.key === selectedKey
              return (
                <button
                  key={check.key}
                  type="button"
                  onClick={() => setSelectedKey(check.key)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl p-3 text-left transition-[background-color,box-shadow,transform] hover:-translate-y-px hover:bg-muted/55",
                    active &&
                      "bg-muted/70 shadow-sm ring-1 ring-foreground/[.07]"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">
                      {check.label}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {meta?.short ?? check.description}
                    </span>
                  </span>
                  {check.configured ? (
                    <RiCheckLine className="size-4 text-emerald-600" />
                  ) : (
                    <RiCloseLine className="size-4 text-muted-foreground" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-2xl bg-foreground/[.035] p-6 sm:p-8 dark:bg-white/[.035]">
          <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                Selected service
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 text-xs",
                  selectedCheck?.configured
                    ? "text-emerald-600"
                    : "text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    selectedCheck?.configured
                      ? "bg-emerald-500"
                      : "bg-muted-foreground/60"
                  )}
                />
                {selectedCheck?.configured ? "Connected" : "Optional setup"}
              </span>
            </div>
            <div className="mt-12 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
              <SelectedIcon className="size-6" />
            </div>
            <h3 className="mt-6 text-3xl font-medium tracking-tight">
              {selectedCheck?.label}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {selected.short}
            </p>
            <p className="mt-8 max-w-md text-sm leading-6 text-muted-foreground">
              {selected.detail}
            </p>
            <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
              <div className="rounded-xl bg-background/65 p-3 ring-1 ring-foreground/[.06]">
                <p className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  Lives in
                </p>
                <code className="mt-2 block truncate text-xs">
                  {selected.file}
                </code>
              </div>
              <div className="rounded-xl bg-background/65 p-3 ring-1 ring-foreground/[.06]">
                <p className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  Try it with
                </p>
                <code className="mt-2 block truncate text-xs">
                  {selected.route}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
