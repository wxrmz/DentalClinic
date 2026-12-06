import { describe, expect, it } from 'vitest';
import { calculatorText } from '../content/calculator';
import { formatRub, plural, priceLabel } from './format';

const flat = (s: string) => s.replace(/\s/g, ' ');

describe('formatRub', () => {
  it('groups thousands and rounds', () => {
    expect(flat(formatRub(12500))).toBe('12 500 ₽');
    expect(flat(formatRub(1999.6))).toBe('2 000 ₽');
    expect(flat(formatRub(0))).toBe('0 ₽');
  });
});

describe('priceLabel', () => {
  it('multiplies by quantity', () => {
    expect(flat(priceLabel({ price: 3000, from: false }, 3))).toBe('9 000 ₽');
  });
  it('prefixes "from" prices', () => {
    expect(flat(priceLabel({ price: 3000, from: true }))).toBe(`${calculatorText.from} 3 000 ₽`);
  });
  it('shows free for null price', () => {
    expect(priceLabel({ price: null, from: false }, 5)).toBe(calculatorText.free);
  });
});

describe('plural', () => {
  const forms: [string, string, string] = ['услуга', 'услуги', 'услуг'];
  it.each([
    [1, 'услуга'],
    [21, 'услуга'],
    [2, 'услуги'],
    [4, 'услуги'],
    [22, 'услуги'],
    [5, 'услуг'],
    [0, 'услуг'],
    [11, 'услуг'],
    [12, 'услуг'],
    [14, 'услуг'],
    [111, 'услуг'],
    [112, 'услуг'],
  ])('%i → %s', (n, word) => {
    expect(plural(n, forms)).toBe(word);
  });
});
