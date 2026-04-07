import { ToolLayout } from "@/components/layout/ToolLayout"
import { PdfDropzone } from "@/components/tools/pdf-tools/PdfDropzone"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PDF Tools",
  description: "Merge and optimize PDFs in the browser with pdf-lib.",
}

export default function PdfToolsPage() {
  return (
    <ToolLayout
      title="PDF Tools"
      description="Merge multiple PDFs or rewrite a single file client-side. No uploads to our servers."
    >
      <PdfDropzone />
    </ToolLayout>
  )
}
