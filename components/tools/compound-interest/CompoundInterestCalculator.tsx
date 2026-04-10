"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { projectCompoundInterest } from "@/lib/compound-interest"
import dynamic from "next/dynamic"
import { useMemo, useState } from "react"

const CompoundInterestChart = dynamic(
  () =>
    import("./CompoundInterestChart").then((m) => m.CompoundInterestChart),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted h-[320px] w-full animate-pulse rounded-lg" />
    ),
  },
)

const currency = new Intl.NumberFormat(undefined, {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("10000")
  const [monthly, setMonthly] = useState("200")
  const [rate, setRate] = useState("7")
  const [years, setYears] = useState("20")
  const [compounding, setCompounding] = useState<"monthly" | "annual">(
    "monthly",
  )

  const horizonYears = useMemo(
    () =>
      Math.min(80, Math.max(1, Math.floor(parseFloat(years.replace(",", ".")) || 1))),
    [years],
  )

  const data = useMemo(() => {
    const p = parseFloat(principal.replace(",", ".")) || 0
    const m = parseFloat(monthly.replace(",", ".")) || 0
    const r = parseFloat(rate.replace(",", ".")) || 0
    return projectCompoundInterest(p, m, r, horizonYears, compounding)
  }, [principal, monthly, rate, horizonYears, compounding])

  const summary = useMemo(() => {
    if (!data.length) {
      return { invested: 0, total: 0, interest: 0 }
    }
    const last = data[data.length - 1]
    return {
      invested: last.invested,
      total: last.total,
      interest: last.total - last.invested,
    }
  }, [data])

  return (
    <div className="space-y-6">
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Inputs</CardTitle>
          <CardDescription>
            Enter how much you start with, what you add each month, the yearly interest
            rate, how many years, and how often interest is applied.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="principal">Starting amount</Label>
            <Input
              id="principal"
              inputMode="decimal"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="bg-background font-mono"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="monthly">Monthly contribution</Label>
            <Input
              id="monthly"
              inputMode="decimal"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              className="bg-background font-mono"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rate">Annual interest rate (%)</Label>
            <Input
              id="rate"
              inputMode="decimal"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="bg-background font-mono"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="years">Years</Label>
            <Input
              id="years"
              type="number"
              min={1}
              max={80}
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="bg-background font-mono"
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Compounding</Label>
            <Select
              value={compounding}
              onValueChange={(v) =>
                setCompounding(v as "monthly" | "annual")
              }
            >
              <SelectTrigger className="bg-background max-w-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary label="Total invested" value={currency.format(summary.invested)} />
        <Summary label="Ending balance" value={currency.format(summary.total)} accent />
        <Summary
          label="Interest earned"
          value={currency.format(summary.interest)}
        />
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Growth</CardTitle>
          <CardDescription>
            Gray line: total money you put in. Blue line: balance including interest.
            {compounding === "monthly"
              ? " Monthly compounding shows one point per month (smoother curve)."
              : " Annual compounding shows one point at the end of each year."}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <CompoundInterestChart
            key={compounding}
            data={data}
            horizonYears={horizonYears}
            compounding={compounding}
          />
        </CardContent>
      </Card>
    </div>
  )
}

function Summary({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="bg-muted border-border rounded-lg border px-4 py-3">
      <p className="text-muted-foreground text-xs font-medium">{label}</p>
      <p
        className={`font-mono text-lg font-semibold ${accent ? "text-accent-blue" : ""}`}
      >
        {value}
      </p>
    </div>
  )
}
