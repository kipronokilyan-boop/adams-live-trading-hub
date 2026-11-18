import { z } from 'zod';
import { canonicalJson, settledCredit } from './deposit-rules';
import { ACCOUNT_TEST_MODE } from './test-trading-rules';
import { requireMatchingPayment, requireUncreditedPayment } from './admin-rules';

const numeric = z.union([z.number(), z.string()]).transform(Number).refine(Number.isFinite);
export const paymentSchema = z.object({
  payment_id: z.union([z.string(), z.number()]).transform(String),
  payment_status: z.string(), pay_currency: z.string(), price_currency: z.string(),
  price_amount: numeric, pay_amount: numeric, actually_paid: numeric.optional(),
  pay_address: z.string().optional(), order_id: z.string().optional(),
  expiration_estimate_date: z.string().nullish(), payin_extra_id: z.string().nullish(),
});

export async function nowpayments(path: string, body?: Record<string, unknown>) {
  const key = process.env['UDC_NOWPAYMENTS_API_KEY'];
  const gatewayKey = process.env['LOVABLE_API_KEY'];
  if (!key || !gatewayKey) throw new Error('NOWPayments is not connected yet.');
  const response = await fetch(`https://connector-gateway.lovable.dev/udc_nowpayments/v1/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${gatewayKey}`, 'X-Connection-Api-Key': key, 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const text = await response.text();
    console.error(`NOWPayments [${response.status}]: ${text}`);
    throw new Error(`NOWPayments could not process this request (${response.status}). Check the amount and merchant payment settings.`);
  }
  return response.json() as Promise<unknown>;
}

export async function reconcilePayment(paymentId: string) {
  if (ACCOUNT_TEST_MODE) throw new Error('Deposits disabled during testing.');
  const p = paymentSchema.parse(await nowpayments(`payment/${encodeURIComponent(paymentId)}`));
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: d, error } = await supabaseAdmin.from('crypto_deposits').select('*').eq('payment_id', paymentId).single();
  if (error || !d) throw new Error('Unknown deposit payment.');
  if (p.payment_id !== paymentId || p.order_id !== d.id || p.pay_currency !== d.pay_currency || p.price_currency !== 'usd' || p.price_amount !== Number(d.requested_usd) || p.pay_amount !== Number(d.pay_amount)) throw new Error('Payment details do not match the deposit.');
  const credit = settledCredit(p.payment_status, Number(d.requested_usd), Number(d.pay_amount), p.actually_paid ?? 0);
  const status = p.payment_status === 'finished' && credit === 0 ? 'review' : p.payment_status;
  const { error: applyError } = await supabaseAdmin.rpc('apply_deposit_status', { p_payment_id: paymentId, p_status: status, p_credit_usd: credit });
  if (applyError) throw new Error('Could not update payment status.');
}

export async function verifiedAdminPayment(userId: string, paymentId: string) {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: deposit, error } = await supabaseAdmin.from('crypto_deposits').select('*').eq('payment_id', paymentId).eq('user_id', userId).single();
  if (error || !deposit) throw new Error('No deposit with this payment ID belongs to the selected account.');
  if (Number(deposit.credited_usd) > 0) throw new Error('This payment has already been credited.');
  const payment = paymentSchema.parse(await nowpayments(`payment/${encodeURIComponent(paymentId)}`));
  requireMatchingPayment(payment, deposit, userId);
  requireUncreditedPayment(payment.payment_status, Number(deposit.credited_usd));
  const amount = settledCredit(payment.payment_status, Number(deposit.requested_usd), Number(deposit.pay_amount), payment.actually_paid ?? 0);
  if (amount <= 0) throw new Error('The full deposit amount has not settled. No balance was changed.');
  return { payment, amount };
}

export async function verifyIpn(body: unknown, signature: string | null, secret: string) {
  if (!signature || !/^[a-f0-9]{128}$/i.test(signature)) return false;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-512' }, false, ['verify']);
  const bytes = new Uint8Array(signature.match(/../g)?.map((v) => parseInt(v, 16)) ?? []);
  return crypto.subtle.verify('HMAC', key, bytes, encoder.encode(canonicalJson(body)));
}