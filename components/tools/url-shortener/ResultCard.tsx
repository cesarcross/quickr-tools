"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard"
import { Check, Copy } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"

interface ResultCardProps {
  slug: string
}

function getAppBase(): string {
  if (typeof window !== "undefined") {
    return window.location.origin
  }
  const env = process.env.NEXT_PUBLIC_APP_URL
  return env?.replace(/\/$/, "") ?? ""
}

export function ResultCard({ slug }: ResultCardProps) {
  const base = getAppBase()
  const shortUrl = `${base}/go/${slug}`
  const { copied, copy } = useCopyToClipboard()

  return (
    <Card className="border-border bg-muted/30">
      <CardHeader>
        <CardTitle className="text-lg">Your short link</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground font-mono text-sm break-all">
            {shortUrl}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="shrink-0"
            onClick={() => copy(shortUrl)}
            aria-label={copied ? "Copied" : "Copy short URL"}
          >
            {copied ? (
              <>
                <Check className="size-4" aria-hidden />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-4" aria-hidden />
                Copy
              </>
            )}
          </Button>
        </div>
        <div className="border-border bg-background flex justify-center rounded-lg border p-4">
          <QRCodeSVG
            value={shortUrl}
            size={160}
            level="M"
            includeMargin
            className="text-foreground"
          />
        </div>
      </CardContent>
    </Card>
  )
}
