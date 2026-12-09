/**
 * Shared series builders used by every investment and loan calculator
 * (PRD §12 "Shared building blocks").
 *
 * Convention: all series are computed at full floating precision internally;
 * round only at the display edge (see rounding.ts).
 */

export interface GrowthPoint {
  period: number; // 1-based period index (month or year depending on caller)
  invested: number;
  balance: number;
}

/**
 * Year-by-year growth of a lump sum.
 * @param principal starting amount
 * @param annualRate  annual rate as a fraction (0.12 = 12%)
 * @param years       number of years, integer >= 1
 */
export function growthSeries(principal: number, annualRate: number, years: number): GrowthPoint[] {
  const points: GrowthPoint[] = [];
  for (let t = 1; t <= years; t++) {
    const balance = principal * (1 + annualRate) ** t;
    points.push({ period: t, invested: principal, balance });
  }
  return points;
}

export interface AmortisationRow {
  month: number; // 1-based
  openingBalance: number;
  interest: number;
  principal: number;
  closingBalance: number;
}

/**
 * Classic equal-EMI amortisation schedule (PRD §6.2).
 * Each row: interest = openingBalance * monthlyRate; principal = emi - interest.
 * @param principal loan amount
 * @param monthlyRate  annual rate/100/12 as a fraction
 * @param months       tenure in months
 * @param extraMonthly optional extra repayment per month (prepayment variant)
 */
export function amortise(
  principal: number,
  monthlyRate: number,
  months: number,
  extraMonthly = 0,
): AmortisationRow[] {
  const r = monthlyRate;
  const emi =
    r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const rows: AmortisationRow[] = [];
  let balance = principal;
  for (let m = 1; m <= months && balance > 0.005; m++) {
    const interest = balance * r;
    let payPrincipal = emi + extraMonthly - interest;
    if (m === months || payPrincipal >= balance) payPrincipal = balance; // final payoff
    balance -= payPrincipal;
    rows.push({
      month: m,
      openingBalance: rows.length ? rows[rows.length - 1].closingBalance : principal,
      interest,
      principal: payPrincipal,
      closingBalance: balance,
    });
  }
  return rows;
}
