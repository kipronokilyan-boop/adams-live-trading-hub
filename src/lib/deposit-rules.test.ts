
import { depositInput as minDepositInput, DEPOSIT_NETWORKS } from './deposit-rules';
describe('minimum deposit', () => {
  const id = '00000000-0000-4000-8000-000000000000';
  for (const { code: currency } of DEPOSIT_NETWORKS) {
    it(`rejects $49.99 on ${currency}`, () => expect(minDepositInput.safeParse({ currency, amount: '49.99', requestId: id }).success).toBe(false));
    it(`accepts $50 on ${currency}`, () => expect(minDepositInput.safeParse({ currency, amount: '50', requestId: id }).success).toBe(true));
  }
});
