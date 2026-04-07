"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Highlight, themes } from "prism-react-renderer"
import { useState } from "react"

export function JsonEditor() {
  const [raw, setRaw] = useState('{\n  "hello": "world"\n}')
  const [error, setError] = useState<string | null>(null)
  const [pretty, setPretty] = useState<string | null>(null)
  const [minified, setMinified] = useState<string | null>(null)
  const [mode, setMode] = useState<"pretty" | "minified">("pretty")

  const runValidate = () => {
    setError(null)
    setPretty(null)
    setMinified(null)
    try {
      const obj = JSON.parse(raw) as unknown
      setPretty(JSON.stringify(obj, null, 2))
      setMinified(JSON.stringify(obj))
      setMode("pretty")
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Invalid JSON"
      setError(msg)
    }
  }

  const display = mode === "pretty" ? pretty : minified
  const code = display ?? raw

  return (
    <div className="space-y-4">
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Your data</CardTitle>
          <CardDescription>
            Paste structured data (JSON). We’ll tidy it up and check that it’s valid.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            className="bg-background border-border min-h-[180px] font-mono text-sm"
            spellCheck={false}
            aria-label="Data to format"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={runValidate}
              className="bg-accent-blue hover:bg-accent-blue-hover"
            >
              Check & tidy
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => pretty && setMode("pretty")}
              disabled={!pretty}
            >
              Easy to read
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => minified && setMode("minified")}
              disabled={!minified}
            >
              Compact
            </Button>
          </div>
          {error ? (
            <p className="text-error text-sm" role="alert">
              {error}
            </p>
          ) : null}
        </CardContent>
      </Card>
      <Card className="border-border overflow-hidden">
        <CardHeader>
          <CardTitle>Result</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="bg-background max-h-[400px] overflow-auto">
            <Highlight theme={themes.nightOwl} code={code} language="json">
              {({ className, style, tokens, getLineProps, getTokenProps }) => (
                <pre className={`${className} p-4 text-sm`} style={style}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      <span className="text-muted-foreground mr-4 inline-block w-8 text-right text-xs select-none">
                        {i + 1}
                      </span>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
