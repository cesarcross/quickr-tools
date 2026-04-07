export type YearData = {
  year: number
  invested: number
  total: number
}

export function projectCompoundInterest(
  principal: number,
  monthlyContribution: number,
  annualRatePercent: number,
  years: number,
  compounding: "monthly" | "annual",
): YearData[] {
  const r = annualRatePercent / 100
  const out: YearData[] = []
  if (years < 1 || principal < 0 || monthlyContribution < 0) return out

  if (compounding === "monthly") {
    const rm = r / 12
    let balance = principal
    let invested = principal
    const totalMonths = years * 12
    for (let m = 1; m <= totalMonths; m++) {
      balance = balance * (1 + rm) + monthlyContribution
      invested += monthlyContribution
      if (m % 12 === 0) {
        out.push({
          year: m / 12,
          invested,
          total: balance,
        })
      }
    }
    return out
  }

  let balance = principal
  let invested = principal
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance += monthlyContribution
      invested += monthlyContribution
    }
    balance *= 1 + r
    out.push({
      year: y,
      invested,
      total: balance,
    })
  }
  return out
}
