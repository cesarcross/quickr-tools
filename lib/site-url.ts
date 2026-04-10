/**
 * Canonical site origin for metadata (Open Graph, Twitter, sitemap).
 * Prefer NEXT_PUBLIC_APP_URL in env; on Vercel fall back to VERCEL_URL so
 * previews work even before a custom domain env is set.
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.trim()
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "")
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`
  }
  return "http://localhost:3000"
}
