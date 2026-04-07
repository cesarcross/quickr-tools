"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatBytes } from "@/lib/utils"
import { PDFDocument } from "pdf-lib"
import { FileUp, Loader2 } from "lucide-react"
import { useCallback, useState } from "react"

export function PdfDropzone() {
  const [mergeFiles, setMergeFiles] = useState<File[]>([])
  const [compressFile, setCompressFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const downloadBlob = (data: Uint8Array, name: string) => {
    const blob = new Blob([new Uint8Array(data)], { type: "application/pdf" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = name
    a.click()
    URL.revokeObjectURL(url)
  }

  const mergePdfs = useCallback(async () => {
    if (mergeFiles.length < 2) {
      setMessage("Select at least two PDF files to merge.")
      return
    }
    setBusy(true)
    setMessage(null)
    try {
      const merged = await PDFDocument.create()
      for (const file of mergeFiles) {
        const buf = await file.arrayBuffer()
        const src = await PDFDocument.load(buf)
        const pages = await merged.copyPages(src, src.getPageIndices())
        pages.forEach((p) => merged.addPage(p))
      }
      const bytes = await merged.save()
      downloadBlob(bytes, "merged.pdf")
      setMessage("Merged PDF downloaded.")
    } catch {
      setMessage("Could not merge those PDFs. Check that they are valid.")
    } finally {
      setBusy(false)
    }
  }, [mergeFiles])

  const optimizePdf = useCallback(async () => {
    if (!compressFile) {
      setMessage("Select one PDF to optimize.")
      return
    }
    setBusy(true)
    setMessage(null)
    try {
      const buf = await compressFile.arrayBuffer()
      const src = await PDFDocument.load(buf)
      const out = await PDFDocument.create()
      const pages = await out.copyPages(src, src.getPageIndices())
      pages.forEach((p) => out.addPage(p))
      const bytes = await out.save({ useObjectStreams: true })
      downloadBlob(
        bytes,
        compressFile.name.replace(/\.pdf$/i, "") + "-optimized.pdf",
      )
      setMessage(
        "Saved an optimized copy. pdf-lib rewrites the file; size gains vary. Heavy compression needs a dedicated encoder.",
      )
    } catch {
      setMessage("Could not process that PDF.")
    } finally {
      setBusy(false)
    }
  }, [compressFile])

  return (
    <Card className="border-border bg-muted/20">
      <CardHeader>
        <CardTitle>PDF merge & optimize</CardTitle>
        <CardDescription>
          Merge runs fully in your browser. Optimize rewrites the PDF with
          object streams — results vary; it is not the same as server-side
          compression.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="merge" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="merge">Merge</TabsTrigger>
            <TabsTrigger value="optimize">Optimize</TabsTrigger>
          </TabsList>
          <TabsContent value="merge" className="mt-6 space-y-4">
            <label
              className="border-border bg-background hover:border-accent-blue/40 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-12 transition-colors"
              htmlFor="pdf-merge-input"
            >
              <FileUp
                className="text-muted-foreground mb-2 size-8"
                aria-hidden
              />
              <span className="text-foreground text-sm font-medium">
                Drop PDFs or click to select
              </span>
              <span className="text-muted-foreground mt-1 text-xs">
                Multiple files, order preserved
              </span>
              <input
                id="pdf-merge-input"
                type="file"
                accept="application/pdf"
                multiple
                className="sr-only"
                onChange={(e) => {
                  const list = e.target.files ? Array.from(e.target.files) : []
                  setMergeFiles(list)
                }}
              />
            </label>
            {mergeFiles.length > 0 ? (
              <ul
                className="text-muted-foreground space-y-1 text-sm"
                aria-live="polite"
              >
                {mergeFiles.map((f) => (
                  <li key={f.name + f.size}>
                    {f.name} — {formatBytes(f.size)}
                  </li>
                ))}
              </ul>
            ) : null}
            <Button
              type="button"
              onClick={mergePdfs}
              disabled={busy || mergeFiles.length < 2}
              className="bg-accent-blue hover:bg-accent-blue-hover w-full sm:w-auto"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Working…
                </>
              ) : (
                "Merge & download"
              )}
            </Button>
          </TabsContent>
          <TabsContent value="optimize" className="mt-6 space-y-4">
            <label
              className="border-border bg-background hover:border-accent-blue/40 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-12 transition-colors"
              htmlFor="pdf-opt-input"
            >
              <FileUp
                className="text-muted-foreground mb-2 size-8"
                aria-hidden
              />
              <span className="text-foreground text-sm font-medium">
                One PDF to rewrite
              </span>
              <input
                id="pdf-opt-input"
                type="file"
                accept="application/pdf"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null
                  setCompressFile(f)
                }}
              />
            </label>
            {compressFile ? (
              <p className="text-muted-foreground text-sm">
                {compressFile.name} — {formatBytes(compressFile.size)}
              </p>
            ) : null}
            <Button
              type="button"
              onClick={optimizePdf}
              disabled={busy || !compressFile}
              className="bg-accent-blue hover:bg-accent-blue-hover w-full sm:w-auto"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Working…
                </>
              ) : (
                "Optimize & download"
              )}
            </Button>
          </TabsContent>
        </Tabs>
        {message ? (
          <p className="text-muted-foreground mt-4 text-sm" role="status">
            {message}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
