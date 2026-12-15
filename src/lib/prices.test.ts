import { describe, expect, it } from 'vitest';
import { calculatorText } from '../content/calculator';
import { priceCategories } from '../content/prices';
import { estimateTotal, monthlyPayment, normalizeQuery } from './prices';

describe('estimateTotal', () => {
  it('sums price × qty and treats free items as 0', () => {
    expect(
      estimateTotal([
        { price: 3000, qty: 2 },
        { price: null, qty: 4 },
        { price: 12500, qty: 1 },
      ]),
    ).toBe(18500);
  });
  it('is 0 for an empty estimate', () => {
    expect(estimateTotal([])).toBe(0);
  });
});

describe('monthlyPayment', () => {
  it('splits the total evenly', () => {
    expect(monthlyPayment(60000, 6)).toBe(10000);
    expect(monthlyPayment(60000, 12)).toBe(5000);
  });
  it('is null when paying at once or nothing to pay', () => {
    expect(monthlyPayment(60000, 1)).toBeNull();
    expect(monthlyPayment(0, 6)).toBeNull();
  });
  it('covers every installment option from content', () => {
    for (const m of calculatorText.months) expect(monthlyPayment(1200, m)).toBeCloseTo(1200 / m);
  });
});

describe('normalizeQuery', () => {
  it('lowercases, maps ё to е and trims', () => {
    expect(normalizeQuery('  Удаление Зуба Мудрости ')).toBe('удаление зуба мудрости');
    expect(normalizeQuery('Чёрный')).toBe('черный');
  });
});

describe('price list content', () => {
  it('has unique category ids and valid prices', () => {
    const ids = priceCategories.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of priceCategories.flatMap((c) => c.items)) {
      expect(item.name.trim()).not.toBe('');
      if (item.price !== null) expect(Number.isInteger(item.price) && item.price >= 0).toBe(true);
    }
  });
});
