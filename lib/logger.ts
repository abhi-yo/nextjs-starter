export function log(...args: unknown[]) {
  // Central logger - replace or integrate with pino/winston in prod
  console.log("[app]", ...args)
}
