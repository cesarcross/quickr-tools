"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Download, ImageIcon, Loader2 } from "lucide-react"
import { useCallback, useState } from "react"

type ModelStatus = "idle" | "loading" | "ready"

export function RemoveBackgroundTool() {
  const [modelStatus, setModelStatus] = useState<ModelStatus>("idle")
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const cleanupPreview = useCallback(() => {
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl)
      setResultUrl(null)
    }
  }, [resultUrl])

  const processFile = useCallback(
    async (file: File) => {
      cleanupPreview()
      setFileName(file.name)
      setError(null)
      setModelStatus("loading")
      try {
        const { removeBackground } = await import("@imgly/background-removal")
        const blob = await removeBackground(file)
        const url = URL.createObjectURL(blob)
        setResultUrl(url)
        setModelStatus("ready")
      } catch {
        setError("Could not remove the background. Try another image.")
        setModelStatus("idle")
      }
    },
    [cleanupPreview],
  )

  const onSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) void processFile(f)
    e.target.value = ""
  }

  const downloadPng = () => {
    if (!resultUrl || !fileName) return
    const a = document.createElement("a")
    a.href = resultUrl
    a.download = fileName.replace(/\.[^.]+$/, "") + "-nobg.png"
    a.click()
  }

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-sm">
        Private: your photo is processed directly in your browser. The first time
        you use this tool it may take a little longer while it prepares.
      </p>

      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Image</CardTitle>
          <CardDescription>
            PNG or JPG works best. Output is a PNG with transparency.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {modelStatus === "loading" ? (
            <div
              className="border-border bg-background flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed p-8"
              role="status"
              aria-live="polite"
            >
              <Loader2 className="text-accent-blue size-10 animate-spin" aria-hidden />
              <p className="text-foreground text-center font-medium">
                Loading AI model…
              </p>
              <p className="text-muted-foreground max-w-sm text-center text-sm">
                The first time takes longer; after that it’s usually quicker.
              </p>
            </div>
          ) : (
            <label
              className="border-border bg-background hover:border-accent-blue/40 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-14 transition-colors"
              htmlFor="remove-bg-input"
            >
              <ImageIcon className="text-muted-foreground mb-2 size-10" aria-hidden />
              <span className="text-foreground text-sm font-medium">
                Drop an image or click to select
              </span>
              <input
                id="remove-bg-input"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={onSelect}
              />
            </label>
          )}

          {fileName ? (
            <p className="text-muted-foreground text-sm">{fileName}</p>
          ) : null}

          {error ? (
            <p className="text-error text-sm" role="alert">
              {error}
            </p>
          ) : null}

          {modelStatus === "ready" && resultUrl ? (
            <div className="space-y-4">
              <div className="border-border bg-muted/40 grid max-h-[400px] place-items-center overflow-auto rounded-lg border p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resultUrl}
                  alt="Background removed"
                  className="max-h-[360px] max-w-full object-contain"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={downloadPng}
                  className="bg-accent-blue hover:bg-accent-blue-hover"
                >
                  <Download className="size-4" aria-hidden />
                  Download PNG
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    cleanupPreview()
                    setModelStatus("idle")
                    setFileName(null)
                    setError(null)
                  }}
                >
                  Another image
                </Button>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}
