import { ToolLayout } from "@/components/layout/ToolLayout"
import { ShortenForm } from "@/components/tools/url-shortener/ShortenForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "URL Shortener",
  description: "Shorten links with optional QR codes and click tracking.",
}

export default function UrlShortenerPage() {
  return (
    <ToolLayout
      title="URL Shortener"
      description="Create short links that redirect through your app. Requires Supabase (see README)."
    >
      <ShortenForm />
    </ToolLayout>
  )
}
