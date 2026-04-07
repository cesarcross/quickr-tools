import { ToolLayout } from "@/components/layout/ToolLayout"
import { RemoveBackgroundTool } from "@/components/tools/remove-background/RemoveBackgroundTool"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Remove Background",
  description: "Cut out the background from a photo automatically.",
}

export default function RemoveBackgroundPage() {
  return (
    <ToolLayout
      title="Remove Background"
      description="Upload a portrait or product shot."
    >
      <RemoveBackgroundTool />
    </ToolLayout>
  )
}
