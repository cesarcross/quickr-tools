import { ToolLayout } from "@/components/layout/ToolLayout"
import { JsonEditor } from "@/components/tools/json-formatter/JsonEditor"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "JSON Formatter",
  description:
    "Validate, pretty-print, and minify JSON with syntax highlighting.",
}

export default function JsonFormatterPage() {
  return (
    <ToolLayout
      title="JSON Formatter"
      description="Parse safely, switch between pretty and minified output, and scan with highlighted syntax."
    >
      <JsonEditor />
    </ToolLayout>
  )
}
