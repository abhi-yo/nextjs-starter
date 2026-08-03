import { requireCurrentUser } from "@/lib/auth/server"

export async function getProfile() {
  const user = await requireCurrentUser()
  return { id: user.id, name: user.name, email: user.email }
}
