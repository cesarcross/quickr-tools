import { ToolLayout } from "@/components/layout/ToolLayout"
import { QrForm } from "@/components/tools/qr-generator/QrForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "QR Code Generator",
  description: "Make a QR code for a link or short text and download it as an image.",
}

export default function QrGeneratorPage() {
  return (
    <ToolLayout
      title="QR Code Generator"
      description="Turn a website, phone number, or short message into a square code people can scan with their camera."
    >
      <QrForm />
    </ToolLayout>
  )
}
