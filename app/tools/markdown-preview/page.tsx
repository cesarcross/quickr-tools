import { ToolLayout } from "@/components/layout/ToolLayout"
import { MarkdownEditor } from "@/components/tools/markdown-preview/MarkdownEditor"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Markdown Preview",
  description: "Live Markdown preview with GFM support and HTML copy.",
}

export default function MarkdownPreviewPage() {
  return (
    <ToolLayout
      title="Markdown Preview"
      description="Split view with GitHub-flavored Markdown and optional fullscreen."
    >
      <MarkdownEditor />
    </ToolLayout>
  )
}
