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
import { formatBytes } from "@/lib/utils"
import { PDFDocument } from "pdf-lib"
import { FileUp, Loader2 } from "lucide-react"
import { useCallback, useState } from "react"

export function ExtractPdfForm() {
  const [file, setFile] = useState<File | null>(null)
  const [pageNum, setPageNum] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadPdf = useCallback(async (f: File) => {
    setFile(f)
    setError(null)
    try {
      const buf = await f.arrayBuffer()
      const src = await PDFDocument.load(buf)
      const n = src.getPageCount()
      setPageCount(n)
      setPageNum(1)
    } catch {
      setPageCount(0)
      setError("Could not read this PDF.")
    }
  }, [])

  const extract = useCallback(async () => {
    if (!file || pageCount < 1) {
      setError("Select a valid PDF first.")
      return
    }
    const n = Math.floor(pageNum)
    if (n < 1 || n > pageCount) {
      setError(`Page must be between 1 and ${pageCount}.`)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const buf = await file.arrayBuffer()
      const src = await PDFDocument.load(buf)
      const out = await PDFDocument.create()
      const [copied] = await out.copyPages(src, [n - 1])
      out.addPage(copied)
      const bytes = await out.save()
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `page-${n}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setError("Could not extract that page.")
    } finally {
      setBusy(false)
    }
  }, [file, pageCount, pageNum])

  return (
    <Card className="border-border bg-muted/20">
      <CardHeader>
        <CardTitle>Extract one page</CardTitle>
        <CardDescription>
          Pick a PDF, type which page you want, and download just that page. 
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <label
          className="border-border bg-background hover:border-accent-blue/40 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 transition-colors"
          htmlFor="extract-pdf-input"
        >
          <FileUp className="text-muted-foreground mb-2 size-8" aria-hidden />
          <span className="text-foreground text-sm font-medium">PDF file</span>
          <input
            id="extract-pdf-input"
            type="file"
            accept="application/pdf"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void loadPdf(f)
            }}
          />
        </label>
        {file ? (
          <p className="text-muted-foreground text-sm">
            {file.name} — {formatBytes(file.size)}
            {pageCount > 0 ? ` · ${pageCount} page(s)` : null}
          </p>
        ) : null}
        <div className="space-y-2">
          <Label htmlFor="page-num">Page number (1–{pageCount || "…"})</Label>
          <Input
            id="page-num"
            type="number"
            min={1}
            max={pageCount || 1}
            value={pageNum}
            onChange={(e) => setPageNum(Number(e.target.value) || 1)}
            disabled={pageCount < 1}
            className="bg-muted border-border max-w-xs font-mono"
          />
        </div>
        {error ? (
          <p className="text-error text-sm" role="alert">
            {error}
          </p>
        ) : null}
        <Button
          type="button"
          onClick={extract}
          disabled={busy || pageCount < 1}
          className="bg-accent-blue hover:bg-accent-blue-hover"
        >
          {busy ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Extracting…
            </>
          ) : (
            "Download page as PDF"
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
