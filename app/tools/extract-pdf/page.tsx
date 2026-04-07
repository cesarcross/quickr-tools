import { ToolLayout } from "@/components/layout/ToolLayout"
import { ExtractPdfForm } from "@/components/tools/extract-pdf/ExtractPdfForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Extract PDF Page",
  description: "Save one page from a PDF as its own file.",
}

export default function ExtractPdfPage() {
  return (
    <ToolLayout
      title="Extract PDF Page"
      description="Choose a PDF, pick a page number, and download only that page."
    >
      <ExtractPdfForm />
    </ToolLayout>
  )
}
