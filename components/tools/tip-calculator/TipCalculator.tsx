"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMemo, useState } from "react"

const PRESETS = [10, 15, 20, 25] as const

export function TipCalculator() {
  const [bill, setBill] = useState("")
  const [tipPercent, setTipPercent] = useState(15)
  const [customTip, setCustomTip] = useState("")
  const [peopleRaw, setPeopleRaw] = useState("1")

  const billNum = parseFloat(bill.replace(",", ".")) || 0
  const peopleNum = useMemo(() => {
    const n = parseInt(peopleRaw, 10)
    if (peopleRaw === "" || Number.isNaN(n) || n < 1) return 1
    return n
  }, [peopleRaw])

  const effectiveTip = useMemo(() => {
    if (customTip !== "") {
      const c = parseFloat(customTip.replace(",", "."))
      return Number.isFinite(c) && c >= 0 ? c : tipPercent
    }
    return tipPercent
  }, [customTip, tipPercent])

  const { tipTotal, totalWithTip, perPersonTip, perPersonTotal } = useMemo(() => {
    const tip = (billNum * effectiveTip) / 100
    const total = billNum + tip
    return {
      tipTotal: tip,
      totalWithTip: total,
      perPersonTip: tip / peopleNum,
      perPersonTotal: total / peopleNum,
    }
  }, [billNum, effectiveTip, peopleNum])

  const fmt = (n: number) =>
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(n)

  return (
    <div className="space-y-6">
      <Card className="border-border bg-muted/20">
        <CardHeader>
          <CardTitle>Bill & tip</CardTitle>
          <CardDescription>
            Everything updates as you type. Pick a common tip or type your own percent.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="bill">Bill amount</Label>
            <Input
              id="bill"
              inputMode="decimal"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              placeholder="0.00"
              className="bg-background border-border max-w-xs font-mono"
            />
          </div>
          <div className="space-y-2">
            <Label>Tip %</Label>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <Button
                  key={p}
                  type="button"
                  size="sm"
                  variant={customTip === "" && tipPercent === p ? "default" : "outline"}
                  className={
                    customTip === "" && tipPercent === p
                      ? "bg-accent-blue hover:bg-accent-blue-hover"
                      : ""
                  }
                  onClick={() => {
                    setTipPercent(p)
                    setCustomTip("")
                  }}
                >
                  {p}%
                </Button>
              ))}
            </div>
            <div className="space-y-1">
              <Label htmlFor="custom-tip" className="text-muted-foreground text-xs">
                Custom %
              </Label>
              <Input
                id="custom-tip"
                inputMode="decimal"
                value={customTip}
                onChange={(e) => setCustomTip(e.target.value)}
                placeholder="Custom"
                className="bg-background border-border max-w-xs font-mono"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="people">People</Label>
            <Input
              id="people"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              value={peopleRaw}
              onChange={(e) => {
                const next = e.target.value
                if (next === "") {
                  setPeopleRaw("")
                  return
                }
                if (/^\d+$/.test(next)) setPeopleRaw(next)
              }}
              onBlur={() => {
                const n = parseInt(peopleRaw, 10)
                if (peopleRaw === "" || Number.isNaN(n) || n < 1) {
                  setPeopleRaw("1")
                }
              }}
              className="bg-background border-border max-w-xs font-mono"
            />
          </div>
        </CardContent>
      </Card>
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Totals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-lg">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Tip total</span>
            <span className="font-mono font-semibold">{fmt(tipTotal)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Total with tip</span>
            <span className="font-mono font-semibold">{fmt(totalWithTip)}</span>
          </div>
          <div className="border-border border-t pt-3">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Tip per person</span>
              <span className="font-mono font-semibold">{fmt(perPersonTip)}</span>
            </div>
            <div className="mt-2 flex justify-between gap-4">
              <span className="text-muted-foreground">Total per person</span>
              <span className="text-foreground font-mono text-xl font-bold">
                {fmt(perPersonTotal)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
