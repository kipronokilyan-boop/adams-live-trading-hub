import { z } from 'zod';
import { PAIRS } from './market';
import { testPnl, testLimitReason } from './test-trading-rules';

export async function testPrice(symbol: string) {
  if (!PAIRS.some((p) => p.symbol === symbol)) throw new Error('Invalid trading pair.');
  const response = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${encodeURIComponent(symbol)}`, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error('Live market price is unavailable.');
  return z.object({ price: z.coerce.number().positive().finite() }).parse(await response.json()).price;
}

export async function updateTestSession(userId: string, action: 'tick' | 'pause' | 'resume' | 'stop' = 'tick') {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: session, error } = await supabaseAdmin.from('trading_test_sessions').select('*').eq('user_id', userId).neq('status', 'Stopped').maybeSingle();
  if (error) throw new Error('Unable to load test session.');
  if (!session || (session.status === 'Paused' && action === 'tick')) return session;
  const price = await testPrice(session.symbol);
  const pnl = testPnl(Number(session.stake), Number(session.entry_price), price);
  const reason = testLimitReason(pnl, session.tp === null ? null : Number(session.tp), session.sl === null ? null : Number(session.sl));
  const status = reason || action === 'stop' ? 'Stopped' : action === 'pause' ? 'Paused' : 'Running';
  const { error: settleError } = await supabaseAdmin.rpc('settle_test_session', { p_id: session.id, p_price: price, p_pnl: pnl, p_status: status, p_reason: reason ?? (action === 'stop' ? 'Stopped manually' : '') });
  if (settleError) throw new Error('Unable to update test balance.');
  return { ...session, last_price: price, pnl, status, reason };
}