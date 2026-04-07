import { ToolLayout } from "@/components/layout/ToolLayout"
import { TipCalculator } from "@/components/tools/tip-calculator/TipCalculator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tip Calculator",
  description: "Split the check and tip fairly between people at the table.",
}

export default function TipCalculatorPage() {
  return (
    <ToolLayout
      title="Tip Calculator"
      description="Enter the bill, pick a tip, and how many people — see each share in seconds."
    >
      <TipCalculator />
    </ToolLayout>
  )
}
