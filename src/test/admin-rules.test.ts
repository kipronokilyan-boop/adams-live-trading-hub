import { describe, it, expect } from 'vitest';
import { requireAdminRole, reviewInput, creditInput, requireUncreditedPayment, requireMatchingPayment } from '../lib/admin-rules';

describe('Administrator permissions', () => {
  it('denies ordinary users', () => { expect(() => requireAdminRole(false)).toThrow('Administrator access required.'); });
  it('allows verified administrators', () => { expect(() => requireAdminRole(true)).not.toThrow(); });
  it('does not allow approval to mark a withdrawal paid', () => {
    expect(reviewInput.safeParse({ id: '3b2c1f5e-fbce-49f4-ac08-cb1227320906', decision: 'paid', note: 'Reviewed' }).success).toBe(false);
  });
});

describe('Verified payment credits', () => {
  const deposit = { id: 'deposit-1', user_id: 'owner-1', payment_id: '123', pay_currency: 'btc', requested_usd: 250, pay_amount: 0.01 };
  const payment = { payment_id: '123', order_id: 'deposit-1', pay_currency: 'btc', price_currency: 'usd', price_amount: 250, pay_amount: 0.01 };
  it('requires a review reason', () => {
    expect(creditInput.safeParse({ userId: '3b2c1f5e-fbce-49f4-ac08-cb1227320906', paymentId: '123', note: '' }).success).toBe(false);
  });
  it('rejects a different account owner', () => { expect(() => requireMatchingPayment(payment, deposit, 'owner-2')).toThrow(); });
  it('rejects a different payment amount', () => { expect(() => requireMatchingPayment({ ...payment, price_amount: 1000 }, deposit, 'owner-1')).toThrow(); });
  it('rejects a different order', () => { expect(() => requireMatchingPayment({ ...payment, order_id: 'another' }, deposit, 'owner-1')).toThrow(); });
  it('rejects a different network', () => { expect(() => requireMatchingPayment({ ...payment, pay_currency: 'usdterc20' }, deposit, 'owner-1')).toThrow(); });
  it('accepts only matching payment details', () => { expect(() => requireMatchingPayment(payment, deposit, 'owner-1')).not.toThrow(); });
  it('requires a real payment reference', () => {
    expect(creditInput.safeParse({ userId: '3b2c1f5e-fbce-49f4-ac08-cb1227320906', paymentId: 'invented', note: 'Payment review' }).success).toBe(false);
  });
  it('rejects unpaid payments', () => { expect(() => requireUncreditedPayment('waiting', 0)).toThrow(); });
  it('rejects duplicate credits', () => { expect(() => requireUncreditedPayment('finished', 250)).toThrow('already been credited'); });
  it('accepts finished uncredited payments', () => { expect(() => requireUncreditedPayment('finished', 0)).not.toThrow(); });
});