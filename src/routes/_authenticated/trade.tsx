import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { AppShell, money } from '@/components/app-shell';
import { PAIRS, useCandles, useTickers, type Candle } from '@/lib/market';

export const Route = createFileRoute('/_authenticated/trade')({
  head: () => ({ meta: [{ title: 'Markets | NovexTrade' }, { name: 'description', content: 'Real-time market watchlist and live chart analysis on NovexTrade.' }, { property: 'og:title', content: 'Markets | NovexTrade' }, { property: 'og:description', content: 'Real-time market watchlist and live charts.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Markets,
});

const INTERVALS = [['15m', '15m'], ['1H', '1h'], ['4H', '4h'], ['1D', '1d']] as const;

function Chart({ candles }: { candles: Candle[] }) {
  if (!candles.length) return <div className="grid h-72 place-items-center text-app-ink-muted">Loading chart…</div>;
  const W = 1000, H = 300, VH = 60;
  const hi = Math.max(...candles.map((c) => c.h)), lo = Math.min(...candles.map((c) => c.l));
  const vmax = Math.max(...candles.map((c) => c.v));
  const y = (p: number) => ((hi - p) / (hi - lo || 1)) * (H - VH - 10) + 5;
  const step = W / candles.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-72 w-full sm:h-80" preserveAspectRatio="none" role="img" aria-label="Price chart">
      {candles.map((c, i) => {
        const up = c.c >= c.o; const x = i * step + step / 2; const cls = up ? 'fill-app-up stroke-app-up' : 'fill-app-down stroke-app-down';
        const vh = (c.v / vmax) * VH;
        return <g key={c.t}>
          <rect x={x - step * 0.35} y={H - vh} width={step * 0.7} height={vh} className={cls} opacity={0.35} />
          <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} className={cls} strokeWidth={1} />
          <rect x={x - step * 0.35} y={y(Math.max(c.o, c.c))} width={step * 0.7} height={Math.max(1, Math.abs(y(c.o) - y(c.c)))} className={cls} />
        </g>;
      })}
    </svg>
  );
}

function Markets() {
  const tickers = useTickers();
  const [sel, setSel] = useState<string>(PAIRS[0].symbol);
  const [iv, setIv] = useState<string>('1h');
  const candles = useCandles(sel, iv);
  const pair = PAIRS.find((p) => p.symbol === sel)!;
  const t = tickers[sel];
  const pct = (n?: number) => (n === undefined ? '—' : `${n.toFixed(2)}%`);
  const tone = (n?: number) => ((n ?? 0) >= 0 ? 'text-app-up' : 'text-app-down');
  return (
    <AppShell>
      <section className="app-hero flex flex-col gap-5 rounded-[1.5rem] p-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="rounded-full border border-app-accent/50 px-3 py-1 text-[10px] font-semibold tracking-[0.3em]">LIVE MARKETS</span>
          <h1 className="mt-3 text-3xl font-bold">Markets</h1>
          <p className="mt-2 max-w-md text-sm text-app-ink-text/85">Real-time market watchlist, continuously updating price action, and live chart analysis for the most active instruments.</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3 lg:w-[60%]">
          {[['Selected Pair', pair.label, ''], ['Last Price', t ? money(t.price) : '—', 'text-app-accent'], ['24H Change', pct(t?.change), tone(t?.change)]].map(([l, v, c]) => (
            <div key={l} className="rounded-xl border border-app-ink-muted/20 bg-app-ink-text/5 p-3"><p className="text-[10px] tracking-[0.2em] text-app-ink-muted uppercase">{l}</p><p className={`mt-1 text-lg font-bold ${c}`}>{v}</p></div>
          ))}
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-[1fr_0.75fr]">
        <div className="app-card p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="app-label text-[10px]">Selected Market</p><h2 className="text-2xl font-bold">{pair.label}</h2><p className="text-xs text-app-muted">{pair.name}</p></div>
            <div className="flex gap-2">{INTERVALS.map(([l, v]) => <button key={v} onClick={() => setIv(v)} className={`rounded-md border border-app-border px-3 py-1 text-xs ${iv === v ? 'bg-app-accent text-app-ink-text' : ''}`}>{l}</button>)}</div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[['Last Price', t ? money(t.price) : '—', ''], ['24H Change', pct(t?.change), tone(t?.change)], ['24H Volume', t ? money(t.volume) : '—', '']].map(([l, v, c]) => (
              <div key={l} className="rounded-xl border border-app-border p-3"><p className="app-label text-[10px]">{l}</p><p className={`mt-1 text-lg font-bold ${c}`}>{v}</p></div>
            ))}
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-app-border bg-app-ink p-2"><Chart candles={candles} /></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-app-border p-3"><p className="app-label text-[10px]">Realized Portfolio</p><p className="mt-1 text-lg font-bold">$0.00</p></div>
            <div className="rounded-xl border border-app-border p-3"><p className="app-label text-[10px]">Realized Total P&L</p><p className="mt-1 text-lg font-bold text-app-up">$0.00</p></div>
          </div>
        </div>
        <div className="app-card p-4 sm:p-5">
          <h2 className="font-semibold">Market List</h2>
          <p className="text-xs text-app-muted">Ordered by popularity first, then live volume.</p>
          <div className="mt-4 max-h-[560px] space-y-2 overflow-y-auto pr-1">
            {PAIRS.map((p) => { const k = tickers[p.symbol]; return (
              <button key={p.symbol} onClick={() => setSel(p.symbol)} className={`flex w-full items-center justify-between rounded-xl border p-3 text-left ${sel === p.symbol ? 'border-app-accent bg-app-accent-soft' : 'border-app-border'}`}>
                <span><span className="block text-sm">{p.label}</span><span className="text-xs text-app-muted">{p.name}</span></span>
                <span className="text-right"><span className="block text-sm">{k ? (k.price < 1 ? `$${k.price.toPrecision(4)}` : money(k.price)) : '—'}</span><span className={`text-xs ${tone(k?.change)}`}>{pct(k?.change)}</span></span>
              </button>
            ); })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
