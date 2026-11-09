import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { PAIRS } from './market';

const config = z.object({ symbol: z.string().refine((s) => PAIRS.some((p) => p.symbol === s)), stake: z.number().positive().finite(), tp: z.number().positive().finite().nullable(), sl: z.number().positive().finite().nullable() }).refine((v) => v.sl === null || v.sl <= v.stake, 'Stop loss exceeds stake.');
export const startTestTrade = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((v: z.infer<typeof config>) => config.parse(v)).handler(async ({ data, context }) => {
  const { data: account } = await context.supabase.from('trading_test_accounts').select('*').eq('user_id', context.userId).maybeSingle();
  if (!account) throw new Error('Trading tests are enabled only for the designated $1,000 account.');
  if (data.stake > Number(account.balance_usd)) throw new Error('Insufficient test balance.');
  const { testPrice } = await import('./test-trading.server');
  const price = await testPrice(data.symbol);
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: session, error } = await supabaseAdmin.from('trading_test_sessions').insert({ user_id: context.userId, symbol: data.symbol, stake: data.stake, tp: data.tp, sl: data.sl, entry_price: price, last_price: price }).select().single();
  if (error || !session) throw new Error('An active test session already exists or could not start.');
  return session;
});
export const controlTestTrade = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((v: { action: 'pause' | 'resume' | 'stop' }) => z.object({ action: z.enum(['pause','resume','stop']) }).parse(v)).handler(async ({ data, context }) => {
  const { data: account } = await context.supabase.from('trading_test_accounts').select('user_id').eq('user_id', context.userId).maybeSingle();
  if (!account) throw new Error('Test trading is not enabled for this account.');
  const { updateTestSession } = await import('./test-trading.server');
  return updateTestSession(context.userId, data.action);
});
export const setTestLimits = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((v: { tp: number | null; sl: number | null }) => z.object({ tp: z.number().positive().finite().nullable(), sl: z.number().positive().finite().nullable() }).parse(v)).handler(async ({ data, context }) => {
  const { data: session } = await context.supabase.from('trading_test_sessions').select('id,stake').eq('user_id', context.userId).neq('status','Stopped').maybeSingle();
  if (!session) return;
  if (data.sl !== null && data.sl > Number(session.stake)) throw new Error('Stop loss exceeds stake.');
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { error } = await supabaseAdmin.from('trading_test_sessions').update(data).eq('id',session.id).eq('user_id',context.userId);
  if (error) throw new Error('Unable to save test limits.');
});