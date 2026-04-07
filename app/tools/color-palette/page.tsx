import { ToolLayout } from "@/components/layout/ToolLayout"
import { PaletteGenerator } from "@/components/tools/color-palette/PaletteGenerator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Color Palette",
  description: "Build matching color sets from one starting color.",
}

export default function ColorPalettePage() {
  return (
    <ToolLayout
      title="Color Palette"
      description="Tap a color to copy it, or copy a whole set as ready-to-paste codes for designers and websites."
    >
      <PaletteGenerator />
    </ToolLayout>
  )
}
