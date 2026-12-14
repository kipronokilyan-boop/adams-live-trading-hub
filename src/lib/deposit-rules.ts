import { z } from 'zod';

export const DEPOSIT_NETWORKS = [
  { code: 'btc', label: 'Bitcoin', network: 'Bitcoin', coin: 'BTC' },
  { code: 'usdttrc20', label: 'USDT TRC20', network: 'TRC20', coin: 'USDT' },
  { code: 'usdterc20', label: 'USDT ERC20', network: 'ERC20', coin: 'USDT' },
] as const;
export const MIN_DEPOSIT_USD = 50;
export const depositInput = z.object({
  currency: z.enum(['btc', 'usdttrc20', 'usdterc20']),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/).refine((v) => Number(v) >= MIN_DEPOSIT_USD && Number(v) <= 9999999999999999, `Minimum deposit is $${MIN_DEPOSIT_USD}.`),
  requestId: z.string().uuid(),
});

export function canonicalJson(value: unknown): string {
  function sort(v: unknown): unknown {
    // Match the provider's recursive sortObject recipe, including its handling
    // of object-valued arrays; do not substitute a different JSON standard.
    if (v !== null && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort((v as Record<string, unknown>)[k])]));
    return v;
  }
  return JSON.stringify(sort(value));
}

// Never credit pending, underpaid or unverified amounts. Overpayments are capped
// at the requested USD amount; extra funds require reconciliation.
export function settledCredit(status: string, requested: number, expected: number, paid: number): number {
  if (status !== 'finished' || ![requested, expected, paid].every(Number.isFinite) || requested <= 0 || expected <= 0 || paid < expected) return 0;
  return Math.round(requested * 100) / 100;
}

export const statusLabel = (status: string) => ({ creating: 'Creating payment', waiting: 'Awaiting payment', confirming: 'Confirming', confirmed: 'Confirmed · settling', sending: 'Settling', finished: 'Completed', partially_paid: 'Partially paid', expired: 'Expired', failed: 'Failed', refunded: 'Refunded', review: 'Under review' }[status] ?? status);