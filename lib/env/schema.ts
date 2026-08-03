import { z } from "zod"

export const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url().optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  NEXTAUTH_URL: z.string().url().optional(),
  STORAGE_URL: z.string().optional(),
  STORAGE_KEY: z.string().optional(),
  POSTHOG_API_KEY: z.string().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

export function getServerEnv(
  env: Record<string, string | undefined> = process.env
): ServerEnv {
  const result = serverEnvSchema.safeParse(env)
  if (!result.success) {
    console.error("Invalid environment:", result.error.format())
    throw new Error("Invalid environment variables")
  }
  return result.data
}
