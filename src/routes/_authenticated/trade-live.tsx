import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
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

function Mini({ label, value, tone = 'text-app-text' }: { label: string; value: string; tone?: string }) {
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
  const [logs, setLogs] = useState<string[]>([]);
  useEffect(() => { setLogs([`[${stamp()}] Execution engine ready. Configure a bot and start trading.`, `[${stamp()}] Connected to Binance WebSocket stream for BTC/USD.`]); }, []);
  const done = [bot, pair, Number(amount) > 0].filter(Boolean).length;
  const progress = Math.round((done / 3) * 100);
  const btc = tickers['BTCUSDT'];
  const botName = BOTS.find((b) => b.id === bot)?.name;
  const save = () => {
    if (done < 3) { setNotice('Select the bot type, trading pair, and a valid trading amount before starting.'); return; }
    setSaved(true); setNotice('Configuration saved.');
    setLogs((l) => [...l, `[${stamp()}] Configuration saved: ${botName}, ${pair}, ${money(Number(amount))}.`]);
  };
  const start = () => {
    if (Number(amount) > wallet.balance) {
      setNotice('Insufficient balance. Deposit funds into your wallet before starting the bot.');
      setLogs((l) => [...l, `[${stamp()}] Start rejected: available balance ${money(wallet.balance)}.`]);
      return;
    }
    setNotice('Trading execution is not connected yet.');
  };
  return (
    <AppShell>
      <section className="flex flex-col gap-4 rounded-[1.5rem] border border-app-border bg-app-accent-soft/60 p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex gap-2"><span className="rounded-full bg-app-card px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-app-brand">SMART AI ENGINE</span><span className="rounded-full bg-app-card px-3 py-1 text-[10px] text-app-down">● Stopped</span></div>
          <h1 className="mt-3 text-2xl font-bold">Trade <span className="text-app-down">Live</span></h1>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="app-card p-3 text-xs"><p className="text-app-muted">Latest AI Execution Summary</p><p className="mt-1">No trading session completed yet.</p></div>
          <div className="app-card p-3 text-xs"><p className="text-app-muted">Active Pair</p><p className="mt-1 text-base font-bold text-app-brand">{pair || 'BTC/USD'}</p><p className="text-[10px] text-app-muted">AI execution engine connected to live market feed</p></div>
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="app-card space-y-4 p-4 sm:p-5">
          <p className="app-section-title flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-app-accent" />AI Strategy Configuration</p>
          <div className="rounded-xl border border-app-border bg-app-soft p-4">
            <div className="flex justify-between"><div><p className="text-[10px] font-semibold tracking-[0.2em] text-app-accent">CONFIGURATION PROGRESS</p><p className="text-xs text-app-muted">Build your next AI strategy setup before arming execution.</p></div><div className="text-right"><p className="font-semibold">{progress}%</p><p className="text-[10px] tracking-[0.2em] text-app-muted">COMPLETE</p></div></div>
            <div className="mt-3 h-1.5 rounded-full bg-app-border"><div className="h-full rounded-full bg-app-accent transition-all" style={{ width: `${progress}%` }} /></div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[['Bot Type', botName || 'Not selected'], ['Trading Pair', pair || 'Not selected'], ['Trade Amount', Number(amount) > 0 ? money(Number(amount)) : 'Enter amount']].map(([l, v]) => <div key={l} className="rounded-lg border border-app-border bg-app-card p-3"><p className="text-[10px] tracking-[0.2em] text-app-muted uppercase">{l}</p><p className="mt-1 text-xs">{v}</p></div>)}
            </div>
          </div>
          <div className="rounded-xl bg-app-ink px-4 py-3 text-[10px] font-semibold tracking-[0.25em] text-app-ink-text">● {saved ? 'CONFIGURATION SAVED' : 'CONFIGURATION REQUIRED'}</div>
          <p className="rounded-lg border border-app-border bg-app-soft p-3 text-xs" role="status">{notice || 'Select the bot type, trading pair, and a valid trading amount before starting.'}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div><p className="app-label text-[10px]">Bot Selection</p><div className="mt-2 grid gap-2 sm:grid-cols-2">
              {BOTS.map((b) => <Button variant="ghost" key={b.id} aria-pressed={bot === b.id} onClick={() => { setBot(b.id); setSaved(false); }} className={`h-auto flex-col items-start whitespace-normal rounded-lg border p-3 text-left ${bot === b.id ? 'border-app-brand bg-app-accent-soft' : 'border-app-border'}`}><p className="text-sm font-semibold">{b.name}</p><p className="mt-1 text-xs font-normal text-app-muted">{b.desc}</p></Button>)}
            </div></div>
            <div className="space-y-2">
              <label className="app-label block text-[10px]" htmlFor="pair">Trading Pair</label>
              <select id="pair" value={pair} onChange={(e) => { setPair(e.target.value); setSaved(false); }} className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2 text-xs"><option value="">Select trading pair</option>{PAIRS.map((p) => <option key={p.symbol} value={p.label}>{p.label}</option>)}</select>
              <label className="app-label block text-[10px]" htmlFor="amount">Trade Amount</label>
              <input id="amount" type="number" min="0" value={amount} onChange={(e) => { setAmount(e.target.value); setSaved(false); }} placeholder="Enter investment amount" className="w-full rounded-lg border border-app-border bg-app-card px-3 py-2 text-xs" />
            </div>
          </div>
          <p className="app-label text-[10px]">Configuration</p>
          <Button variant="ghost" onClick={save} className="h-10 w-full justify-center border border-app-brand bg-app-brand text-app-ink-text hover:bg-app-brand/90 sm:w-auto"><ShieldCheck className="h-4 w-4" />Save Configuration</Button>
          <p className="app-label text-[10px]">Execution</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" disabled={!saved} onClick={start} className="border border-app-border bg-app-soft px-3 text-xs"><Play />Start Bot</Button>
            <Button variant="ghost" disabled className="border border-app-border px-3 text-xs"><Pause />Pause Bot</Button>
            <Button variant="ghost" disabled className="border border-app-border px-3 text-xs"><Power />Stop Bot</Button>
          </div>
          <div className="rounded-xl border border-app-border bg-app-soft p-3 text-xs">
            <p className="app-label text-[10px]">Bot Session Limits</p>
            <div className="mt-2 grid gap-1 sm:grid-cols-2"><p>Trading Amount: <b>{money(Number(amount) || 0)}</b></p><p className="text-app-up">Current Profit/Loss: <b>+$0.00</b></p><p>Take Profit: <b>Not set</b></p><p>Stop Loss: <b>Not set</b></p><p>Status: <b>Stopped</b></p></div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">{['Take Profit', 'Stop Loss'].map((l) => <div key={l} className="rounded-lg border border-app-border bg-app-card p-2"><div className="flex justify-between"><span>{l}</span><span className="text-[10px] text-app-muted">Disabled</span></div><div className="mt-2 flex gap-2"><input placeholder="$ 0.00" className="w-full rounded border border-app-border px-2 py-1" /><button className="rounded bg-app-accent px-3 text-app-ink-text">Set</button></div></div>)}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 content-start gap-3 xl:grid-cols-3">
          <Mini label="Portfolio Balance" value={money(wallet.balance)} tone="text-app-brand" />
          <Mini label="Trade Stake" value={money(Number(amount) || 0)} />
          <Mini label="Stake + P/L" value="$0.00" tone="text-app-up" />
          <Mini label="Sessions Completed" value="0" tone="text-app-up" />
          <Mini label="Profit and Loss" value="$0.00" tone="text-app-up" />
          <Mini label="Strategy ROI" value="+0.00%" tone="text-app-up" />
          <Mini label="Last Closed Trade" value="+$0.00" />
          <Mini label="Win Rate" value="0.0%" tone="text-app-violet" />
          <Mini label="Active Trade Status" value="No active trade" />
          <Mini label="Current Bot Mode" value={saved ? 'Armed' : 'Awaiting setup'} tone="text-app-accent" />
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="app-card p-4"><p className="flex items-center gap-2 text-xs"><Terminal className="h-4 w-4 text-app-accent" />AI EXECUTION LOGS</p><div className="mt-3 max-h-64 space-y-2 overflow-auto rounded-xl border border-app-border bg-app-soft p-3 font-mono text-[11px]">{logs.map((l, i) => <p key={i} className={i % 2 ? 'text-app-up' : ''}>{l}</p>)}</div></div>
        <div className="app-card p-4">
          <p className="text-xs">BTC/USD</p><p className="text-2xl font-bold">{btc ? money(btc.price) : '—'}</p><p className="text-[11px] text-app-muted">RSI 50.00 | AI execution confidence 0.0%</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">{[['Bot', botName || 'Low Risk Bot'], ['Last Closed', '+$0.00'], ['Trade Attempts', '0'], ['Execution Position', 'None']].map(([l, v]) => <div key={l} className="rounded-lg border border-app-border p-2"><p className="text-[9px] tracking-[0.2em] text-app-muted uppercase">{l}</p><p>{v}</p></div>)}</div>
          <div className="mt-3 rounded-lg border border-app-border p-3"><p className="flex items-center gap-1 text-[10px] tracking-[0.2em] text-app-muted"><Bot className="h-3 w-3" />LIVE PRICE FEED</p><p className="text-xl font-bold text-app-brand">{btc ? money(btc.price) : '—'}</p></div>
        </div>
      </section>
    </AppShell>
  );
}
