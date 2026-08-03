// Neon Object Storage wrapper (S3-compatible) stub.
// Uses existing storage helpers in `lib/storage/index.ts`.
import * as storage from "@/lib/storage"

export async function uploadToNeon(
  key: string,
  body: Buffer | Uint8Array | Blob | string
) {
  let data: Buffer | Uint8Array | Blob
  if (typeof body === "string") data = Buffer.from(body)
  else data = body as Buffer | Uint8Array | Blob
  return storage.upload(key, data)
}

export function getNeonUrl(key: string) {
  return storage.getUrl(key)
}
