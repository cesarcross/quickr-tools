import { ToolLayout } from "@/components/layout/ToolLayout"
import { QrForm } from "@/components/tools/qr-generator/QrForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "QR Code Generator",
  description: "Create downloadable QR codes with custom colors and size.",
}

export default function QrGeneratorPage() {
  return (
    <ToolLayout
      title="QR Code Generator"
      description="Encode URLs or text as PNG — rendered locally in your browser."
    >
      <QrForm />
    </ToolLayout>
  )
}
