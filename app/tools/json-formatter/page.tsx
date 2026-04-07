import { ToolLayout } from "@/components/layout/ToolLayout"
import { JsonEditor } from "@/components/tools/json-formatter/JsonEditor"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "JSON Formatter",
  description: "Tidy structured data and spot mistakes before you use it elsewhere.",
}

export default function JsonFormatterPage() {
  return (
    <ToolLayout
      title="JSON Formatter"
      description="Paste data used by many apps and websites. We’ll line it up neatly, shrink it, or show errors in plain language."
    >
      <JsonEditor />
    </ToolLayout>
  )
}
