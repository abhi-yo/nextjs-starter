import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { env } from "@/lib/env"

const STORAGE_URL = process.env.STORAGE_URL
const STORAGE_KEY = process.env.STORAGE_KEY
const STORAGE_SECRET = process.env.STORAGE_SECRET
const S3_REGION = process.env.S3_REGION || "us-east-1"

let s3: S3Client | null = null
function getS3Client() {
  if (s3) return s3
  if (!STORAGE_KEY || !STORAGE_SECRET) return null
  s3 = new S3Client({
    region: S3_REGION,
    credentials: { accessKeyId: STORAGE_KEY, secretAccessKey: STORAGE_SECRET },
  })
  return s3
}

export async function upload(path: string, data: Buffer | Uint8Array | Blob) {
  const client = getS3Client()
  if (!client)
    throw new Error("Storage not configured (STORAGE_KEY/SECRET missing)")
  const cmd = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET,
    Key: path,
    Body: data,
  })
  await client.send(cmd)
  return getUrl(path)
}

export async function deleteObject(path: string) {
  const client = getS3Client()
  if (!client) throw new Error("Storage not configured")
  const cmd = new DeleteObjectCommand({
    Bucket: process.env.S3_BUCKET,
    Key: path,
  })
  await client.send(cmd)
}

export async function getUrl(path: string, expiresSeconds = 60 * 60) {
  // If a public STORAGE_URL is configured, return a public URL
  if (STORAGE_URL) return `${STORAGE_URL.replace(/\/$/, "")}/${path}`
  const client = getS3Client()
  if (!client)
    throw new Error("Storage not configured and no public STORAGE_URL")
  const cmd = new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: path })
  return getSignedUrl(client, cmd, { expiresIn: expiresSeconds })
}
