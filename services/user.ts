import { getDb } from "@/db"
import { eq } from "drizzle-orm"
import { users } from "@/db/schema/users"

export async function findUserByEmail(email: string) {
  const { client } = getDb()
  const rows = await client.select().from(users).where(eq(users.email, email))
  return rows[0] ?? null
}

export async function createUser(data: { name: string; email: string }) {
  const { client } = getDb()
  const res = await client.insert(users).values(data).returning()
  return res[0] ?? null
}
