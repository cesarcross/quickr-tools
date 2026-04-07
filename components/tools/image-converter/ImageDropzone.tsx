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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { formatBytes } from "@/lib/utils"
import { ImageIcon, Loader2 } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

type OutputFormat = "image/webp" | "image/avif" | "image/png" | "image/jpeg"

export function ImageDropzone() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [format, setFormat] = useState<OutputFormat>("image/webp")
  const [quality, setQuality] = useState(85)
  const [maxWidth, setMaxWidth] = useState(1920)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const onFile = useCallback((f: File | null) => {
    setFile(f)
    setError(null)
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return f ? URL.createObjectURL(f) : null
    })
  }, [])

  const convert = useCallback(async () => {
    if (!file) {
      setError("Choose an image first.")
      return
    }
    setBusy(true)
    setError(null)
    try {
      const bitmap = await createImageBitmap(file)
      const ratio = Math.min(1, maxWidth / bitmap.width)
      const w = Math.round(bitmap.width * ratio)
      const h = Math.round(bitmap.height * ratio)
      const canvas = document.createElement("canvas")
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext("2d")
      if (!ctx) {
        throw new Error("Canvas unsupported")
      }
      ctx.drawImage(bitmap, 0, 0, w, h)
      const q = quality / 100
      const blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob((b) => resolve(b), format, q),
      )
      bitmap.close()
      if (!blob) {
        throw new Error("Could not encode")
      }
      const ext =
        format === "image/webp"
          ? "webp"
          : format === "image/avif"
            ? "avif"
            : format === "image/png"
              ? "png"
              : "jpg"
      const name = file.name.replace(/\.[^.]+$/, "") + "." + ext
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = name
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setError(
        "Conversion failed. AVIF/WebP may be unsupported in this browser — try PNG or JPEG.",
      )
    } finally {
      setBusy(false)
    }
  }, [file, format, quality, maxWidth])

  return (
    <Card className="border-border bg-muted/20">
      <CardHeader>
        <CardTitle>Convert & resize</CardTitle>
        <CardDescription>
          PNG/JPEG/WebP in — choose output format, max width, and quality.
          Processing stays in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <label
          className="border-border bg-background hover:border-accent-blue/40 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 transition-colors"
          htmlFor="img-input"
        >
          <ImageIcon
            className="text-muted-foreground mb-2 size-8"
            aria-hidden
          />
          <span className="text-foreground text-sm font-medium">
            Drop an image or click
          </span>
          <input
            id="img-input"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            onChange={(e) => onFile(e.target.files?.[0] ?? null)}
          />
        </label>
        {file ? (
          <p className="text-muted-foreground text-sm">
            {file.name} — {formatBytes(file.size)}
          </p>
        ) : null}
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt=""
            className="border-border max-h-48 max-w-full rounded-md border object-contain"
          />
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Output format</Label>
            <Select
              value={format}
              onValueChange={(v) => setFormat(v as OutputFormat)}
            >
              <SelectTrigger className="bg-muted border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="image/webp">WebP</SelectItem>
                <SelectItem value="image/avif">AVIF</SelectItem>
                <SelectItem value="image/png">PNG</SelectItem>
                <SelectItem value="image/jpeg">JPEG</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Max width (px): {maxWidth}</Label>
            <Slider
              value={[maxWidth]}
              min={320}
              max={4096}
              step={10}
              onValueChange={(v) =>
                setMaxWidth(Array.isArray(v) ? (v[0] ?? 1920) : v)
              }
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Quality: {quality}%</Label>
          <Slider
            value={[quality]}
            min={10}
            max={100}
            step={1}
            onValueChange={(v) =>
              setQuality(Array.isArray(v) ? (v[0] ?? 85) : v)
            }
          />
        </div>
        {error ? (
          <p className="text-error text-sm" role="alert">
            {error}
          </p>
        ) : null}
        <Button
          type="button"
          onClick={convert}
          disabled={busy || !file}
          className="bg-accent-blue hover:bg-accent-blue-hover"
        >
          {busy ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Converting…
            </>
          ) : (
            "Download converted image"
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
