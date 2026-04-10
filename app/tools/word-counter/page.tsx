import { ToolLayout } from "@/components/layout/ToolLayout"
import { WordCounter } from "@/components/tools/word-counter/WordCounter"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Word Counter",
  description: "Count words, characters, paragraphs, and rough reading time.",
}

export default function WordCounterPage() {
  return (
    <ToolLayout
      title="Word Counter"
      description="Paste homework, posts, or scripts. See the length and about how long it takes to read."
    >
      <WordCounter />
    </ToolLayout>
  )
}
