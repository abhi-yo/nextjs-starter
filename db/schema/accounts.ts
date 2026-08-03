import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  bigint,
} from "drizzle-orm/pg-core"
import { users } from "./users"

export const accounts = pgTable("accounts", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id")
    .notNull()
    .references(() => users.id),
  provider: varchar("provider", { length: 255 }).notNull(),
  provider_account_id: varchar("provider_account_id", {
    length: 255,
  }).notNull(),
  refresh_token: text("refresh_token"),
  access_token: text("access_token"),
  expires_at: bigint("expires_at", { mode: "number" }),
  token_type: varchar("token_type", { length: 255 }),
  scope: text("scope"),
  id_token: text("id_token"),
  session_state: text("session_state"),
})
