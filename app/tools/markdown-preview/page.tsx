import { ToolLayout } from "@/components/layout/ToolLayout"
import { MarkdownEditor } from "@/components/tools/markdown-preview/MarkdownEditor"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Markdown Preview",
  description: "Write with simple formatting and see a live preview.",
}

export default function MarkdownPreviewPage() {
  return (
    <ToolLayout
      title="Markdown Preview"
      description="Type on the left with headings, lists, and links to see the finished look on the right. Copy the result for blogs and sites."
    >
      <MarkdownEditor />
    </ToolLayout>
  )
}
