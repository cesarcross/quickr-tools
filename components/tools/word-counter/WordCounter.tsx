"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useMemo, useState } from "react"

const WPM = 200

export function WordCounter() {
  const [text, setText] = useState("")

  const stats = useMemo(() => {
    const trimmed = text.trim()
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0
    const chars = text.length
    const noSpace = text.replace(/\s/g, "").length
    const paragraphs = trimmed
      ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0
    const readMin = words / WPM
    return {
      words,
      chars,
      noSpace,
      paragraphs: paragraphs || (trimmed ? 1 : 0),
      readMin,
    }
  }, [text])

  return (
    <Card className="border-border bg-muted/20">
      <CardHeader>
        <CardTitle>Your text</CardTitle>
        <CardDescription>
          Numbers update as you type. Reading time assumes about {WPM} words per minute.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="bg-background border-border min-h-[220px] text-base leading-relaxed"
          placeholder="Paste or write here…"
          spellCheck
          aria-label="Text to analyze"
        />
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Words" value={stats.words} />
          <Stat label="Characters" value={stats.chars} />
          <Stat label="Characters (no spaces)" value={stats.noSpace} />
          <Stat label="Paragraphs" value={stats.paragraphs} />
          <Stat
            label="Reading time"
            value={
              stats.words === 0
                ? "—"
                : `${stats.readMin < 1 ? "<1" : Math.ceil(stats.readMin)} min`
            }
          />
        </dl>
      </CardContent>
    </Card>
  )
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="bg-background border-border rounded-lg border px-3 py-2">
      <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
      <dd className="text-foreground text-lg font-semibold tabular-nums">
        {value}
      </dd>
    </div>
  )
}
