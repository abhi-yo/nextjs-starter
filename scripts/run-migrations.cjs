const fs = require('fs')
const path = require('path')
const { Pool } = require('pg')

async function run() {
  const migrationsDir = path.join(__dirname, '..', 'migrations')
  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.sql')).sort()
  if (files.length === 0) {
    console.log('No migrations found')
    return
  }

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    console.log('DATABASE_URL not set — skipping migrations.')
    return
  }

  function isPlaceholder(cs) {
    try {
      const u = new URL(cs)
      const host = (u.hostname || '').toLowerCase()
      if (!host) return true
      if (host === 'host') return true
      if (host.includes('example')) return true
      if (host.includes('<') || host.includes('>')) return true
      return false
    } catch (e) {
      const m = cs.match(/@([^:\/]+)(:|\/)/)
      if (m) {
        const host = (m[1] || '').toLowerCase()
        if (!host) return true
        if (host === 'host') return true
        if (host.includes('example')) return true
        if (host.includes('<') || host.includes('>')) return true
      }
      return false
    }
  }

  if (isPlaceholder(connectionString)) {
    console.log('DATABASE_URL appears to be a placeholder — skipping migrations. Set a real DATABASE_URL to run migrations.')
    return
  }

  const pool = new Pool({ connectionString })
  const client = await pool.connect()
  try {
    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8')
      console.log('Running', file)
      await client.query(sql)
    }
    console.log('Migrations complete')
  } catch (err) {
    console.error('Migration failed', err)
    process.exitCode = 1
  } finally {
    client.release()
    await pool.end()
  }
}

run()
