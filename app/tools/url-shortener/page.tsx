import { ToolLayout } from "@/components/layout/ToolLayout"
import { ShortenForm } from "@/components/tools/url-shortener/ShortenForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "URL Shortener",
  description: "Short links that are easy to share, plus a QR code.",
}

export default function UrlShortenerPage() {
  return (
    <ToolLayout
      title="URL Shortener"
      description="Paste a long link and get a short one you can text or print as a QR code."
    >
      <ShortenForm />
    </ToolLayout>
  )
}
