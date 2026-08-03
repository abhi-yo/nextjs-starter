// Drizzle + Neon client initializer placeholder.
// Install dependencies: drizzle-orm, drizzle-kit, pg or @neondatabase/serverless
import { getServerEnv } from "@/lib/env/schema"
import { Pool } from "pg"
import { drizzle } from "drizzle-orm/node-postgres"

export function initDrizzle() {
  const env = getServerEnv()
  const pool = new Pool({ connectionString: env.DATABASE_URL })
  const client = drizzle(pool)
  return { pool, client }
}

export type DrizzleInstance = ReturnType<typeof initDrizzle>
