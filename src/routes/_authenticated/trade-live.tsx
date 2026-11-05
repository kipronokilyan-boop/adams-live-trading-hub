import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Bot, Pause, Play, Power, ShieldCheck, Terminal } from 'lucide-react';
import { AppShell, money } from '@/components/app-shell';
import { PAIRS, useTickers } from '@/lib/market';
import { useSuspenseQuery } from '@tanstack/react-query';
import { walletQuery } from '@/lib/wallet-query';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/_authenticated/trade-live')({
  head: () => ({ meta: [{ title: 'Trade Live | NovexTrade' }, { name: 'description', content: 'Configure and run the NovexTrade smart AI trading engine.' }, { property: 'og:title', content: 'Trade Live | NovexTrade' }, { property: 'og:description', content: 'Configure and run the smart AI trading engine.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(walletQuery),
  component: TradeLive,
});

const BOTS = [
  { id: 'low', name: 'Low Risk Bot', desc: 'Conservative entries, tighter RSI threshold, fewer DCA layers.' },
  { id: 'medium', name: 'Medium Risk Bot', desc: 'More aggressive entries with faster DCA stacking and higher activity.' },
];

const stamp = () => new Date().toLocaleTimeString('en-GB');

function Mini({ label, value, tone = 'text-app-text' }: { label: string; value: string; tone?: string | undefined }) {
  return <div className="app-card min-w-0 p-4"><p className="text-[11px] font-semibold text-app-muted">{label}</p><p className={`mt-2 break-words text-xl font-bold ${tone}`}>{value}</p></div>;
}

function TradeLive() {
  const { data: wallet } = useSuspenseQuery(walletQuery);
  const tickers = useTickers();
  const [bot, setBot] = useState('');
  const [pair, setPair] = useState('');
  const [amount, setAmount] = useState('');
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState('');
  const [tpIn, setTpIn] = useState('');
  const [slIn, setSlIn] = useState('');
  const [tp, setTp] = useState<number | null>(null);
  const [sl, setSl] = useState<number | null>(null);
  const [status, setStatus] = useState<'Stopped' | 'Running' | 'Paused'>('Stopped');
  const [entry, setEntry] = useState<number | null>(null);
  const [frozenPnl, setFrozenPnl] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [sessions, setSessions] = useState(0);
  const [wins, setWins] = useState(0);
  const [lastClosed, setLastClosed] = useState<number | null>(null);
  const [closed, setClosed] = useState<null | { pair: string; stake: number; pnl: number; reason: string; at: string }>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [now, setNow] = useState(Date.now());
  const lastLogPrice = useRef<number | null>(null);
  const [practice, setPractice] = useState(10000);
  useEffect(() => { const v = Number(localStorage.getItem('novex-practice-balance')); if (v > 0) setPractice(v); }, []);
  const commitPractice = (v: number) => { const r = Math.max(0, Math.round(v * 100) / 100); setPractice(r); localStorage.setItem('novex-practice-balance', String(r)); };
  const log = (m: string) => setLogs((l) => [...l.slice(-80), `[${stamp()}] ${m}`]);
  useEffect(() => { setLogs([`[${stamp()}] Execution engine ready. Configure a bot and start trading.`, `[${stamp()}] Connected to Binance WebSocket stream for BTC/USD.`]); }, []);
  useEffect(() => { if (status !== 'Running') return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [status]);

  const stake = Number(amount) || 0;
  const done = [bot, pair, stake > 0].filter(Boolean).length;
  const progress = Math.round((done / 3) * 100);
  const sym = PAIRS.find((p) => p.label === pair)?.symbol ?? 'BTCUSDT';
  const live = tickers[sym];
  const btc = tickers['BTCUSDT'];
  const botName = BOTS.find((b) => b.id === bot)?.name;
  const running = status === 'Running';
  const FEE = 0.001;
  const pnl = running && entry && live ? stake * (live.price / entry) * (1 - FEE) - stake * (1 + FEE) : frozenPnl;
  const liveBalance = practice + (status === 'Stopped' ? 0 : pnl);
  const roi = stake ? (pnl / stake) * 100 : 0;
  const signed = (v: number) => `${v >= 0 ? '+' : '-'}${money(Math.abs(v))}`;
  const tone = (v: number) => (v >= 0 ? 'text-app-up' : 'text-app-down');
  const elapsed = startedAt ? Math.floor((now - startedAt) / 1000) : 0;
  const clock = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;

  const finish = (reason: string, finalPnl: number) => {
    commitPractice(practice + finalPnl);
    setStatus('Stopped'); setFrozenPnl(finalPnl); setEntry(null); setSessions((n) => n + 1); setLastClosed(finalPnl);
    if (finalPnl > 0) setWins((n) => n + 1);
    log(`Session closed (${reason}). Result ${signed(finalPnl)}.`);
    setClosed({ pair, stake, pnl: finalPnl, reason, at: new Date().toLocaleString('en-GB') });
  };

  useEffect(() => {
    if (!running || !live || !entry) return;
    if (lastLogPrice.current !== live.price) {
      const prev = lastLogPrice.current; lastLogPrice.current = live.price;
      if (prev) log(`${pair} tick ${money(live.price)} (${live.price >= prev ? '▲' : '▼'}) · P/L ${signed(pnl)} · ROI ${roi.toFixed(2)}%`);
    }
    if (tp !== null && pnl >= tp) finish('Take Profit Reached', pnl);
    else if (sl !== null && pnl <= -sl) finish('Stop Loss Reached', pnl);
  }, [live?.price, running]);

  const save = () => {
    if (done < 3) { setNotice('Select the bot type, trading pair, and a valid trading amount before starting.'); return; }
    if (stake > practice) { setNotice(`Trade amount exceeds your available balance of ${money(practice)}.`); return; }
    setSaved(true); setNotice('Configuration saved. Ready to start.');
    log(`Configuration saved: ${botName}, ${pair}, ${money(stake)}.`);
  };
  const setLimit = (kind: 'tp' | 'sl') => {
    const v = Number(kind === 'tp' ? tpIn : slIn);
    if (!(v > 0)) { setNotice('Enter an amount greater than $0.00.'); return; }
    if (kind === 'sl' && stake && v > stake) { setNotice('Stop loss cannot exceed the trade amount.'); return; }
    (kind === 'tp' ? setTp : setSl)(v);
    log(`${kind === 'tp' ? 'Take profit' : 'Stop loss'} set at ${money(v)}.`);
  };
  const start = () => {
    if (status === 'Stopped' && stake > practice) { setNotice('Insufficient practice balance.'); log(`Start rejected: available balance ${money(practice)}.`); return; }
    if (!live) { setNotice('Waiting for the live price feed. Try again in a moment.'); return; }
    if (status === 'Paused' && entry) { setStatus('Running'); log('Bot resumed.'); return; }
    setEntry(live.price); lastLogPrice.current = live.price; setFrozenPnl(0); setStartedAt(Date.now()); setStatus('Running'); setNotice('Bot is running.');
    log(`${botName} started on ${pair}. Market BUY filled at ${money(live.price)}, qty ${(stake / live.price).toFixed(6)}, fee ${money(stake * FEE)}.`);
    log(`Limits: take profit ${tp ? money(tp) : 'not set'}, stop loss ${sl ? money(sl) : 'not set'}.`);
  };
  const pause = () => { setFrozenPnl(pnl); setStatus('Paused'); log(`Bot paused. P/L ${signed(pnl)}.`); };
  const stop = () => { finish('Stopped manually', pnl); setSaved(false); };

  return (
    <AppShell>
      <section className="flex flex-col gap-4 rounded-[1.5rem] border border-app-border bg-app-accent-soft/60 p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex gap-2"><span className="rounded-full bg-app-card px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-app-brand">SMART AI ENGINE</span><span className={`rounded-full bg-app-card px-3 py-1 text-[10px] font-semibold ${running ? 'text-app-up' : status === 'Paused' ? 'text-app-accent' : 'text-app-down'}`}><span className={running ? 'animate-pulse' : ''}>●</span> {status}{running ? ` · ${clock}` : ''}</span></div>
          <h1 className="mt-3 text-2xl font-bold">Trade <span className="text-app-down">Live</span></h1>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="app-card p-3 text-xs"><p className="text-app-muted">Latest AI Execution Summary</p><p className="mt-1">{lastClosed === null ? 'No trading session completed yet.' : <>Last session <b className={tone(lastClosed)}>{signed(lastClosed)}</b></>}</p></div>
          <div className="app-card p-3 text-xs"><p className="text-app-muted">Active Pair</p><p className="mt-1 text-base font-bold text-app-brand">{pair || 'BTC/USD'}</p><p className="text-[10px] text-app-muted">{live ? money(live.price) : 'AI execution engine connected to live market feed'}</p></div>
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="app-card space-y-4 p-4 sm:p-5">
          <p className="app-section-title flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-app-accent" />AI Strategy Configuration</p>
          <div className="rounded-xl border border-app-border bg-app-soft p-4">
            <div className="flex justify-between"><div><p className="text-[10px] font-semibold tracking-[0.2em] text-app-accent">CONFIGURATION PROGRESS</p><p className="text-xs text-app-muted">Build your next AI strategy setup before arming execution.</p></div><div className="text-right"><p className="font-semibold">{progress}%</p><p className="text-[10px] tracking-[0.2em] text-app-muted">COMPLETE</p></div></div>
            <div className="mt-3 h-1.5 rounded-full bg-app-border"><div className="h-full rounded-full bg-app-accent transition-all" style={{ width: `${progress}%` }} /></div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[['Bot Type', botName || 'Not selected'], ['Trading Pair', pair || 'Not selected'], ['Trade Amount', stake > 0 ? money(stake) : 'Enter amount']].map(([l, v]) => <div key={l} className="rounded-lg border border-app-border bg-app-card p-3"><p className="text-[10px] tracking-[0.2em] text-app-muted uppercase">{l}</p><p className="mt-1 text-xs">{v}</p></div>)}
            </div>
          </div>
          <div className="rounded-xl bg-app-ink px-4 py-3 text-[10px] font-semibold tracking-[0.25em] text-app-ink-text">● {running ? 'BOT RUNNING' : saved ? 'READY TO START' : 'CONFIGURATION REQUIRED'}</div>
          <p className="rounded-lg border border-app-border bg-app-soft p-3 text-xs" role="status">{notice || 'Select the bot type, trading pair, and a valid trading amount before starting.'}</p>
          <fieldset disabled={status !== 'Stopped'} className="grid gap-4 md:grid-cols-2">
            <div><p className="app-label text-[10px]">Bot Selection</p><div className="mt-2 grid gap-2 sm:grid-cols-2">
              {BOTS.map((b) => <Button variant="ghost" key={b.id} aria-pressed={bot === b.id} onClick={() => { setBot(b.id); setSaved(false); }} className={`h-auto flex-col items-start whitespace-normal rounded-lg border p-3 text-left ${bot === b.id ? 'border-app-brand bg-app-accent-soft' : 'border-app-border'}`}><p className="text-sm font-semibold">{b.name}</p><p className="mt-1 text-xs font-normal text-app-muted">{b.desc}</p></Button>)}
            </div></div>
            <div className="space-y-2">
              <label className="app-label block text-[10px]" htmlFor="pair">Trading Pair</label>
              <select id="pair" value={pair} onChange={(e) => { setPair(e.target.value); setSaved(false); }} className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2 text-xs"><option value="">Select trading pair</option>{PAIRS.map((p) => <option key={p.symbol} value={p.label}>{p.label}</option>)}</select>
              <label className="app-label block text-[10px]" htmlFor="amount">Trade Amount</label>
              <input id="amount" type="number" min="0" value={amount} onChange={(e) => { setAmount(e.target.value); setSaved(false); }} placeholder="Enter investment amount" className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2 text-xs" />
              <p className="text-[10px] text-app-muted">Practice balance: {money(practice)} <button type="button" disabled={status !== 'Stopped'} onClick={() => { commitPractice(10000); log('Practice balance reset to $10,000.00.'); }} className="ml-2 text-app-accent underline">Reset</button></p>
            </div>
          </fieldset>
          <Button variant="ghost" disabled={status !== 'Stopped'} onClick={save} className="h-10 w-full justify-center border border-app-brand bg-app-brand text-app-ink-text hover:bg-app-brand/90 sm:w-auto"><ShieldCheck className="h-4 w-4" />Save Configuration</Button>
          <p className="app-label text-[10px]">Execution</p>
          <Button disabled={!saved || running} onClick={start} className={`h-14 w-full justify-center gap-3 rounded-xl bg-app-up text-base font-extrabold tracking-wide text-app-ink-text shadow-lg hover:bg-app-up/90 disabled:opacity-40 ${saved && !running ? 'animate-pulse' : ''}`}><Play className="h-5 w-5 fill-current" />{status === 'Paused' ? 'RESUME BOT' : 'START BOT'}</Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" disabled={!running} onClick={pause} className="h-11 border border-app-border font-semibold"><Pause />Pause Bot</Button>
            <Button variant="ghost" disabled={status === 'Stopped'} onClick={stop} className="h-11 border border-app-down font-semibold text-app-down"><Power />Stop Bot</Button>
          </div>
          <div className="rounded-xl border border-app-border bg-app-soft p-3 text-xs">
            <p className="app-label text-[10px]">Bot Session Limits</p>
            <div className="mt-2 grid gap-1 sm:grid-cols-2"><p>Trading Amount: <b>{money(stake)}</b></p><p className={tone(pnl)}>Current Profit/Loss: <b>{signed(pnl)}</b></p><p>Take Profit: <b>{tp ? money(tp) : 'Not set'}</b></p><p>Stop Loss: <b>{sl ? money(sl) : 'Not set'}</b></p><p>Status: <b>{status}</b></p>{entry && <p>Entry Price: <b>{money(entry)}</b></p>}</div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {([['tp', 'Take Profit', tpIn, setTpIn, tp, setTp], ['sl', 'Stop Loss', slIn, setSlIn, sl, setSl]] as const).map(([k, l, v, setV, cur, setCur]) => <div key={k} className="rounded-lg border border-app-border bg-app-card p-2"><div className="flex justify-between"><span className="font-semibold">{l}</span>{cur ? <button className="text-[10px] text-app-down" onClick={() => { setCur(null); log(`${l} cleared.`); }}>Clear</button> : <span className="text-[10px] text-app-muted">Disabled</span>}</div><div className="mt-2 flex gap-2"><input type="number" min="0" aria-label={`${l} amount`} value={v} onChange={(e) => setV(e.target.value)} placeholder="$ 0.00" className="w-full rounded border border-app-border bg-app-card px-2 py-1" /><button onClick={() => setLimit(k)} className="rounded bg-app-accent px-3 font-semibold text-app-ink-text">Set</button></div></div>)}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 content-start gap-3 xl:grid-cols-3">
          <Mini label="Practice Balance" value={money(liveBalance)} tone={status === 'Stopped' ? 'text-app-brand' : tone(pnl)} />
          <Mini label="Trade Stake" value={money(stake)} />
          <Mini label="Stake + P/L" value={money(stake + pnl)} tone={tone(pnl)} />
          <Mini label="Sessions Completed" value={String(sessions)} tone="text-app-up" />
          <Mini label="Profit and Loss" value={signed(pnl)} tone={tone(pnl)} />
          <Mini label="Strategy ROI" value={`${roi >= 0 ? '+' : ''}${roi.toFixed(2)}%`} tone={tone(roi)} />
          <Mini label="Last Closed Trade" value={lastClosed === null ? '+$0.00' : signed(lastClosed)} tone={lastClosed === null ? undefined : tone(lastClosed)} />
          <Mini label="Win Rate" value={`${sessions ? ((wins / sessions) * 100).toFixed(1) : '0.0'}%`} tone="text-app-violet" />
          <Mini label="Active Trade Status" value={running ? `Long ${pair}` : status === 'Paused' ? 'Paused' : 'No active trade'} tone={running ? 'text-app-up' : undefined} />
          <Mini label="Current Bot Mode" value={running ? 'Executing' : saved ? 'Armed' : 'Awaiting setup'} tone="text-app-accent" />
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="app-card p-4"><p className="flex items-center gap-2 text-xs">{running && <span className="h-2 w-2 animate-pulse rounded-full bg-app-up" />}<Terminal className="h-4 w-4 text-app-accent" />AI EXECUTION LOGS</p><div className="mt-3 flex max-h-64 flex-col-reverse overflow-auto rounded-xl border border-app-border bg-app-soft p-3 font-mono text-[11px]"><div className="space-y-2">{logs.map((l, i) => <p key={i} className={l.includes('▲') || l.includes('started') ? 'text-app-up' : l.includes('▼') ? 'text-app-down' : ''}>{l}</p>)}</div></div></div>
        <div className="app-card p-4">
          <p className="text-xs">{pair || 'BTC/USD'}</p><p className="text-2xl font-bold">{(live ?? btc) ? money((live ?? btc)!.price) : '—'}</p><p className={`text-[11px] ${tone(live?.change ?? 0)}`}>24H {(live?.change ?? 0).toFixed(2)}%</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">{[['Bot', botName || 'Low Risk Bot'], ['Last Closed', lastClosed === null ? '+$0.00' : signed(lastClosed)], ['Sessions', String(sessions)], ['Execution Position', running ? `Long @ ${money(entry ?? 0)}` : 'None']].map(([l, v]) => <div key={l} className="rounded-lg border border-app-border p-2"><p className="text-[9px] tracking-[0.2em] text-app-muted uppercase">{l}</p><p>{v}</p></div>)}</div>
          <div className="mt-3 rounded-lg border border-app-border p-3"><p className="flex items-center gap-1 text-[10px] tracking-[0.2em] text-app-muted"><Bot className="h-3 w-3" />LIVE PRICE FEED</p><p className="text-xl font-bold text-app-brand">{btc ? money(btc.price) : '—'}</p></div>
        </div>
      </section>
      <Dialog open={!!closed} onOpenChange={(o) => !o && setClosed(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{closed?.reason}</DialogTitle><DialogDescription>The bot has stopped. Your trading session ended with {closed && closed.pnl >= 0 ? 'a profit' : 'a loss'} of {closed ? money(Math.abs(closed.pnl)) : ''}.</DialogDescription></DialogHeader>
          {closed && <div className="divide-y divide-app-border rounded-lg border border-app-border text-sm">{[['Trading pair', closed.pair], ['Trade amount', money(closed.stake)], ['Final result', signed(closed.pnl)], ['Date and time', closed.at], ['Reason for closure', closed.reason]].map(([l, v]) => <div key={l} className="flex justify-between gap-3 p-3"><span className="text-app-muted">{l}</span><b>{v}</b></div>)}</div>}
          <Button onClick={() => setClosed(null)} className="w-full">Done</Button>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
