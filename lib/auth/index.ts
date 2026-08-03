// Lightweight auth helpers (placeholders). Replace with real auth integrations.
import { getServerSession } from "next-auth/next"
import { authOptions } from "./next"

export type User = {
  id: string
  name?: string | null
  email?: string | null
}

export async function getCurrentUser(): Promise<User | null> {
  const session: any = await getServerSession(authOptions as any)
  if (!session || !session.user) return null
  return {
    id: session.user.id as string,
    name: session.user.name,
    email: session.user.email,
  }
}

export function requireUser(user: User | null): User {
  if (!user) throw new Error("Unauthorized")
  return user
}
