import { describe, expect, it } from 'vitest';
import { canonicalJson, depositInput, DEPOSIT_NETWORKS, settledCredit } from '@/lib/deposit-rules';

describe('NOWPayments deposits', () => {
  it('supports Bitcoin, USDT TRC20 and USDT ERC20', () => {
    expect(DEPOSIT_NETWORKS.map((n) => n.code)).toEqual(['btc', 'usdttrc20', 'usdterc20']);
    expect(depositInput.safeParse({ currency: 'eth', amount: '100', requestId: '00000000-0000-4000-8000-000000000001' }).success).toBe(false);
  });
  it('rejects nonpositive and fractional cent amounts', () => {
    for (const amount of ['0', '-1', '1.001', 'NaN']) expect(depositInput.safeParse({ currency: 'btc', amount, requestId: '00000000-0000-4000-8000-000000000001' }).success).toBe(false);
  });
  it('credits only fully paid final payments', () => {
    expect(settledCredit('finished', 100, 1, 1)).toBe(100);
    for (const s of ['waiting','confirming','confirmed','sending','partially_paid','failed']) expect(settledCredit(s, 100, 1, 1)).toBe(0);
    expect(settledCredit('finished', 100, 1, 0.99)).toBe(0);
    expect(settledCredit('finished', 100, 1, 2)).toBe(100);
  });
  it('sorts nested webhook keys consistently', () => {
    expect(canonicalJson({ z: 1, a: { y: 2, b: 3 } })).toBe('{"a":{"b":3,"y":2},"z":1}');
  });
});