export type CompoundChartPoint = {
  /** Time elapsed in years from the start (e.g. 0.25 = 3 months) */
  t: number
  invested: number
  total: number
}

export function projectCompoundInterest(
  principal: number,
  monthlyContribution: number,
  annualRatePercent: number,
  years: number,
  compounding: "monthly" | "annual",
): CompoundChartPoint[] {
  const r = annualRatePercent / 100
  const out: CompoundChartPoint[] = []
  if (years < 1 || principal < 0 || monthlyContribution < 0) return out

  if (compounding === "monthly") {
    const rm = r / 12
    let balance = principal
    let invested = principal
    const totalMonths = years * 12
    for (let m = 1; m <= totalMonths; m++) {
      balance = balance * (1 + rm) + monthlyContribution
      invested += monthlyContribution
      out.push({
        t: m / 12,
        invested,
        total: balance,
      })
    }
    return out
  }

  out.push({
    t: 0,
    invested: principal,
    total: principal,
  })

  let balance = principal
  let invested = principal
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance += monthlyContribution
      invested += monthlyContribution
    }
    balance *= 1 + r
    out.push({
      t: y,
      invested,
      total: balance,
    })
  }
  return out
}
