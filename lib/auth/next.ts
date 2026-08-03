import GoogleProvider from "next-auth/providers/google"
import { NextAuthOptions } from "next-auth"
import { findUserByEmail, createUser } from "@/services/user"
import Adapter from "./adapter"

const hasDatabase = Boolean(process.env.DATABASE_URL)

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: hasDatabase ? "database" : "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  adapter: hasDatabase ? Adapter() : undefined,
  callbacks: {
    async signIn({ user }) {
      if (!hasDatabase) return Boolean(user.email)
      try {
        const email = user.email
        if (!email) return false
        const existing = await findUserByEmail(email)
        if (!existing) {
          const created = await createUser({ name: user.name ?? "", email })
          // attach id to user for jwt callback
          ;(user as any).id = String(created?.id ?? "")
        } else {
          ;(user as any).id = String(existing.id)
        }
        return true
      } catch (e) {
        console.error("signIn callback error", e)
        return false
      }
    },
    async jwt({ token, user }) {
      if (user) {
        // user created in signIn callback
        if ((user as any).id) token.id = (user as any).id
      }
      return token
    },
    async session({ session, token }) {
      if (token && (token as any).id) {
        session.user = session.user || {}
        ;(session.user as any).id = (token as any).id
      }
      return session
    },
  },
}

export default authOptions
