"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard"
import { hslToHex } from "@/lib/color"
import { Check, Copy, Shuffle } from "lucide-react"
import { useCallback, useMemo, useState } from "react"

interface ColorStop {
  color: string
  position: number
}

function randomStops(): ColorStop[] {
  const baseHue = Math.floor(Math.random() * 360)
  const count = 2 + Math.floor(Math.random() * 3)
  const stops: ColorStop[] = []
  for (let i = 0; i < count; i++) {
    const h = (baseHue + (i * 360) / count) % 360
    stops.push({
      color: hslToHex(h, 65 + Math.random() * 25, 45 + Math.random() * 20),
      position: Math.round((i / (count - 1)) * 100) || 0,
    })
  }
  return stops
}

export function GradientGenerator() {
  const [kind, setKind] = useState<"linear" | "radial">("linear")
  const [angle, setAngle] = useState(135)
  const [stops, setStops] = useState<ColorStop[]>([
    { color: "#3b82f6", position: 0 },
    { color: "#8b5cf6", position: 100 },
  ])
  const { copied, copy } = useCopyToClipboard()

  const css = useMemo(() => {
    const stopStr = stops.map((s) => `${s.color} ${s.position}%`).join(", ")
    if (kind === "linear") {
      return `linear-gradient(${angle}deg, ${stopStr})`
    }
    return `radial-gradient(circle, ${stopStr})`
  }, [kind, angle, stops])

  const background = css

  const updateStop = (index: number, patch: Partial<ColorStop>) => {
    setStops((prev) =>
      prev.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    )
  }

  const addStop = useCallback(() => {
    if (stops.length >= 5) return
    setStops((prev) => [
      ...prev,
      { color: "#10b981", position: 50 },
    ].sort((a, b) => a.position - b.position),
    )
  }, [stops.length])

  const randomize = () => {
    setStops(randomStops())
    setKind(Math.random() > 0.5 ? "linear" : "radial")
    setAngle(Math.floor(Math.random() * 360))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      <div
        className="border-border min-h-[280px] w-full rounded-xl border shadow-inner lg:min-h-[420px]"
        style={{ background }}
        aria-hidden
      />
      <div className="space-y-6">
        <Card className="border-border bg-muted/20">
          <CardHeader>
            <CardTitle>Controls</CardTitle>
            <CardDescription>
              Straight or circular blends, up to five colors. Copy the code for your
              site or app.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant={kind === "linear" ? "default" : "outline"}
                className={
                  kind === "linear"
                    ? "bg-accent-blue hover:bg-accent-blue-hover"
                    : ""
                }
                onClick={() => setKind("linear")}
              >
                Linear
              </Button>
              <Button
                type="button"
                size="sm"
                variant={kind === "radial" ? "default" : "outline"}
                className={
                  kind === "radial"
                    ? "bg-accent-blue hover:bg-accent-blue-hover"
                    : ""
                }
                onClick={() => setKind("radial")}
              >
                Radial
              </Button>
            </div>
            {kind === "linear" ? (
              <div className="space-y-2">
                <Label>Angle: {angle}°</Label>
                <Slider
                  value={[angle]}
                  min={0}
                  max={360}
                  step={1}
                  onValueChange={(v) =>
                    setAngle(Array.isArray(v) ? (v[0] ?? 0) : v)
                  }
                />
              </div>
            ) : null}
            <div className="space-y-4">
              {stops.map((stop, index) => (
                <div
                  key={index}
                  className="border-border flex flex-wrap items-end gap-3 rounded-lg border p-3"
                >
                  <div className="space-y-1">
                    <Label className="text-xs">Color</Label>
                    <input
                      type="color"
                      value={stop.color}
                      onChange={(e) =>
                        updateStop(index, { color: e.target.value })
                      }
                      className="h-10 w-14 cursor-pointer rounded border-0"
                      aria-label={`Stop ${index + 1} color`}
                    />
                  </div>
                  <div className="min-w-[140px] flex-1 space-y-2">
                    <Label className="text-xs">Position: {stop.position}%</Label>
                    <Slider
                      value={[stop.position]}
                      min={0}
                      max={100}
                      step={1}
                      onValueChange={(v) =>
                        updateStop(index, {
                          position: Array.isArray(v) ? (v[0] ?? 0) : v,
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addStop}
                disabled={stops.length >= 5}
              >
                Add stop
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={randomize}>
                <Shuffle className="size-4" aria-hidden />
                Randomize
              </Button>
            </div>
            <div className="space-y-2">
              <Label>CSS</Label>
              <pre className="bg-muted border-border overflow-x-auto rounded-md border p-3 text-xs break-all whitespace-pre-wrap">
                {`background: ${css};`}
              </pre>
              <Button
                type="button"
                onClick={() => copy(`background: ${css};`)}
                className="bg-accent-blue hover:bg-accent-blue-hover w-full sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="size-4" aria-hidden />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden />
                    Copy CSS
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
