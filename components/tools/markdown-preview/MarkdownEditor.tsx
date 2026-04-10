"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard"
import { cn } from "@/lib/utils"
import { Check, Copy, Maximize2, Minimize2 } from "lucide-react"
import { useMemo, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

const defaultMd = `# Hello

Write on the left with simple formatting to see the result on the right.

- Lists work
- [Links](https://example.com) too

| Col | Col |
| --- | --- |
| a   | b   |
`

export function MarkdownEditor() {
  const [value, setValue] = useState(defaultMd)
  const [fullscreen, setFullscreen] = useState(false)
  const { copied, copy } = useCopyToClipboard()

  const wordCount = useMemo(() => {
    const words = value.trim().split(/\s+/).filter(Boolean)
    return words.length
  }, [value])

  const copyHtml = async () => {
    const container = document.getElementById("md-preview")
    if (container) {
      await copy(container.innerHTML)
    }
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        fullscreen && "bg-background fixed inset-0 z-50 p-4",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground text-sm">{wordCount} words</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => copyHtml()}
        >
          {copied ? (
            <>
              <Check className="size-4" aria-hidden />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-4" aria-hidden />
              Copy for web
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setFullscreen((f) => !f)}
          aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {fullscreen ? (
            <Minimize2 className="size-4" />
          ) : (
            <Maximize2 className="size-4" />
          )}
        </Button>
      </div>
      <div className="grid min-h-[420px] flex-1 gap-4 lg:grid-cols-2">
        <label className="sr-only" htmlFor="md-input">
          Your text
        </label>
        <Textarea
          id="md-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="bg-muted border-border font-mono text-sm leading-relaxed"
          spellCheck={false}
        />
        <Card className="border-border bg-muted/30 overflow-hidden">
          <CardContent className="prose prose-invert max-w-none p-4 text-sm">
            <div id="md-preview" className="markdown-preview">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
