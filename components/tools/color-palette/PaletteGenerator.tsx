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
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard"
import { hexToRgb, hslToHex, normalizeHex, rgbToHsl } from "@/lib/color"
import { Check, Copy, Shuffle } from "lucide-react"
import { useCallback, useMemo, useState } from "react"

type Harmony = "complementary" | "analogous" | "triadic"

function randomHex(): string {
  const n = Math.floor(Math.random() * 0xffffff)
  return `#${n.toString(16).padStart(6, "0")}`
}

export function PaletteGenerator() {
  const [hex, setHex] = useState("#3b82f6")
  const [harmony, setHarmony] = useState<Harmony>("analogous")
  const { copied, copy } = useCopyToClipboard()

  const palette = useMemo(() => {
    const n = normalizeHex(hex) ?? "#3b82f6"
    const rgb = hexToRgb(n)
    if (!rgb) return []
    const base = rgbToHsl(rgb.r, rgb.g, rgb.b)
    const { h, s, l } = base
    const colors: { label: string; hex: string }[] = [{ label: "Base", hex: n }]

    if (harmony === "complementary") {
      colors.push({ label: "Complement", hex: hslToHex((h + 180) % 360, s, l) })
      colors.push({
        label: "Tone 1",
        hex: hslToHex(h, Math.max(20, s - 15), Math.min(85, l + 8)),
      })
      colors.push({
        label: "Tone 2",
        hex: hslToHex(
          (h + 180) % 360,
          Math.max(20, s - 15),
          Math.max(15, l - 10),
        ),
      })
      colors.push({
        label: "Neutral",
        hex: hslToHex(h, Math.min(25, s), Math.max(25, l - 5)),
      })
    } else if (harmony === "analogous") {
      colors.push({ label: "-30°", hex: hslToHex((h - 30 + 360) % 360, s, l) })
      colors.push({ label: "-15°", hex: hslToHex((h - 15 + 360) % 360, s, l) })
      colors.push({ label: "+15°", hex: hslToHex((h + 15) % 360, s, l) })
      colors.push({ label: "+30°", hex: hslToHex((h + 30) % 360, s, l) })
    } else {
      colors.push({ label: "+120°", hex: hslToHex((h + 120) % 360, s, l) })
      colors.push({ label: "+240°", hex: hslToHex((h + 240) % 360, s, l) })
      colors.push({
        label: "Light",
        hex: hslToHex(h, Math.max(15, s - 10), Math.min(92, l + 12)),
      })
      colors.push({
        label: "Dark",
        hex: hslToHex(h, Math.min(90, s + 5), Math.max(12, l - 12)),
      })
    }
    return colors.slice(0, 5)
  }, [hex, harmony])

  const cssVars = useMemo(() => {
    return palette.map((c, i) => `  --color-${i + 1}: ${c.hex};`).join("\n")
  }, [palette])

  const copyCss = useCallback(() => {
    copy(`:root {\n${cssVars}\n}`)
  }, [copy, cssVars])

  return (
    <div className="space-y-6">
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Base color</CardTitle>
          <CardDescription>
            Type a color code or tap Random, then choose a style that goes well
            together.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <Label htmlFor="hex">Color code (#)</Label>
            <Input
              id="hex"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="bg-background border-border font-mono"
              spellCheck={false}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setHex(randomHex())}
          >
            <Shuffle className="size-4" aria-hidden />
            Random
          </Button>
          <div className="flex gap-2">
            {(
              [
                ["complementary", "Complementary"],
                ["analogous", "Analogous"],
                ["triadic", "Triadic"],
              ] as const
            ).map(([id, label]) => (
              <Button
                key={id}
                type="button"
                size="sm"
                variant={harmony === id ? "default" : "outline"}
                className={
                  harmony === id
                    ? "bg-accent-blue hover:bg-accent-blue-hover"
                    : ""
                }
                onClick={() => setHarmony(id)}
              >
                {label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-3 sm:grid-cols-5">
        {palette.map((c) => (
          <button
            key={c.label + c.hex}
            type="button"
            onClick={() => copy(c.hex)}
            className="border-border focus-visible:ring-ring group flex flex-col overflow-hidden rounded-lg border text-left transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:outline-none"
            style={{ backgroundColor: c.hex }}
            aria-label={`Copy ${c.hex}`}
          >
            <span className="bg-background/80 text-foreground mt-auto p-2 text-xs font-medium backdrop-blur">
              {c.label}
              <span className="font-mono text-[10px] opacity-90">{c.hex}</span>
            </span>
          </button>
        ))}
      </div>
      <Button type="button" variant="secondary" onClick={copyCss}>
        {copied ? (
          <>
            <Check className="size-4" aria-hidden />
            Copied CSS variables
          </>
        ) : (
          <>
            <Copy className="size-4" aria-hidden />
            Copy as CSS variables
          </>
        )}
      </Button>
    </div>
  )
}
