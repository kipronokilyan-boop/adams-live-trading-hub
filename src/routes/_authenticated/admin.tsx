import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ShieldCheck, Users, Wallet, Clock, RefreshCw, Download, Search, Check, X, BadgeDollarSign } from 'lucide-react';
import { AppShell, StatCard, money } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { adminQuery } from '@/lib/admin-query';
import { reviewWithdrawal, verifyAdminPayment, creditVerifiedPayment } from '@/lib/admin.functions';

export const Route = createFileRoute('/_authenticated/admin')({
  head: () => ({ meta: [{ title: 'Administration | NovexTrade' }, { name: 'description', content: 'Secure NovexTrade account oversight and withdrawal reviews.' }, { property: 'og:title', content: 'Administration | NovexTrade' }, { property: 'og:description', content: 'Secure NovexTrade administration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminQuery),
  errorComponent: () => <AppShell><section className="py-16"><ShieldCheck className="mb-4 h-10 w-10 text-app-brand" /><h1 className="text-3xl font-bold">Administrator access required</h1><p className="mt-3 text-app-muted">Sign in with an authorized administrator account.</p></section></AppShell>,
  component: Admin,
});

const views = ['Withdrawals', 'Accounts', 'Deposits', 'Bot sessions', 'Activity'] as const;
type View = typeof views[number];
type Review = { id: string; amount: number; address: string; decision: 'approved' | 'rejected' };
const fieldClass = 'w-full rounded-md border border-app-border bg-app-card px-3 py-2 text-sm text-app-text';
const date = (value: string | null) => value ? new Date(value).toLocaleString() : 'Never';

function Admin() {
  const { data } = useSuspenseQuery(adminQuery);
  const client = useQueryClient();
  const review = useServerFn(reviewWithdrawal);
  const verifyPayment = useServerFn(verifyAdminPayment);
  const creditPayment = useServerFn(creditVerifiedPayment);
  const [creditOpen, setCreditOpen] = useState(false);
  const [creditUser, setCreditUser] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [creditNote, setCreditNote] = useState('');
  const [verifiedAmount, setVerifiedAmount] = useState<number | null>(null);
  const [creditMessage, setCreditMessage] = useState('');
  const [view, setView] = useState<View>('Withdrawals');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState<Review | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const emails = new Map(data.users.map(u => [u.id, u.email]));
  const pending = data.withdrawals.filter(w => w.status === 'pending');
  const match = (values: unknown[]) => values.join(' ').toLowerCase().includes(search.toLowerCase());
  const rows: Record<string, string | number>[] = view === 'Accounts' ? data.users.map(u => ({ Account: u.email, Status: u.banned ? 'Retired' : 'Active', 'Available balance': money(u.balance), Joined: date(u.created_at), 'Last sign in': date(u.last_sign_in_at) }))
    : view === 'Deposits' ? data.deposits.map(d => ({ Account: emails.get(d.user_id) ?? d.user_id, Network: d.pay_currency.toUpperCase(), Requested: money(Number(d.requested_usd)), Credited: money(Number(d.credited_usd)), Status: d.status, Date: date(d.created_at), Payment: d.payment_id ?? '—' }))
    : view === 'Bot sessions' ? data.sessions.map(s => ({ Account: emails.get(s.user_id) ?? s.user_id, Pair: s.symbol, Status: s.status, 'Simulated P/L': money(Number(s.pnl)), Date: date(s.created_at) }))
    : view === 'Activity' ? data.activity.map(a => ({ Administrator: emails.get(a.actor_id) ?? a.actor_id, Action: a.action, Note: a.details, Target: a.target_id, Date: date(a.created_at) }))
    : data.withdrawals.map(w => ({ Account: emails.get(w.user_id) ?? w.user_id, Network: w.network.toUpperCase(), Amount: money(Number(w.amount_usd)), Address: w.address, Status: w.status, Date: date(w.created_at) }));
  const filteredRows = rows.filter(r => match(Object.values(r)) && (status === 'all' || r['Status'] === status));
  const statuses = [...new Set(rows.map(r => r['Status']).filter((s): s is string => typeof s === 'string'))];
  function exportCsv() {
    const cols = Object.keys(filteredRows[0] ?? rows[0] ?? {});
    const quote = (v: unknown) => '"' + String(v ?? '').replace(/^[=+@-]/, "' $&").replaceAll('"', '""') + '"';
    const blob = new Blob([cols.map(quote).join(',') + '\n' + filteredRows.map(r => cols.map(c => quote(r[c])).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `novextrade-${view.toLowerCase().replaceAll(' ', '-')}.csv`; link.click(); URL.revokeObjectURL(url);
  }
  async function submitReview() {
    if (!selected) return;
    setBusy(true); setMessage('');
    try { await review({ data: { id: selected.id, decision: selected.decision, note } }); await client.invalidateQueries({ queryKey: ['admin-overview'] }); await client.invalidateQueries({ queryKey: ['wallet'] }); setSelected(null); setMessage('Withdrawal review saved.'); }
    catch (e) { setMessage(e instanceof Error ? e.message : 'Unable to save review.'); }
    finally { setBusy(false); }
  }
  function openCredit(userId = '', id = '') {
    setCreditUser(userId); setPaymentId(id); setCreditNote(''); setVerifiedAmount(null); setCreditMessage(''); setCreditOpen(true);
  }
  async function submitCredit(confirm: boolean) {
    setBusy(true); setCreditMessage('');
    try {
      const input = { userId: creditUser, paymentId, note: creditNote };
      if (!confirm) {
        const result = await verifyPayment({ data: input }); setVerifiedAmount(result.amount);
      } else {
        const result = await creditPayment({ data: input });
        await Promise.all([client.invalidateQueries({ queryKey: ['admin-overview'] }), client.invalidateQueries({ queryKey: ['wallet'] })]);
        setCreditOpen(false); setMessage(`${money(result.amount)} credited from verified payment ${paymentId}.`);
      }
    } catch (e) { setVerifiedAmount(null); setCreditMessage(e instanceof Error ? e.message : 'Unable to verify payment.'); }
    finally { setBusy(false); }
  }
  return <AppShell>
    <section className="flex flex-wrap items-center justify-between gap-4 border-b border-app-border pb-6"><div><p className="mb-2 flex items-center gap-2 text-sm font-semibold text-app-brand"><ShieldCheck className="h-4 w-4" /> NOVEXTRADE ADMINISTRATION</p><h1 className="text-3xl font-bold">Control center</h1></div><div className="flex flex-wrap gap-2"><Button onClick={() => openCredit()}><BadgeDollarSign className="h-4 w-4" />Credit balance</Button><Button variant="outline" onClick={() => void client.invalidateQueries({ queryKey: ['admin-overview'] })}><RefreshCw className="h-4 w-4" />Refresh</Button></div></section>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Active accounts" value={data.users.filter(u => !u.banned).length} icon={<Users />} /><StatCard label="Ledger credits" value={money(data.totalCredited)} icon={<Wallet />} /><StatCard label="Awaiting approval" value={pending.length} icon={<Clock />} /><StatCard label="Pending amount" value={money(pending.reduce((s,w) => s + Number(w.amount_usd),0))} icon={<ShieldCheck />} /></section>
    <section className="space-y-5"><nav className="flex overflow-x-auto border-b border-app-border" aria-label="Admin sections">{views.map(v => <Button key={v} variant="ghost" className={`shrink-0 rounded-none border-b-2 ${view === v ? 'border-app-brand text-app-brand' : 'border-transparent text-app-muted'}`} onClick={() => { setView(v); setStatus('all'); setSearch(''); }}>{v}</Button>)}</nav>
    <div className="flex flex-wrap items-center gap-3"><div className="relative min-w-48 flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-app-muted" /><input aria-label="Search admin records" className={`${fieldClass} pl-9`} placeholder="Search accounts or records" value={search} onChange={e => setSearch(e.target.value)} /></div>{statuses.length > 0 && <select aria-label="Filter status" className={`${fieldClass} w-auto`} value={status} onChange={e => setStatus(e.target.value)}><option value="all">All statuses</option>{statuses.map(s => <option key={s} value={s}>{s}</option>)}</select>}<Button variant="outline" onClick={exportCsv} disabled={!filteredRows.length}><Download className="h-4 w-4" />Export CSV</Button></div>
    {message && <p role="status" className="text-sm text-app-brand">{message}</p>}
    {view === 'Withdrawals' && <p className="text-sm text-app-muted">Approval does not send funds. Approved requests remain reserved until a payout is completed.</p>}
    <div className="overflow-x-auto rounded-md border border-app-border"><table className="w-full text-left text-sm"><thead className="bg-app-soft text-app-muted"><tr>{Object.keys(rows[0] ?? { Account: '', Status: '', Date: '' }).map(k => <th key={k} className="whitespace-nowrap px-4 py-3 font-semibold">{k}</th>)}{view === 'Withdrawals' && <th className="px-4 py-3">Review</th>}</tr></thead><tbody className="divide-y divide-app-border">{filteredRows.map((row,i) => <tr key={i} className="bg-app-card">{Object.entries(row).map(([key,value]) => <td key={key} className={`px-4 py-4 ${key === 'Address' || key === 'Note' ? 'max-w-64 break-all' : 'whitespace-nowrap'}`}>{value}</td>)}{view === 'Withdrawals' && <td className="px-4 py-4">{row['Status'] === 'pending' && (() => { const w = data.withdrawals.find(w => w.address === row['Address'] && date(w.created_at) === row['Date'] && (emails.get(w.user_id) ?? w.user_id) === row['Account']); if (!w) return null; return <div className="flex gap-2">{(['approved','rejected'] as const).map(decision => <Button key={decision} size="sm" variant="outline" onClick={() => { setSelected({ id:w.id,amount:Number(w.amount_usd),address:w.address,decision }); setNote(''); setMessage(''); }}>{decision === 'approved' ? <Check className="h-4 w-4 text-app-up" /> : <X className="h-4 w-4 text-app-down" />}{decision === 'approved' ? 'Approve' : 'Reject'}</Button>)}</div>; })()}</td>}</tr>)}</tbody></table>{!filteredRows.length && <p className="p-10 text-center text-app-muted">No matching records.</p>}</div>
    {view === 'Bot sessions' && <p className="text-sm text-app-muted">These sessions are simulated, not exchange orders; their results do not change wallet balances.</p>}
    </section>
    <Dialog open={creditOpen} onOpenChange={open => { if (!busy) setCreditOpen(open); }}><DialogContent className="novex-app bg-app-card text-app-text"><DialogHeader><DialogTitle>Credit verified payment</DialogTitle><DialogDescription>Only a fully settled, uncredited NOWPayments deposit can be applied. The amount comes from the original payment.</DialogDescription></DialogHeader>
      <label htmlFor="credit-account" className="text-sm font-semibold">Account</label><select id="credit-account" className={fieldClass} value={creditUser} disabled={busy} onChange={e => { setCreditUser(e.target.value); setVerifiedAmount(null); setCreditMessage(''); }}><option value="">Select account</option>{data.users.map(u => <option key={u.id} value={u.id}>{u.email || u.id}</option>)}</select>
      <label htmlFor="credit-payment" className="text-sm font-semibold">NOWPayments payment ID</label><input id="credit-payment" className={fieldClass} inputMode="numeric" value={paymentId} disabled={busy} onChange={e => { setPaymentId(e.target.value.trim()); setVerifiedAmount(null); setCreditMessage(''); }} />
      <label htmlFor="credit-note" className="text-sm font-semibold">Review reason</label><textarea id="credit-note" className={fieldClass} maxLength={500} value={creditNote} disabled={busy} onChange={e => { setCreditNote(e.target.value); setVerifiedAmount(null); }} />
      {verifiedAmount !== null && <div className="border-y border-app-border py-4"><p className="text-sm text-app-muted">Verified credit amount</p><p className="text-2xl font-bold text-app-up">{money(verifiedAmount)}</p></div>}
      {creditMessage && <p role="alert" className="text-sm text-app-down">{creditMessage}</p>}
      <Button disabled={busy || !creditUser || !/^\d{1,30}$/.test(paymentId) || creditNote.trim().length < 3} onClick={() => void submitCredit(verifiedAmount !== null)}>{busy ? 'Checking…' : verifiedAmount !== null ? 'Confirm balance credit' : 'Verify payment'}</Button>
    </DialogContent></Dialog>
    <Dialog open={Boolean(selected)} onOpenChange={open => { if (!open && !busy) setSelected(null); }}><DialogContent className="novex-app bg-app-card text-app-text"><DialogHeader><DialogTitle>{selected?.decision === 'approved' ? 'Approve withdrawal' : 'Reject withdrawal'}</DialogTitle><DialogDescription>Review {money(selected?.amount ?? 0)}. This action is recorded in the activity history.</DialogDescription></DialogHeader><p className="break-all text-sm text-app-muted">{selected?.address}</p><label htmlFor="review-note" className="text-sm font-semibold">Review note</label><textarea id="review-note" className={fieldClass} value={note} maxLength={500} onChange={e => setNote(e.target.value)} />{message && <p role="alert" className="text-sm text-app-down">{message}</p>}<Button disabled={busy || note.trim().length < 3} onClick={() => void submitReview()}>{busy ? 'Saving…' : 'Confirm review'}</Button></DialogContent></Dialog>
  </AppShell>;
}