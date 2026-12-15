import { describe, expect, it } from 'vitest';
import { isOpenAt } from './hours';

const msk = (h: number, m = 0) => new Date(Date.UTC(2026, 0, 15, h - 3, m));
const hours = [9, 21] as const;

describe('isOpenAt (Moscow time)', () => {
  it('is closed just before opening and open at opening', () => {
    expect(isOpenAt(msk(8, 59), hours)).toBe(false);
    expect(isOpenAt(msk(9, 0), hours)).toBe(true);
  });
  it('is open until closing and closed at closing', () => {
    expect(isOpenAt(msk(20, 59), hours)).toBe(true);
    expect(isOpenAt(msk(21, 0), hours)).toBe(false);
  });
  it('is closed at midnight', () => {
    expect(isOpenAt(msk(24, 0), hours)).toBe(false);
  });
  it('uses Moscow time regardless of the visitor time zone', () => {
    expect(isOpenAt(new Date('2026-01-15T07:00:00Z'), hours)).toBe(true);
    expect(isOpenAt(new Date('2026-01-15T05:00:00Z'), hours)).toBe(false);
  });
});
