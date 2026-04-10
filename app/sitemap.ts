import { tools } from "@/lib/tools-config"
import { getSiteUrl } from "@/lib/site-url"
import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()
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
