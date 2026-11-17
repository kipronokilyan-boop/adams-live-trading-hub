import { describe, it, expect } from 'vitest';
import { requireAdminRole, reviewInput } from '../lib/admin-rules';

describe('Administrator permissions', () => {
  it('denies ordinary users', () => { expect(() => requireAdminRole(false)).toThrow('Administrator access required.'); });
  it('allows verified administrators', () => { expect(() => requireAdminRole(true)).not.toThrow(); });
  it('does not allow approval to mark a withdrawal paid', () => {
    expect(reviewInput.safeParse({ id: '3b2c1f5e-fbce-49f4-ac08-cb1227320906', decision: 'paid', note: 'Reviewed' }).success).toBe(false);
  });
});