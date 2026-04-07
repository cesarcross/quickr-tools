import { tools } from "@/lib/tools-config"
import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "")
  const lastModified = new Date()
  const entries: MetadataRoute.Sitemap = [
    { url: base, lastModified },
    ...tools.map((t) => ({
      url: `${base}/tools/${t.slug}`,
      lastModified,
    })),
  ]
  return entries
}
