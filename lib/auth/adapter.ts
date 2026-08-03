import { getDb } from "@/db"
import { users, accounts, sessions, verification_tokens } from "@/db"
import { eq, and } from "drizzle-orm"

export const Adapter = () => {
  return {
    async createUser(user: any) {
      const { client } = getDb()
      const res = await client
        .insert(users)
        .values({ name: user.name ?? "", email: user.email ?? "" })
        .returning()
      const row = res[0] ?? null
      if (!row) throw new Error("Failed to create user")
      return { ...row, id: String((row as any).id), emailVerified: null }
    },
    async getUser(id: any) {
      const { client } = getDb()
      const rows = await client
        .select()
        .from(users)
        .where(eq(users.id, Number(id)))
      const row = rows[0] ?? null
      if (!row) return null
      return { ...row, id: String((row as any).id), emailVerified: null }
    },
    async getUserByAccount({ provider, providerAccountId }: any) {
      const { client } = getDb()
      const rows = await client
        .select({ userId: accounts.user_id })
        .from(accounts)
        .where(
          and(
            eq(accounts.provider, provider),
            eq(accounts.provider_account_id, providerAccountId)
          )
        )
      const account = rows[0]
      if (!account) return null
      return this.getUser(account.userId)
    },
    async getUserByEmail(email: any) {
      const { client } = getDb()
      const rows = await client
        .select()
        .from(users)
        .where(eq(users.email, email))
      const row = rows[0] ?? null
      if (!row) return null
      return { ...row, id: String((row as any).id), emailVerified: null }
    },
    async updateUser(user: any) {
      const { client } = getDb()
      const res = await client
        .update(users)
        .set({ name: user.name, email: user.email })
        .where(eq(users.id, Number(user.id)))
        .returning()
      const row = res[0] ?? null
      if (!row) throw new Error("User not found")
      return { ...row, id: String((row as any).id), emailVerified: null }
    },
    async linkAccount(account: any) {
      const { client } = getDb()
      await client.transaction(async (tx) => {
        const existing = await tx
          .select()
          .from(accounts)
          .where(
            and(
              eq(accounts.provider, account.provider),
              eq(accounts.provider_account_id, account.providerAccountId)
            )
          )
        if (existing.length) {
          await tx
            .update(accounts)
            .set({
              access_token: account.access_token,
              refresh_token: account.refresh_token,
              expires_at: account.expires_at,
              token_type: account.token_type,
              scope: account.scope,
              id_token: account.id_token,
              session_state: account.session_state,
            })
            .where(eq(accounts.id, existing[0].id))
        } else {
          await tx.insert(accounts).values({
            user_id: Number(account.userId),
            provider: account.provider,
            provider_account_id: account.providerAccountId,
            refresh_token: account.refresh_token,
            access_token: account.access_token,
            expires_at: account.expires_at,
            token_type: account.token_type,
            scope: account.scope,
            id_token: account.id_token,
            session_state: account.session_state,
          })
        }
      })
    },
    async unlinkAccount({ provider, providerAccountId }: any) {
      const { client } = getDb()
      await client
        .delete(accounts)
        .where(
          and(
            eq(accounts.provider, provider),
            eq(accounts.provider_account_id, providerAccountId)
          )
        )
    },
    async createSession({ sessionToken, userId, expires }: any) {
      const { client } = getDb()
      await client
        .insert(sessions)
        .values({
          session_token: sessionToken,
          user_id: Number(userId),
          expires,
        })
        .returning()
      return { sessionToken, userId, expires }
    },
    async getSessionAndUser(sessionToken: any) {
      const { client } = getDb()
      const sessionsRes = await client
        .select()
        .from(sessions)
        .where(eq(sessions.session_token, sessionToken))
      const sessionRow = sessionsRes[0]
      if (!sessionRow) return null
      const usersRes = await client
        .select()
        .from(users)
        .where(eq(users.id, sessionRow.user_id))
      const userRow = usersRes[0]
      if (!userRow) return null
      return {
        session: {
          sessionToken: sessionRow.session_token,
          userId: String((userRow as any).id),
          expires: sessionRow.expires,
        },
        user: {
          id: String((userRow as any).id),
          name: userRow.name,
          email: userRow.email,
          emailVerified: null,
        },
      }
    },
    async updateSession(session: any) {
      const { client } = getDb()
      await client
        .update(sessions)
        .set({ expires: session.expires })
        .where(eq(sessions.session_token, session.sessionToken))
        .returning()
      return session
    },
    async deleteSession(sessionToken: any) {
      const { client } = getDb()
      await client
        .delete(sessions)
        .where(eq(sessions.session_token, sessionToken))
    },
    async createVerificationToken(token: any) {
      const { client } = getDb()
      await client
        .insert(verification_tokens)
        .values({
          identifier: token.identifier,
          token: token.token,
          expires: token.expires,
        })
        .returning()
      return token
    },
    async useVerificationToken({ identifier, token }: any) {
      const { client } = getDb()
      const res = await client.transaction(async (tx) => {
        const deleted = await tx
          .delete(verification_tokens)
          .where(
            and(
              eq(verification_tokens.identifier, identifier),
              eq(verification_tokens.token, token)
            )
          )
          .returning()
        return deleted[0] ?? null
      })
      return res
    },
  }
}

export default Adapter
