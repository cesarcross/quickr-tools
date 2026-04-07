import { ToolLayout } from "@/components/layout/ToolLayout"
import { PaletteGenerator } from "@/components/tools/color-palette/PaletteGenerator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Color Palette",
  description:
    "Generate complementary, analogous, and triadic palettes from one color.",
}

export default function ColorPalettePage() {
  return (
    <ToolLayout
      title="Color Palette"
      description="Click a swatch to copy hex, or export the set as CSS custom properties."
    >
      <PaletteGenerator />
    </ToolLayout>
  )
}
