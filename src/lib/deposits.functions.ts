import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { depositInput } from './deposit-rules';
import { ACCOUNT_TEST_MODE } from './test-trading-rules';

/** Unpaid deposit requests show as failed after 24 hours. */
export const DEPOSIT_TIMEOUT_MS = 24 * 60 * 60 * 1000;

export const getWallet = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: testAccount, error: testError } = await context.supabase.from('trading_test_accounts').select('*').eq('user_id', context.userId).maybeSingle();
  if (testError) throw new Error('Unable to load account.');
  let priceError = '';
  if (testAccount) {
    try { const { updateTestSession } = await import('./test-trading.server'); await updateTestSession(context.userId); }
    catch (error) { priceError = error instanceof Error ? error.message : 'Market feed unavailable.'; }
  }
  const [deposits, ledger, withdrawals] = await Promise.all([
    context.supabase.from('crypto_deposits').select('*').eq('user_id', context.userId).order('created_at', { ascending: false }),
    context.supabase.from('wallet_ledger').select('amount_usd').eq('user_id', context.userId),
    context.supabase.from('withdrawal_requests').select('*').eq('user_id', context.userId).order('created_at', { ascending: false }),
  ]);
  if (deposits.error || ledger.error || withdrawals.error) throw new Error('Unable to load wallet.');
  const credited = (ledger.data ?? []).reduce((s, r) => s + Number(r.amount_usd), 0);
  const held = (withdrawals.data ?? []).filter((w) => w.status !== 'rejected').reduce((s, w) => s + Number(w.amount_usd), 0);
  const now = Date.now();
  const STALE = ['waiting', 'creating'];
  const shown = (deposits.data ?? []).map((d) => STALE.includes(d.status) && now - Date.parse(d.created_at) > DEPOSIT_TIMEOUT_MS ? { ...d, status: 'failed' } : d);
  const [account, sessions] = await Promise.all([
    context.supabase.from('trading_test_accounts').select('*').eq('user_id', context.userId).maybeSingle(),
    context.supabase.from('trading_test_sessions').select('*').eq('user_id', context.userId).order('created_at', { ascending: false }),
  ]);
  if (account.error || sessions.error) throw new Error('Unable to load test balance.');
  const trades = sessions.data ?? [];
  const activeSession = trades.find((s) => s.status !== 'Stopped') ?? null;
  const testPnl = trades.reduce((sum, s) => sum + Number(s.pnl), 0);
  const testBalance = account.data ? Number(account.data.balance_usd) + Number(activeSession?.pnl ?? 0) : null;
  return { deposits: shown, withdrawals: withdrawals.data ?? [], deposited: credited, withdrawn: held, balance: testBalance ?? Math.round((credited - held) * 100) / 100, testMode: ACCOUNT_TEST_MODE, testEnabled: !!account.data, testPnl, testSessions: trades, activeSession, priceError, settledBalance: account.data ? Number(account.data.balance_usd) : credited - held };
});

export const createDeposit = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: z.infer<typeof depositInput>) => depositInput.parse(input))
  .handler(async ({ data, context }) => {
    try {
      if (ACCOUNT_TEST_MODE) throw new Error('Deposits are disabled during account testing.');
      if (!process.env['NOWPAYMENTS_IPN_SECRET']) throw new Error('Payment notifications are not configured yet.');
      const { nowpayments, paymentSchema } = await import('./nowpayments.server');
      const coins = z.object({ currencies: z.array(z.string()) }).parse(await nowpayments('currencies'));
      if (!coins.currencies.includes(data.currency)) throw new Error('This deposit network is currently unavailable.');
      const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
      const { data: existing } = await context.supabase.from('crypto_deposits').select('*').eq('id', data.requestId).eq('user_id', context.userId).maybeSingle();
      if (existing) {
        if (existing.payment_id) return { deposit: existing, error: null };
        return { deposit: null, error: existing.creation_error ?? 'This payment request is being processed. Check your wallet history.' };
      }
      const { error: insertError } = await supabaseAdmin.from('crypto_deposits').insert({ id: data.requestId, user_id: context.userId, pay_currency: data.currency, requested_usd: Number(data.amount) });
      if (insertError) throw new Error('Could not create deposit request.');
      try {
        const p = paymentSchema.parse(await nowpayments('payment', {
          price_amount: Number(data.amount), price_currency: 'usd', pay_currency: data.currency,
          order_id: data.requestId, order_description: 'NovexTrade account deposit',
          ipn_callback_url: 'https://novextrader.org/api/public/nowpayments-ipn',
          is_fixed_rate: false, is_fee_paid_by_user: false,
        }));
        if (!p.pay_address || p.payin_extra_id || p.pay_currency !== data.currency || p.price_currency !== 'usd' || p.price_amount !== Number(data.amount) || p.pay_amount <= 0) throw new Error('Payment instructions need merchant review.');
        const { data: deposit, error: saveError } = await supabaseAdmin.from('crypto_deposits').update({ payment_id: p.payment_id, pay_address: p.pay_address, pay_amount: p.pay_amount, status: p.payment_status, expires_at: p.expiration_estimate_date ?? null }).eq('id', data.requestId).eq('user_id', context.userId).select().single();
        if (saveError || !deposit) throw new Error('Unable to save payment instructions. Contact support before sending funds.');
        return { deposit, error: null };
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unable to create payment.';
        await supabaseAdmin.from('crypto_deposits').update({ status: 'failed', creation_error: message }).eq('id', data.requestId).eq('user_id', context.userId);
        throw error;
      }
    } catch (error) { return { deposit: null, error: error instanceof Error ? error.message : 'Unable to create payment.' }; }
  });

export const refreshDeposit = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    if (ACCOUNT_TEST_MODE) return { error: 'Payment checks are disabled during account testing.' };
    const { data: deposit, error } = await context.supabase.from('crypto_deposits').select('payment_id').eq('id', data.id).eq('user_id', context.userId).single();
    if (error || !deposit?.payment_id) return { error: 'Payment not found.' };
    try {
      const { reconcilePayment } = await import('./nowpayments.server');
      await reconcilePayment(deposit.payment_id);
      return { error: null };
    } catch (error) { return { error: error instanceof Error ? error.message : 'Unable to refresh payment.' }; }
  });

export const withdrawInput = z.object({
  network: z.enum(['btc', 'usdttrc20', 'usdterc20']),
  address: z.string().trim(),
  amount: z.coerce.number().min(10, 'Minimum withdrawal is $10').max(1000000),
}).superRefine((v, ctx) => {
  const ok = v.network === 'btc' ? /^(bc1[a-z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/.test(v.address)
    : v.network === 'usdttrc20' ? /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(v.address) : /^0x[a-fA-F0-9]{40}$/.test(v.address);
  if (!ok) ctx.addIssue({ code: 'custom', path: ['address'], message: 'This address does not match the selected network.' });
});

export const requestWithdrawal = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: z.input<typeof withdrawInput>) => withdrawInput.parse(input))
  .handler(async ({ data, context }) => {
    if (ACCOUNT_TEST_MODE) return { id: null, error: 'Withdrawals are disabled during account testing.' };
    const { data: id, error } = await context.supabase.rpc('request_withdrawal', { p_network: data.network, p_address: data.address, p_amount: data.amount });
    if (error) return { id: null, error: error.message.includes('Insufficient') ? 'Insufficient balance.' : 'Unable to submit withdrawal.' };
    return { id: id as string, error: null };
  });
