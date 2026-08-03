const { Pool } = require('pg')

async function main() {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    console.error('DATABASE_URL not set in environment. Aborting smoke test.')
    process.exit(1)
  }

  const pool = new Pool({ connectionString })

  try {
    console.log('Running DB smoke tests...')

    // 1) Create or upsert a user
    const userEmail = 'smoketest+user@example.com'
    const userName = 'Smoke Test'
    const userRes = await pool.query(
      `INSERT INTO users(name, email) VALUES($1,$2)
       ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
       RETURNING id, name, email`,
      [userName, userEmail]
    )
    const user = userRes.rows[0]
    console.log('User upserted:', user)

    // 2) Upsert an account (provider+provider_account_id unique)
    const provider = 'google'
    const providerAccountId = 'smoke-google-1'
    const accessToken = 'smoke-token'
    const accountRes = await pool.query(
      `INSERT INTO accounts(user_id, provider, provider_account_id, access_token)
       VALUES($1,$2,$3,$4)
       ON CONFLICT (provider, provider_account_id) DO UPDATE SET access_token = EXCLUDED.access_token
       RETURNING id, provider, provider_account_id`,
      [user.id, provider, providerAccountId, accessToken]
    )
    console.log('Account upserted:', accountRes.rows[0])

    // 3) Create a session
    const sessionToken = `smoke-${Date.now()}`
    const expires = new Date(Date.now() + 60 * 60 * 1000).toISOString()
    const sessionRes = await pool.query(
      `INSERT INTO sessions(session_token, user_id, expires) VALUES($1,$2,$3) RETURNING id, session_token, expires`,
      [sessionToken, user.id, expires]
    )
    console.log('Session created:', sessionRes.rows[0])

    // 4) Query session join user
    const joinRes = await pool.query(
      `SELECT s.session_token, s.expires, u.id AS user_id, u.name, u.email
       FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.session_token = $1 LIMIT 1`,
      [sessionToken]
    )
    console.log('Session+User row:', joinRes.rows[0])

    // 5) Create and consume a verification token
    const identifier = 'smoke-identifier'
    const token = `token-${Date.now()}`
    const tokenExpires = new Date(Date.now() + 15 * 60 * 1000).toISOString()
    const tokenRes = await pool.query(
      `INSERT INTO verification_tokens(identifier, token, expires) VALUES($1,$2,$3) RETURNING id, identifier, token`,
      [identifier, token, tokenExpires]
    )
    console.log('Verification token created:', tokenRes.rows[0])

    const consumed = await pool.query(
      `DELETE FROM verification_tokens WHERE identifier=$1 AND token=$2 RETURNING id, identifier, token`,
      [identifier, token]
    )
    console.log('Verification token consumed (should be one row):', consumed.rows[0])

    console.log('DB smoke tests completed successfully.')
  } catch (err) {
    console.error('Smoke test failed:', err)
    process.exitCode = 2
  } finally {
    await pool.end()
  }
}

main()
