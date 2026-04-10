"use client"

import type { CompoundChartPoint } from "@/lib/compound-interest"
import { useMemo } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const currency = new Intl.NumberFormat(undefined, {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

function formatAxis(v: number) {
  if (Math.abs(v) >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`
  if (Math.abs(v) >= 1_000) return `$${(v / 1_000).toFixed(0)}k`
  return `$${v.toFixed(0)}`
}

function periodLabel(t: number, compounding: "monthly" | "annual"): string {
  if (compounding === "annual") {
    if (t <= 0) return "Start (year 0)"
    return `End of year ${t}`
  }
  const months = Math.round(t * 12)
  if (months % 12 === 0) {
    return `End of year ${months / 12}`
  }
  return `Month ${months}`
}

function CustomTooltip({
  active,
  payload,
  compounding,
}: {
  active?: boolean
  payload?: ReadonlyArray<{ payload?: CompoundChartPoint }>
  compounding: "monthly" | "annual"
}) {
  if (!active || !payload?.length) return null
  const row = payload[0]?.payload
  if (!row) return null
  return (
    <div className="bg-popover text-popover-foreground border-border rounded-md border px-3 py-2 text-sm shadow-md">
      <p className="text-muted-foreground mb-1">
        {periodLabel(row.t, compounding)}
      </p>
      <p className="font-mono">
        Total invested: {currency.format(row.invested)}
      </p>
      <p className="font-mono text-accent-blue">
        With interest: {currency.format(row.total)}
      </p>
    </div>
  )
}

interface CompoundInterestChartProps {
  data: CompoundChartPoint[]
  horizonYears: number
  compounding: "monthly" | "annual"
}

function buildYearTicks(maxT: number, horizonYears: number): number[] {
  const end = Math.min(Math.ceil(maxT * 1000) / 1000, horizonYears)
  const n = Math.max(0, Math.floor(end + 0.0001))
  if (n <= 15) {
    return Array.from({ length: n + 1 }, (_, i) => i)
  }
  const step = Math.max(1, Math.ceil(n / 12))
  const ticks: number[] = [0]
  for (let y = step; y < n; y += step) ticks.push(y)
  if (ticks[ticks.length - 1] !== n) ticks.push(n)
  return ticks
}

export function CompoundInterestChart({
  data,
  horizonYears,
  compounding,
}: CompoundInterestChartProps) {
  const maxT = data.length ? data[data.length - 1].t : horizonYears
  const yearTicks = useMemo(
    () => buildYearTicks(maxT, horizonYears),
    [maxT, horizonYears],
  )

  return (
    <div className="h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="t"
            domain={[0, Math.max(maxT, 1)]}
            ticks={yearTicks}
            tickFormatter={(v) => `Y${v}`}
            tick={{ fontSize: 11 }}
            label={{
              value: "Years",
              position: "insideBottom",
              offset: -4,
              className: "fill-muted-foreground text-xs",
            }}
          />
          <YAxis tickFormatter={formatAxis} tick={{ fontSize: 11 }} width={56} />
          <Tooltip
            content={(props) => (
              <CustomTooltip {...props} compounding={compounding} />
            )}
          />
          <Line
            type="monotone"
            dataKey="invested"
            name="Total Invested"
            stroke="var(--muted-foreground)"
            strokeWidth={compounding === "monthly" ? 1.5 : 2}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="total"
            name="With Interest"
            stroke="var(--accent-blue)"
            strokeWidth={compounding === "monthly" ? 1.5 : 2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
