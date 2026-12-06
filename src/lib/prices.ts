type Line = { price: number | null; qty: number };

export const estimateTotal = (lines: readonly Line[]) => lines.reduce((sum, l) => sum + (l.price ?? 0) * l.qty, 0);

export const monthlyPayment = (total: number, months: number) => (months > 1 && total > 0 ? total / months : null);

export const normalizeQuery = (s: string) => s.toLowerCase().replace(/ё/g, 'е').trim();
