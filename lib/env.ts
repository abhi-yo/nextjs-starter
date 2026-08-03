// Minimal env helper used across the app.
export function getEnv(name: string): string {
  const val = process.env[name]
  if (!val) throw new Error(`Missing environment variable: ${name}`)
  return val
}

export const env = new Proxy(
  process.env as Record<string, string | undefined>,
  {
    get(target, prop: string) {
      const val = target[prop]
      if (val === undefined)
        throw new Error(`Missing environment variable: ${prop}`)
      return val
    },
  }
)
