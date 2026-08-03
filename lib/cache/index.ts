// Centralized cache helpers. Integrate with Next's caching/revalidation APIs.
export function cache<T>(key: string, fn: () => Promise<T>): Promise<T> {
  // TODO: use experimental caching, tags, or a caching layer
  return fn()
}

export function revalidate(path: string) {
  // TODO: call Next revalidation APIs
  console.log("revalidate called for", path)
}

export function tags(...t: string[]) {
  return t
}
