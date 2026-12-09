import Decimal from 'decimal.js';
import { validateInt, validateNumber } from './validate.js';
import { roundToWholeRupees } from './rounding.js';

export interface SipInput {
  monthlyAmount: number;
  annualRatePercent: number;
  years: number;
  timing?: 'start' | 'end'; // start = beginning of month, end = end of month (default)
}

export interface SipYearRow {
  year: number;
  invested: number;
  balance: number;
}

export interface SipResult {
  ok: true;
  invested: number;
  returns: number;
  finalValue: number;
  yearTable: SipYearRow[];
  assumptions: {
    timing: 'start' | 'end';
    compounding: 'monthly';
    rounding: 'whole-rupees on display';
  };
}

/**
 * SIP future value (PRD §6.1 #1).
 * r = annualRate/12; n = years*12.
 * End of month: FV = P * ((1+r)^n - 1) / r
 * Start of month: multiply by (1+r).
 * r = 0: FV = P * n.
 *
 * Uses decimal.js (PRD §7.2) so results stay drift-free.
 */
export function calculateSip(
  input: SipInput,
): SipResult | { ok: false; error: import('./errors.js').EngineError } {
  const timing = input.timing ?? 'end';
  const amt = validateNumber(input.monthlyAmount, {
    field: 'monthlyAmount',
    label: 'Monthly amount',
    min: 100,
    max: 1000000,
  });
  if (!amt.ok) return amt;
  const rate = validateNumber(input.annualRatePercent, {
    field: 'annualRatePercent',
    label: 'Expected return rate',
    min: 0,
    max: 30,
  });
  if (!rate.ok) return rate;
  const yrs = validateInt(input.years, { field: 'years', label: 'Years', min: 1, max: 40 });
  if (!yrs.ok) return yrs;

  const P = new Decimal(amt.value);
  const r = new Decimal(rate.value).div(1200);
  const n = yrs.value * 12;

  let fv: Decimal;
  if (r.isZero()) {
    fv = P.times(n);
  } else {
    fv = P.mul(r.plus(1).pow(n).sub(1)).div(r);
    if (timing === 'start') fv = fv.mul(r.plus(1));
  }

  const finalValue = roundToWholeRupees(fv.toNumber());
  const invested = amt.value * n;

  // Year-wise table (cumulative, end of each year) for the breakdown view.
  const oneYear = new Decimal(12);
  const yearTable: SipYearRow[] = [];
  for (let t = 1; t <= yrs.value; t++) {
    let balance: Decimal;
    if (r.isZero()) {
      balance = P.times(oneYear.times(t));
    } else {
      balance = P.mul(r.plus(1).pow(oneYear.times(t).toNumber()).sub(1)).div(r);
      if (timing === 'start') balance = balance.mul(r.plus(1));
    }
    yearTable.push({
      year: t,
      invested: amt.value * oneYear.times(t).toNumber(),
      balance: balance.toNumber(),
    });
  }

  return {
    ok: true,
    invested,
    returns: finalValue - invested,
    finalValue,
    yearTable,
    assumptions: { timing, compounding: 'monthly', rounding: 'whole-rupees on display' },
  };
}
