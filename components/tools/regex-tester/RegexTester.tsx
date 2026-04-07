"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Fragment, useMemo, useState } from "react"

const FLAG_OPTIONS = [
  { id: "g", label: "All matches" },
  { id: "i", label: "Ignore capitals" },
  { id: "m", label: "Multiple lines" },
  { id: "s", label: "Dot matches new lines" },
] as const

export function RegexTester() {
  const [pattern, setPattern] = useState("\\w+")
  const [flags, setFlags] = useState<Set<string>>(new Set(["g"]))
  const [haystack, setHaystack] = useState(
    "Hello world 123 — try searching for words or numbers.",
  )

  const { regex, error, matches, groupsPreview } = useMemo(() => {
    const flagStr = Array.from(flags).sort().join("")
    try {
      const r = new RegExp(pattern || "(?:)", flagStr)
      const list: RegExpMatchArray[] = []
      if (!haystack) {
        return {
          regex: r,
          error: null as string | null,
          matches: list,
          groupsPreview: [] as string[][],
        }
      }
      const iter = haystack.matchAll(r)
      for (const m of iter) {
        list.push(m)
      }
      const groups = list.map((m) =>
        m.groups
          ? Object.entries(m.groups).map(([k, v]) => `${k}: ${String(v)}`)
          : m.slice(1).map((g, i) => `Part ${i + 1}: ${g ?? ""}`),
      )
      return { regex: r, error: null, matches: list, groupsPreview: groups }
    } catch (e) {
      return {
        regex: null,
        error: e instanceof Error ? e.message : "Invalid pattern",
        matches: [] as RegExpMatchArray[],
        groupsPreview: [] as string[][],
      }
    }
  }, [pattern, flags, haystack])

  const toggleFlag = (id: string) => {
    setFlags((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const highlighted = useMemo(() => {
    if (error || !regex || !haystack) return null
    const parts: React.ReactNode[] = []
    const r = regex
    const copy = new RegExp(r.source, r.flags.includes("g") ? r.flags : r.flags + "g")
    let last = 0
    let m: RegExpExecArray | null
    let key = 0
    const safe = new RegExp(copy.source, copy.flags)
    while ((m = safe.exec(haystack)) !== null) {
      if (m.index > last) {
        parts.push(
          <Fragment key={`t-${key++}`}>{haystack.slice(last, m.index)}</Fragment>,
        )
      }
      parts.push(
        <mark
          key={`m-${key++}`}
          className="bg-accent-blue/25 text-foreground rounded px-0.5"
        >
          {m[0]}
        </mark>,
      )
      last = m.index + m[0].length
      if (!safe.global) break
      if (m[0].length === 0) {
        safe.lastIndex++
        if (safe.lastIndex > haystack.length) break
      }
    }
    parts.push(<Fragment key={`t-${key++}`}>{haystack.slice(last)}</Fragment>)
    return parts
  }, [error, regex, haystack])

  return (
    <div className="space-y-6">
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Pattern</CardTitle>
          <CardDescription>
            Type a search pattern and turn options on or off. “All matches” is best
            when you want to find every occurrence.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="regex-pattern">Search pattern</Label>
            <Input
              id="regex-pattern"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className="bg-background border-border font-mono"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {FLAG_OPTIONS.map(({ id, label }) => (
              <Button
                key={id}
                type="button"
                size="sm"
                variant={flags.has(id) ? "default" : "outline"}
                className={
                  flags.has(id) ? "bg-accent-blue hover:bg-accent-blue-hover" : ""
                }
                onClick={() => toggleFlag(id)}
              >
                {label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Test string</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={haystack}
            onChange={(e) => setHaystack(e.target.value)}
            className="bg-background border-border min-h-[160px] font-mono text-sm"
            spellCheck={false}
            aria-label="Text to search in"
          />
        </CardContent>
      </Card>
      {error ? (
        <p className="text-error text-sm" role="alert">
          {error}
        </p>
      ) : null}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Matches</CardTitle>
          <CardDescription>
            {matches.length} match{matches.length === 1 ? "" : "es"} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted border-border rounded-md border p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap">
            {highlighted}
          </div>
          {groupsPreview.some((g) => g.length > 0) ? (
            <ul className="text-muted-foreground mt-4 list-inside list-disc space-y-1 text-sm">
              {groupsPreview.map((g, i) => (
                <li key={i}>
                  Result {i + 1}: {g.length ? g.join(" · ") : "(no captured parts)"}
                </li>
              ))}
            </ul>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}
