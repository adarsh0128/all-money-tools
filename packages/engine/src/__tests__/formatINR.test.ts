import { expect, test } from 'vitest';
import { formatINR } from '../rounding.js';

test('formats rupees with Indian digit grouping', () => {
  expect(formatINR(1234567)).toBe('₹12,34,567');
  expect(formatINR(12345)).toBe('₹12,345');
  expect(formatINR(100000000)).toBe('₹10,00,00,000');
  expect(formatINR(-999)).toBe('-₹999');
});
