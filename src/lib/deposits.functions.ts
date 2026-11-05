import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { depositInput } from './deposit-rules';

export const getWallet = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const [deposits, ledger] = await Promise.all([
    context.supabase.from('crypto_deposits').select('*').eq('user_id', context.userId).order('created_at', { ascending: false }),
    context.supabase.from('wallet_ledger').select('amount_usd').eq('user_id', context.userId),
  ]);
  if (deposits.error || ledger.error) throw new Error('Unable to load wallet.');
  return { deposits: deposits.data ?? [], balance: (ledger.data ?? []).reduce((s, r) => s + Number(r.amount_usd), 0) };
});

export const createDeposit = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: z.infer<typeof depositInput>) => depositInput.parse(input))
  .handler(async ({ data, context }) => {
    try {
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
          ipn_callback_url: 'https://gainwise-fx-brand-hub.lovable.app/api/public/nowpayments-ipn',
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
    const { data: deposit, error } = await context.supabase.from('crypto_deposits').select('payment_id').eq('id', data.id).eq('user_id', context.userId).single();
    if (error || !deposit?.payment_id) return { error: 'Payment not found.' };
    try {
      const { reconcilePayment } = await import('./nowpayments.server');
      await reconcilePayment(deposit.payment_id);
      return { error: null };
    } catch (error) { return { error: error instanceof Error ? error.message : 'Unable to refresh payment.' }; }
  });