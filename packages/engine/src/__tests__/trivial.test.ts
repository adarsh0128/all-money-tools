import { expect, test } from 'vitest';

// Stage 1 gate: the engine package must be able to run at least one trivial
// test. This file exists to prove the test runner is wired up; it is replaced
// by the real golden test suite in Stage 3.
test('engine runs a trivial test', () => {
  expect(1 + 1).toBe(2);
});
