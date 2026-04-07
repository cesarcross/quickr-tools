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
import { Slider } from "@/components/ui/slider"
import { useCallback, useRef, useState } from "react"
import { QRCodeCanvas } from "qrcode.react"

export function QrForm() {
  const [text, setText] = useState("https://vercel.com")
  const [size, setSize] = useState(256)
  const [fg, setFg] = useState("#0a0a0a")
  const [bg, setBg] = useState("#ffffff")
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const downloadPng = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const url = canvas.toDataURL("image/png")
    const a = document.createElement("a")
    a.href = url
    a.download = "qrcode.png"
    a.click()
  }, [])

  return (
    <div className="space-y-6">
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Content</CardTitle>
          <CardDescription>
            URL or any text — rendered entirely in your browser.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="qr-text">Text or URL</Label>
            <Input
              id="qr-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="bg-background border-border font-mono text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label>Size: {size}px</Label>
            <Slider
              value={[size]}
              min={128}
              max={512}
              step={8}
              onValueChange={(v) =>
                setSize(Array.isArray(v) ? (v[0] ?? 256) : v)
              }
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fg">Foreground</Label>
              <Input
                id="fg"
                type="color"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="h-10 w-full cursor-pointer"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bg">Background</Label>
              <Input
                id="bg"
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="h-10 w-full cursor-pointer"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="border-border bg-background flex flex-col items-center gap-4 rounded-xl border p-6">
        <QRCodeCanvas
          ref={canvasRef}
          value={text || " "}
          size={size}
          level="M"
          fgColor={fg}
          bgColor={bg}
          includeMargin
        />
        <Button
          type="button"
          onClick={downloadPng}
          className="bg-accent-blue hover:bg-accent-blue-hover"
        >
          Download PNG
        </Button>
      </div>
    </div>
  )
}
