
import { depositInput as minDepositInput } from './deposit-rules';
describe('minimum deposit', () => {
  const id = '00000000-0000-4000-8000-000000000000';
  it('rejects $249.99', () => expect(minDepositInput.safeParse({ currency: 'btc', amount: '249.99', requestId: id }).success).toBe(false));
  it('accepts $250', () => expect(minDepositInput.safeParse({ currency: 'btc', amount: '250', requestId: id }).success).toBe(true));
});
