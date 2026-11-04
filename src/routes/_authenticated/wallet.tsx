import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { AlertCircle, ArrowDownToLine, ArrowUpFromLine, ArrowUpRight, CheckCircle2, Download, EyeOff, Eye, History, RefreshCw, Search } from 'lucide-react';
import { AppShell } from '@/components/app-shell';

export const Route = createFileRoute('/_authenticated/wallet')({
  head: () => ({ meta: [{ title: 'Wallet | NovexTrade' }, { name: 'description', content: 'Manage your NovexTrade funds and transaction history.' }, { property: 'og:title', content: 'Wallet | NovexTrade' }, { property: 'og:description', content: 'Manage your funds and transaction history.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Wallet,
});

function Wallet() {
  const [hidden, setHidden] = useState(false);
  const [notice, setNotice] = useState('');
  const bal = hidden ? '••••' : '$0.00';
  const actions = [
    { icon: ArrowDownToLine, title: 'Deposit Funds', desc: 'Add crypto into your wallet balance', msg: 'Deposits are not available yet. Please contact support to fund your account.' },
    { icon: ArrowUpFromLine, title: 'Withdraw Funds', desc: 'Move assets to an external wallet', msg: 'No funds available to withdraw.' },
    { icon: History, title: 'View History', desc: 'Track the latest wallet activity', msg: 'Showing all recorded activity below.' },
    { icon: RefreshCw, title: 'Refresh Wallet', desc: 'Sync balances and recent records', msg: 'Wallet synced.' },
  ];
  return (
    <AppShell>
      <div className="flex items-start justify-between">
        <div><h1 className="text-2xl font-bold">Wallet</h1><p className="text-sm text-app-muted">Manage your funds and transaction history</p></div>
        <div className="flex gap-2">
          <button onClick={() => setHidden(!hidden)} aria-label="Toggle balance visibility" className="app-card p-2 text-app-brand">{hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</button>
          <button onClick={() => setNotice('Wallet synced.')} aria-label="Refresh" className="app-card p-2 text-app-brand"><RefreshCw className="h-4 w-4" /></button>
        </div>
      </div>
      {notice && <p role="status" className="rounded-lg border border-app-border bg-app-accent-soft p-3 text-sm">{notice}</p>}
      <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="app-hero flex flex-col justify-between gap-6 rounded-2xl p-6 md:flex-row md:items-center">
          <div className="self-end"><span className="rounded-full bg-app-accent/20 px-2 py-1 text-[10px] font-semibold">Wallet Overview</span><p className="mt-4 text-xs tracking-[0.3em] text-app-ink-muted">TOTAL BALANCE</p><p className="text-4xl font-bold">{bal}</p></div>
          <div className="grid grid-cols-2 gap-2">
            {actions.map(({ icon: Icon, title, desc, msg }) => (
              <button key={title} onClick={() => setNotice(msg)} className="rounded-xl border border-app-ink-muted/25 bg-app-ink-text/5 p-3 text-left transition-colors hover:bg-app-ink-text/10">
                <Icon className="h-4 w-4 text-app-accent" /><p className="mt-2 text-xs font-semibold">{title}</p><p className="text-[10px] text-app-ink-muted">{desc}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="app-card p-4"><div className="flex justify-between"><div><p className="text-xs text-app-muted">Available Balance</p><p className="text-2xl font-bold">{bal}</p></div><CheckCircle2 className="h-8 w-8 rounded-lg bg-app-accent-soft p-1.5 text-app-up" /></div><p className="mt-2 flex items-center gap-1 text-xs text-app-up"><ArrowUpRight className="h-3 w-3" />Ready for trading and withdrawals</p></div>
          <div className="app-card p-4"><div className="flex justify-between"><div><p className="text-xs text-app-muted">Activity Snapshot</p><p className="text-xl font-bold">0 Records</p></div><History className="h-8 w-8 rounded-lg bg-app-accent-soft p-1.5 text-app-warn" /></div><div className="mt-2 space-y-1 text-xs"><p className="flex justify-between"><span>Completed</span><span>0</span></p><p className="flex justify-between"><span>Pending</span><span>0</span></p></div></div>
        </div>
      </section>
      <section className="overflow-hidden rounded-2xl bg-app-ink text-app-ink-text">
        <div className="flex items-start justify-between p-4"><div><h2 className="font-semibold">Transaction History</h2><p className="text-xs text-app-ink-muted">Records account activity in real time and keeps a rolling 30-day history.</p></div><button onClick={() => setNotice('Nothing to export yet.')} className="flex items-center gap-1 rounded-lg bg-app-ink-text/10 px-3 py-1.5 text-xs"><Download className="h-3 w-3" />Export</button></div>
        <div className="flex gap-2 px-4 pb-3"><label className="flex flex-1 items-center gap-2 rounded-lg bg-app-ink-text/5 px-3 py-2 text-xs"><Search className="h-3 w-3" /><input placeholder="Search by symbol or id" className="w-full bg-transparent outline-none" /></label><select className="rounded-lg bg-app-ink-text/5 px-3 text-xs"><option>All Status</option><option>Completed</option><option>Pending</option></select></div>
        <div className="hidden grid-cols-6 border-y border-app-ink-text/10 px-4 py-3 text-[11px] text-app-ink-muted sm:grid"><span className="col-span-2">Transaction</span><span>Side</span><span>Price</span><span>Profit · Status</span><span className="text-right">Time</span></div>
        <div className="grid place-items-center gap-2 p-10 text-center"><AlertCircle className="h-6 w-6 text-app-ink-muted" /><p className="text-sm font-semibold">No transactions yet</p><p className="text-xs text-app-ink-muted">History stays empty until a trade or wallet transaction is recorded.</p></div>
      </section>
    </AppShell>
  );
}
