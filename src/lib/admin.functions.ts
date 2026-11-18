import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { requireAdminRole, reviewInput, creditInput } from './admin-rules';
import type { z } from 'zod';

export const getAdminAccess = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (error) throw new Error('Unable to check administrator access.');
  return data === true;
});

export const getAdminOverview = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const role = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  requireAdminRole(!role.error && role.data);
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const [users, deposits, withdrawals, ledger, activity, sessions] = await Promise.all([
    supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
    supabaseAdmin.from('crypto_deposits').select('*').order('created_at', { ascending: false }),
    supabaseAdmin.from('withdrawal_requests').select('*').order('created_at', { ascending: false }),
    supabaseAdmin.from('wallet_ledger').select('user_id,amount_usd'),
    context.supabase.from('admin_activity').select('*').order('created_at', { ascending: false }).limit(100),
    supabaseAdmin.from('trading_test_sessions').select('id,user_id,symbol,status,pnl,created_at').order('created_at', { ascending: false }).limit(100),
  ]);
  if (users.error || deposits.error || withdrawals.error || ledger.error || activity.error || sessions.error) throw new Error('Unable to load administration data.');
  const requests = withdrawals.data ?? [];
  const credits = ledger.data ?? [];
  return {
    users: users.data.users.map(u => ({ id: u.id, email: u.email ?? '', created_at: u.created_at, last_sign_in_at: u.last_sign_in_at ?? null, banned: Boolean(u.banned_until && Date.parse(u.banned_until) > Date.now()), balance: credits.filter(l => l.user_id === u.id).reduce((s,l) => s + Number(l.amount_usd),0) - requests.filter(w => w.user_id === u.id && w.status !== 'rejected').reduce((s,w) => s + Number(w.amount_usd),0) })),
    deposits: deposits.data ?? [], withdrawals: requests, activity: activity.data ?? [], sessions: sessions.data ?? [],
    totalCredited: credits.reduce((s,l) => s + Number(l.amount_usd),0),
  };
});

export const reviewWithdrawal = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: z.input<typeof reviewInput>) => reviewInput.parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    requireAdminRole(!role.error && role.data);
    const result = await context.supabase.rpc('review_withdrawal', { p_id: data.id, p_decision: data.decision, p_note: data.note });
    if (result.error) throw new Error('Review failed. Refresh to check whether this request is still pending.');
    return { success: true };
  });

export const verifyAdminPayment = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: z.input<typeof creditInput>) => creditInput.parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    requireAdminRole(!role.error && role.data);
    const { verifiedAdminPayment } = await import('./nowpayments.server');
    const { amount } = await verifiedAdminPayment(data.userId, data.paymentId);
    return { amount };
  });

export const creditVerifiedPayment = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input: z.input<typeof creditInput>) => creditInput.parse(input))
  .handler(async ({ data, context }) => {
    const role = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    requireAdminRole(!role.error && role.data);
    const { verifiedAdminPayment } = await import('./nowpayments.server');
    const { payment } = await verifiedAdminPayment(data.userId, data.paymentId);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const result = await supabaseAdmin.rpc('admin_credit_verified_payment', {
      p_actor_id: context.userId, p_user_id: data.userId, p_payment_id: data.paymentId, p_note: data.note,
      p_status: payment.payment_status, p_order_id: payment.order_id ?? '', p_currency: payment.pay_currency,
      p_price_currency: payment.price_currency, p_requested: payment.price_amount, p_expected: payment.pay_amount,
      p_paid: payment.actually_paid ?? 0,
    });
    if (result.error) throw new Error('Credit was not applied. Refresh to check whether this payment was already credited.');
    return { amount: Number(result.data) };
  });