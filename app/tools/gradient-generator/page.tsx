import { ToolLayout } from "@/components/layout/ToolLayout"
import { GradientGenerator } from "@/components/tools/gradient-generator/GradientGenerator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gradient Generator",
  description: "Create smooth color blends and copy the code for your project.",
}

export default function GradientGeneratorPage() {
  return (
    <ToolLayout
      title="Gradient Generator"
      description="Blend colors in a line or a circle, then copy ready-to-use code for websites and apps."
      wide
    >
      <GradientGenerator />
    </ToolLayout>
  )
}
