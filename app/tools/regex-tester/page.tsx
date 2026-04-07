import { ToolLayout } from "@/components/layout/ToolLayout"
import { RegexTester } from "@/components/tools/regex-tester/RegexTester"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Regex Tester",
  description: "Try search patterns on your own text and see matches highlighted.",
}

export default function RegexTesterPage() {
  return (
    <ToolLayout
      title="Regex Tester"
      description="Search with advanced patterns and see every match — useful for editing long text or checking data."
    >
      <RegexTester />
    </ToolLayout>
  )
}
