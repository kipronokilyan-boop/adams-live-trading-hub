import { describe, it, expect } from 'vitest';
import { requireAdminRole, reviewInput, creditInput, requireUncreditedPayment } from '../lib/admin-rules';

describe('Administrator permissions', () => {
  it('denies ordinary users', () => { expect(() => requireAdminRole(false)).toThrow('Administrator access required.'); });
  it('allows verified administrators', () => { expect(() => requireAdminRole(true)).not.toThrow(); });
  it('does not allow approval to mark a withdrawal paid', () => {
    expect(reviewInput.safeParse({ id: '3b2c1f5e-fbce-49f4-ac08-cb1227320906', decision: 'paid', note: 'Reviewed' }).success).toBe(false);
  });
});

describe('Verified payment credits', () => {
  it('requires a real payment reference', () => {
    expect(creditInput.safeParse({ userId: '3b2c1f5e-fbce-49f4-ac08-cb1227320906', paymentId: 'invented', note: 'Payment review' }).success).toBe(false);
  });
  it('rejects unpaid payments', () => { expect(() => requireUncreditedPayment('waiting', 0)).toThrow(); });
  it('rejects duplicate credits', () => { expect(() => requireUncreditedPayment('finished', 250)).toThrow('already been credited'); });
  it('accepts finished uncredited payments', () => { expect(() => requireUncreditedPayment('finished', 0)).not.toThrow(); });
});