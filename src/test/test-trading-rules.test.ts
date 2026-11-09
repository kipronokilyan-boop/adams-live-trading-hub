import { describe, expect, it } from 'vitest';
import { ACCOUNT_TEST_MODE, testPnl, testLimitReason } from '@/lib/test-trading-rules';
describe('account-only testing', () => {
  it('keeps live money disabled during tests', () => { expect(ACCOUNT_TEST_MODE).toBe(false); });
  it('updates the $1,000 test balance for gains and losses with fees', () => {
    expect(1000 + testPnl(100, 100, 110)).toBe(1009.79);
    expect(1000 + testPnl(100, 100, 90)).toBe(989.81);
  });
  it('stops at take profit', () => { expect(testLimitReason(50, 50, 10)).toBe('Take Profit Reached'); expect(testLimitReason(49, 50, 10)).toBe(null); });
  it('stops at stop loss', () => { expect(testLimitReason(-10, 50, 10)).toBe('Stop Loss Reached'); expect(testLimitReason(-9, 50, 10)).toBe(null); });
});