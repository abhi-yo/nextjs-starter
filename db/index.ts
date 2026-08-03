import { initDrizzle } from "./drizzle"
import { users } from "./schema/users"
import { accounts } from "./schema/accounts"
import { sessions } from "./schema/sessions"
import { verification_tokens } from "./schema/verification_tokens"

let db: ReturnType<typeof initDrizzle> | null = null

export function getDb() {
  if (!db) db = initDrizzle()
  return db
}

export { users, accounts, sessions, verification_tokens }
