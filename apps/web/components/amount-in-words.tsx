/** Indian financial word form: lakh/crore for readable headline amounts. */
export function amountInWords(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 10000000) return `${sign}₹${trim(abs / 10000000)} Crore`;
  if (abs >= 100000) return `${sign}₹${trim(abs / 100000)} Lakh`;
  if (abs >= 1000) return `${sign}₹${trim(abs / 1000)} Thousand`;
  return `${sign}₹${Math.round(abs)}`;
}

function trim(value: number): string {
  return value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2).replace(/\.0+$|(?<=\.[0-9])0+$/, '');
}

export function AmountInWords({ value }: { value: number }) {
  return <p className="text-sm text-text-secondary">{amountInWords(value)}</p>;
}
