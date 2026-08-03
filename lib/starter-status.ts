const isConfigured = (value: string | undefined) => {
  if (!value) return false
  return !/^(postgresql|postgres):\/\/user:password@host/i.test(value)
}

export function getStarterStatus() {
  const database = isConfigured(process.env.DATABASE_URL)
  const auth = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  )
  const storage = Boolean(
    process.env.STORAGE_URL ||
    (process.env.STORAGE_KEY &&
      process.env.STORAGE_SECRET &&
      process.env.S3_BUCKET)
  )
  const analytics = Boolean(process.env.POSTHOG_API_KEY)

  return [
    {
      key: "database",
      label: "Database",
      description: "Postgres connection and migrations",
      configured: database,
    },
    {
      key: "auth",
      label: "Authentication",
      description: "Google OAuth and persisted sessions",
      configured: auth && database,
    },
    {
      key: "storage",
      label: "Object storage",
      description: "S3-compatible uploads and signed URLs",
      configured: storage,
    },
    {
      key: "analytics",
      label: "Analytics",
      description: "PostHog server-side events",
      configured: analytics,
    },
  ] as const
}
