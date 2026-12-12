const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

/** Stripe charges in USD, so every price in the UI is shown in USD. */
export function formatPrice(value: string | number): string {
  const n = typeof value === 'number' ? value : parseFloat(value);
  return money.format(Number.isFinite(n) ? n : 0);
}

/** Squad-number style label, e.g. 7 -> "07". */
export function squadNumber(id: number): string {
  return String(id).padStart(2, '0');
}
