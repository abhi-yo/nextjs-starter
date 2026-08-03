# Next.js starter

A small server-first Next.js starter with shadcn/ui, Google authentication, Drizzle/Postgres, storage helpers, analytics hooks, and typed API examples.

## Run locally

```bash
pnpm install
Copy-Item .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs without external services. Visit `/status` to see which optional services are configured.

## Included functionality

- Google OAuth sign-in and sign-out
- JWT sessions when no database is configured
- Drizzle/Postgres users, accounts, sessions, and migrations
- Protected profile and current-user API examples
- Validated contact form and server API route
- Health/readiness endpoint
- S3-compatible object storage helpers
- PostHog server-side analytics helper
- shadcn-compatible UI primitives and theme tokens

## Routes

- `/` — starter landing page
- `/status` — live environment and service readiness checks
- `/demo` — authenticated server-rendered example
- `/profile` — protected account/profile example
- `/contact` — validated form example
- `/api/health` — deployment health JSON
- `/api/me` — current-user JSON (`401` when signed out)
- `/api/auth/*` — NextAuth OAuth endpoints

## Environment

Copy `.env.example` to `.env.local` and add only the services you need.

```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
NEXTAUTH_SECRET=generate-a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL=postgres://...
```

Google OAuth callback URL:

```text
http://localhost:3000/api/auth/callback/google
```

Without `DATABASE_URL`, authentication uses encrypted JWT sessions and still works. Add `DATABASE_URL` when you need persisted users, OAuth accounts, and database-backed sessions.

Optional integrations are enabled by their environment variables:

- `S3_*` for object storage
- `POSTHOG_*` for analytics
- `AI_*` or provider-specific variables for AI SDK usage

## Database

After setting `DATABASE_URL`:

```bash
pnpm db:migrate
```

## Verification

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm test -- --run
pnpm build
```

The starter is intentionally code-first. Service setup belongs in `.env.local` and migrations, not in browser-only configuration.
