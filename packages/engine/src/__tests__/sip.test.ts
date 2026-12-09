import { expect, test } from 'vitest';
import { calculateSip } from '../sip.js';

// Golden value: ₹5,000/mo, 12% p.a., 15 years, end of month.
// FV = 5000 * ((1.01)^180 - 1) / 0.01 = 5000 * 4.995802 / 0.01 ≈ 24,97,901.
// (Verify the exact figure in a spreadsheet before launch, per PRD §12.)
test('SIP golden value (defaults, end of month)', () => {
  const res = calculateSip({ monthlyAmount: 5000, annualRatePercent: 12, years: 15 });
  expect(res.ok).toBe(true);
  if (res.ok) {
    expect(res.invested).toBe(900000);
    expect(res.finalValue).toBeGreaterThanOrEqual(2497800);
    expect(res.finalValue).toBeLessThanOrEqual(2498100);
  }
});

test('SIP start-of-month exceeds end-of-month', () => {
  const end = calculateSip({
    monthlyAmount: 5000,
    annualRatePercent: 12,
    years: 15,
    timing: 'end',
  });
  const start = calculateSip({
    monthlyAmount: 5000,
    annualRatePercent: 12,
    years: 15,
    timing: 'start',
  });
  expect(end.ok && start.ok).toBe(true);
  if (end.ok && start.ok) expect(start.finalValue).toBeGreaterThan(end.finalValue);
});

test('SIP rejects invalid inputs with a clear error', () => {
  expect(calculateSip({ monthlyAmount: 50, annualRatePercent: 12, years: 15 }).ok).toBe(false);
  expect(calculateSip({ monthlyAmount: 5000, annualRatePercent: 40, years: 15 }).ok).toBe(false);
  expect(calculateSip({ monthlyAmount: 5000, annualRatePercent: 12, years: 0 }).ok).toBe(false);
});
