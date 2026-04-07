import { ToolLayout } from "@/components/layout/ToolLayout"
import { ImageDropzone } from "@/components/tools/image-converter/ImageDropzone"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Image Converter",
  description:
    "Convert and resize images to WebP, AVIF, PNG, or JPEG in the browser.",
}

export default function ImageConverterPage() {
  return (
    <ToolLayout
      title="Image Converter"
      description="Resize and transcode images with the Canvas API — files never leave your device."
    >
      <ImageDropzone />
    </ToolLayout>
  )
}
