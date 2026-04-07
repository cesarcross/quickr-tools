import { ToolLayout } from "@/components/layout/ToolLayout"
import { ImageDropzone } from "@/components/tools/image-converter/ImageDropzone"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Image Converter",
  description: "Change image format or resize photos.",
}

export default function ImageConverterPage() {
  return (
    <ToolLayout
      title="Image Converter"
      description="Turn photos into another format or shrink them for email and social media."
    >
      <ImageDropzone />
    </ToolLayout>
  )
}
