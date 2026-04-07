import { ToolLayout } from "@/components/layout/ToolLayout"
import { PdfDropzone } from "@/components/tools/pdf-tools/PdfDropzone"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PDF Tools",
  description: "Join PDFs together or save a smaller copy.",
}

export default function PdfToolsPage() {
  return (
    <ToolLayout
      title="PDF Tools"
      description="Combine files into one PDF, or save a new copy that may be a bit smaller."
    >
      <PdfDropzone />
    </ToolLayout>
  )
}
