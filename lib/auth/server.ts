import { getServerSession } from "next-auth/next"
import { authOptions } from "./next"
import { findUserByEmail } from "@/services/user"

export async function getCurrentServerUser() {
  const session: any = await getServerSession(authOptions as any)
  if (!session || !session.user || !session.user.email) return null
  const email = session.user.email
  if (!process.env.DATABASE_URL) {
    return {
      id: String(session.user.id ?? email),
      name: session.user.name ?? null,
      email,
    }
  }
  const user = await findUserByEmail(email)
  return user
}

export async function requireCurrentUser() {
  const user = await getCurrentServerUser()
  if (!user) throw new Error("Unauthorized")
  return user
}
