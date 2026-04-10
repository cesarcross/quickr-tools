import { ToolLayout } from "@/components/layout/ToolLayout"
import { CompoundInterestCalculator } from "@/components/tools/compound-interest/CompoundInterestCalculator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Compound Interest",
  description: "See how savings might grow over the years with a simple chart.",
}

export default function CompoundInterestPage() {
  return (
    <ToolLayout
      title="Compound Interest"
      description="Plug in amounts, interest, and years. The chart displays your investment versus what you might end up with."
      wide
    >
      <CompoundInterestCalculator />
    </ToolLayout>
  )
}
