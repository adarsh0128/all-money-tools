/**
 * Rounding rule (PRD §12 task 2): calculate at full precision; round only
 * for display. These helpers round for display. Money is rounded to whole
 * rupees; percentages keep 1–2 decimals.
 */
export function roundToWholeRupees(value: number): number {
  return Math.round(value);
}

export function roundPercent(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/** Display a rupee amount with Indian digit grouping: 1234567 -> "12,34,567". */
export function formatINR(value: number): string {
  const rounded = roundToWholeRupees(value);
  const sign = rounded < 0 ? '-' : '';
  const abs = Math.abs(rounded).toString();
  if (abs.length <= 3) return `${sign}₹${abs}`;
  const last3 = abs.slice(-3);
  const rest = abs.slice(0, -3);
  const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${sign}₹${grouped},${last3}`;
}
