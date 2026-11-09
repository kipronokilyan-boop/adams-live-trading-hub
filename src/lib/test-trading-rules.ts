export const ACCOUNT_TEST_MODE = false;
export const TEST_FEE = 0.001;
export function testPnl(stake: number, entry: number, price: number) {
  return Math.round(Math.max(-stake, stake * (price / entry) * (1 - TEST_FEE) - stake * (1 + TEST_FEE)) * 100) / 100;
}
export function testLimitReason(pnl: number, tp: number | null, sl: number | null) {
  if (tp !== null && pnl >= tp) return 'Take Profit Reached';
  if (sl !== null && pnl <= -sl) return 'Stop Loss Reached';
  return null;
}