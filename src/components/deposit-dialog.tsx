import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useQueryClient } from '@tanstack/react-query';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2, Copy, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { createDeposit, refreshDeposit } from '@/lib/deposits.functions';
import { DEPOSIT_NETWORKS, MIN_DEPOSIT_USD, statusLabel } from '@/lib/deposit-rules';
import type { Tables } from '@/integrations/supabase/types';

type Deposit = Tables<'crypto_deposits'>;
export function DepositDialog({ open, onOpenChange, initial }: { open: boolean; onOpenChange: (open: boolean) => void; initial: Deposit | null }) {
  const [currency, setCurrency] = useState('btc');
  const [amount, setAmount] = useState('');
  const [deposit, setDeposit] = useState<Deposit | null>(initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [requestId, setRequestId] = useState('');
  const create = useServerFn(createDeposit);
  const refresh = useServerFn(refreshDeposit);
  const qc = useQueryClient();
  useEffect(() => { if (open) { setDeposit(initial); setError(''); setCopied(false); setRequestId(crypto.randomUUID()); } }, [open, initial]);
  const network = DEPOSIT_NETWORKS.find((n) => n.code === (deposit?.pay_currency ?? currency)) ?? DEPOSIT_NETWORKS[0];
  async function check() {
    if (!deposit) return;
    setBusy(true);
    try {
      const result = await refresh({ data: { id: deposit.id } });
      setError(result.error ?? '');
      await qc.invalidateQueries({ queryKey: ['wallet'] });
      const wallet = qc.getQueryData<{ deposits: Deposit[] }>(['wallet']);
      setDeposit(wallet?.deposits.find((d) => d.id === deposit.id) ?? deposit);
    } catch { setError('Unable to check payment. Please try again.'); }
    finally { setBusy(false); }
  }
  useEffect(() => {
    if (!open || !deposit?.payment_id || ['finished','expired','failed','refunded'].includes(deposit.status)) return;
    const timer = setInterval(() => { void check(); }, 15000);
    return () => clearInterval(timer);
  }, [open, deposit?.id, deposit?.status]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const result = await create({ data: { currency: network.code, amount, requestId } });
      if (result.error) setError(result.error);
      if (result.deposit) setDeposit(result.deposit);
      await qc.invalidateQueries({ queryKey: ['wallet'] });
    } catch { setError('Unable to create payment. Please try again.'); }
    finally { setBusy(false); }
  }
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg border-app-border bg-app-ink text-app-ink-text">
      <DialogHeader><DialogTitle>Deposit Crypto</DialogTitle><DialogDescription className="text-app-ink-muted">Choose a deposit network and send funds to the matching address only.</DialogDescription></DialogHeader>
      {error && <p role="alert" className="rounded-lg border border-app-down/40 bg-app-down/10 p-3 text-sm text-app-down">{error}</p>}
      {!deposit ? <form onSubmit={(e) => void submit(e)} className="space-y-4">
        <div role="radiogroup" aria-label="Deposit network" className="grid gap-2">
          {DEPOSIT_NETWORKS.map((n) => <Button key={n.code} type="button" variant="ghost" role="radio" aria-checked={currency === n.code} onClick={() => { setCurrency(n.code); setRequestId(crypto.randomUUID()); }} className={`h-auto justify-start whitespace-normal border p-3 text-left hover:bg-app-ink-text/10 ${currency === n.code ? 'border-app-accent bg-app-ink-text/5' : 'border-app-ink-muted/25'}`}><span><span className="block font-semibold">{n.label}</span><span className="block text-xs text-app-ink-muted">Network: {n.network}</span></span></Button>)}
        </div>
        <label className="block text-sm">Deposit Amount <span className="text-app-ink-muted">(USD)</span><input required type="number" step="0.01" min={MIN_DEPOSIT_USD} value={amount} onChange={(e) => { setAmount(e.target.value); setRequestId(crypto.randomUUID()); }} className="mt-2 w-full rounded-lg border border-app-ink-muted/30 bg-app-ink-text/5 p-3 text-app-ink-text" placeholder={MIN_DEPOSIT_USD.toFixed(2)} /><span className="mt-1 block text-xs text-app-ink-muted">Minimum deposit: ${MIN_DEPOSIT_USD}</span></label>
        <Button type="submit" disabled={busy || !amount} className="w-full bg-app-accent text-app-ink hover:bg-app-accent/90">{busy ? <Loader2 className="animate-spin" /> : null}Generate Payment</Button>
      </form> : <div className="space-y-4">
        <div className="flex items-center justify-between gap-2"><div><p className="font-semibold">{network.label}</p><p className="text-xs text-app-ink-muted">Network: {network.network}</p></div><span className={`text-sm ${deposit.status === 'finished' ? 'text-app-up' : 'text-app-accent'}`}>{statusLabel(deposit.status)}</span></div>
        {deposit.status === 'finished' ? <div className="py-6 text-center"><CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-app-up" /><p className="text-xl font-semibold">Deposit Completed</p><p className="mt-2">${Number(deposit.credited_usd).toFixed(2)} added to your wallet</p></div> : <>
          <div className="rounded-lg border border-app-ink-muted/25 p-3"><p className="text-xs text-app-ink-muted">Send Amount</p><p className="mt-1 break-all text-xl font-semibold">{deposit.pay_amount} {network.coin}</p><p className="text-xs text-app-ink-muted">Deposit: ${Number(deposit.requested_usd).toFixed(2)} USD</p></div>
          <div><p className="mb-2 text-sm">Wallet Address</p><div className="flex items-start gap-2 rounded-lg border border-app-ink-muted/25 p-3"><p className="min-w-0 flex-1 break-all font-mono text-xs">{deposit.pay_address}</p><Button variant="ghost" size="icon" aria-label="Copy wallet address" onClick={() => { void navigator.clipboard.writeText(deposit.pay_address ?? '').then(() => setCopied(true)).catch(() => setError('Unable to copy address.')); }}>{copied ? <CheckCircle2 /> : <Copy />}</Button></div></div>
          {deposit.pay_address && <div className="flex justify-center"><div className="deposit-qr rounded-lg p-3"><QRCodeSVG value={deposit.pay_address} size={180} /></div></div>}
          {deposit.expires_at && <p className="text-center text-xs text-app-ink-muted">Expires: {new Date(deposit.expires_at).toLocaleString()}</p>}
          <Button variant="ghost" disabled={busy} onClick={() => void check()} className="w-full border border-app-ink-muted/25">{busy ? <Loader2 className="animate-spin" /> : <RefreshCw />}Check Payment</Button>
        </>}
        <Button onClick={() => onOpenChange(false)} className="w-full bg-app-accent text-app-ink hover:bg-app-accent/90">{deposit.status === 'finished' ? 'Done' : 'Close'}</Button>
      </div>}
    </DialogContent>
  </Dialog>;
}