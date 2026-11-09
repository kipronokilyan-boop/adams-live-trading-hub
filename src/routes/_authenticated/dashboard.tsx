import { createFileRoute, Link } from '@tanstack/react-router';
import { Activity, ArrowUpRight, DollarSign, TrendingUp } from 'lucide-react';
import { AppShell, StatCard, useDisplayName } from '@/components/app-shell';
import { useSuspenseQuery } from '@tanstack/react-query';
import { walletQuery } from '@/lib/wallet-query';

export const Route = createFileRoute('/_authenticated/dashboard')({
  head: () => ({ meta: [{ title: 'Dashboard | NovexTrade' }, { name: 'description', content: 'Your NovexTrade live account center: portfolio, P&L and balance.' }, { property: 'og:title', content: 'Dashboard | NovexTrade' }, { property: 'og:description', content: 'Your NovexTrade live account center.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(walletQuery),
  component: Dashboard,
});

function Dashboard() {
  const name = useDisplayName();
  const { data: wallet } = useSuspenseQuery(walletQuery);
  const balance = `$${wallet.balance.toFixed(2)}`;
  const live = ['waiting','confirming','confirmed','sending','partially_paid'];
  const pendingCount = wallet.deposits.filter((d) => live.includes(d.status)).length + wallet.withdrawals.filter((w) => w.status === 'pending').length;
  const completedCount = wallet.deposits.filter((d) => d.status === 'finished').length + wallet.withdrawals.filter((w) => w.status === 'approved' || w.status === 'paid').length;
  const counts: Record<string, number> = { 'Pending Transactions': pendingCount, 'Completed Transactions': completedCount, 'Winning Trades': wallet.testSessions.filter((s) => s.status === 'Stopped' && Number(s.pnl) > 0).length };
  const feed = [
    ...wallet.deposits.map((d) => ({ id: d.id, at: d.created_at, text: `Deposit $${Number(d.requested_usd).toFixed(2)} · ${d.status === 'finished' ? 'Completed' : d.status}` })),
    ...wallet.withdrawals.map((w) => ({ id: w.id, at: w.created_at, text: `Withdrawal $${Number(w.amount_usd).toFixed(2)} · ${w.status === 'pending' ? 'Pending approval' : w.status}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
  return (
    <AppShell>
      <section className="app-hero relative rounded-[2rem] p-6 sm:p-10">
        <span className="inline-block rounded-full border border-app-accent/50 px-4 py-1 text-xs font-semibold tracking-[0.3em]">{wallet.testMode ? 'TEST ACCOUNT CENTER' : 'LIVE ACCOUNT CENTER'}</span>
        <h1 className="mt-5 text-3xl font-extrabold uppercase sm:text-5xl">Welcome {name}</h1>
        <p className="mt-5 max-w-3xl text-app-ink-text/90 sm:text-lg">Our advanced AI-powered trading system delivers smart market analysis, automated precision trading, and optimized profit opportunities designed to maximize user performance on every trade.</p>
        <Link to="/trade-live" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-app-accent px-6 py-3 font-semibold text-app-ink sm:absolute sm:right-10 sm:top-9 sm:mt-0">Go To Bot <ArrowUpRight className="h-4 w-4" /></Link>
      </section>
      <section className="grid gap-5 md:grid-cols-3">
        <StatCard label={wallet.testEnabled ? "Test Portfolio Value" : "Total Portfolio Value"} value={balance} note="Updates live with the shared trading balance" icon={<DollarSign />} />
        <StatCard label="Total P&L" value={`$${wallet.testPnl.toFixed(2)}`} note="Test session results" icon={<TrendingUp />} />
        <StatCard label="Available Balance" value={balance} note="Synced live across dashboard, wallet, and Trade Live" icon={<Activity />} />
      </section>
      <section className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="app-card p-5 sm:p-8">
          <h2 className="text-2xl font-bold">Activity Summary</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[['Pending Transactions', 'text-app-warn'], ['Completed Transactions', 'text-app-up'], ['Winning Trades', 'text-app-text']].map(([l, t]) => (
              <div key={l} className="rounded-2xl border border-app-border bg-app-soft p-5"><p className="app-label">{l}</p><p className={`mt-3 text-3xl font-bold ${t}`}>{counts[l ?? '']}</p></div>
            ))}
          </div>
        </div>
        <div className="app-card p-5 sm:p-8">
          <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Live Actions</h2><span className="rounded-full border border-app-accent/40 bg-app-accent-soft px-4 py-1 text-sm text-app-accent">Real Time Feed</span></div>
          {feed.length ? <ul className="mt-6 space-y-2">{feed.map((f) => <li key={f.id} className="flex justify-between gap-3 rounded-xl border border-app-border p-3 text-sm"><span>{f.text}</span><span className="text-xs text-app-muted">{new Date(f.at).toLocaleDateString()}</span></li>)}</ul> : <div className="mt-6 rounded-2xl border border-dashed border-app-border p-6 text-app-muted">No live actions yet.</div>}
        </div>
      </section>
    </AppShell>
  );
}
