import { describe, expect, it } from 'vitest';
import { canonicalJson, depositInput, DEPOSIT_NETWORKS, settledCredit } from '@/lib/deposit-rules';
import { readFileSync } from 'node:fs';
import { verifyIpn } from '@/lib/nowpayments.server';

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
  it('rejects missing or forged payment signatures', async () => {
    expect(await verifyIpn({ payment_id: 123 }, null, 'unit-test-only')).toBe(false);
    expect(await verifyIpn({ payment_id: 123 }, '0'.repeat(128), 'unit-test-only')).toBe(false);
  });
  it('prevents customer credit writes and duplicate deposit credits', () => {
    const sql = readFileSync('drizzle/migrations/0001_create_crypto_deposits.sql', 'utf8');
    expect(sql).toContain('deposit_id uuid UNIQUE NOT NULL');
    expect(sql).toContain('FOR UPDATE;');
    expect(sql).toContain('ON CONFLICT (deposit_id) DO NOTHING');
    expect(sql).toContain('REVOKE ALL ON FUNCTION public.apply_deposit_status(text,text,numeric) FROM PUBLIC, anon, authenticated');
    expect(sql).not.toMatch(/GRANT (ALL|INSERT|UPDATE).*TO authenticated/);
  });
});
import { withdrawInput } from '@/lib/deposits.functions';
describe('withdrawal rules', () => {
  it('rejects amounts under $10', () => { expect(withdrawInput.safeParse({ network: 'usdttrc20', address: 'TUBs1234567890123456789012345WAjf', amount: 5 }).success).toBe(false); });
  it('rejects an ERC20 address on TRC20', () => { expect(withdrawInput.safeParse({ network: 'usdttrc20', address: '0x' + 'a'.repeat(40), amount: 50 }).success).toBe(false); });
  it('accepts a valid ERC20 address', () => { expect(withdrawInput.safeParse({ network: 'usdterc20', address: '0x' + 'a'.repeat(40), amount: 50 }).success).toBe(true); });
});
