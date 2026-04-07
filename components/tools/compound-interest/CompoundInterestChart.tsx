"use client"

import type { YearData } from "@/lib/compound-interest"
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

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: YearData }>
}) {
  if (!active || !payload?.length) return null
  const row = payload[0]?.payload
  if (!row) return null
  return (
    <div className="bg-popover text-popover-foreground border-border rounded-md border px-3 py-2 text-sm shadow-md">
      <p className="text-muted-foreground mb-1">Year {row.year}</p>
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
  data: YearData[]
}

export function CompoundInterestChart({ data }: CompoundInterestChartProps) {
  return (
    <div className="h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={formatAxis} tick={{ fontSize: 11 }} width={56} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="invested"
            name="Total Invested"
            stroke="var(--muted-foreground)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="total"
            name="With Interest"
            stroke="var(--accent-blue)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
