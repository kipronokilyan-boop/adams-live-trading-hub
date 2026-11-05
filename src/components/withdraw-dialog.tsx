import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { DEPOSIT_NETWORKS } from '@/lib/deposit-rules';
import { requestWithdrawal, withdrawInput } from '@/lib/deposits.functions';

type Step = 'form' | 'review' | 'done';

export function WithdrawDialog({ open, onOpenChange, balance }: { open: boolean; onOpenChange: (o: boolean) => void; balance: number }) {
  const submit = useServerFn(requestWithdrawal);
  const qc = useQueryClient();
  const [network, setNetwork] = useState<'btc' | 'usdttrc20' | 'usdterc20'>('usdttrc20');
  const [address, setAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState<Step>('form');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const label = DEPOSIT_NETWORKS.find((n) => n.code === network)?.label ?? network;
  const close = (o: boolean) => { onOpenChange(o); if (!o) { setStep('form'); setError(''); setAddress(''); setAmount(''); } };

  const review = () => {
    const r = withdrawInput.safeParse({ network, address, amount });
    if (!r.success) return setError(r.error.issues[0]?.message ?? 'Check your details.');
    if (r.data.amount > balance) return setError('Amount exceeds your available balance.');
    setError(''); setStep('review');
  };
  const confirm = async () => {
    setBusy(true);
    const res = await submit({ data: { network, address, amount: Number(amount) } });
    setBusy(false);
    if (res.error) { setError(res.error); setStep('form'); return; }
    await qc.invalidateQueries({ queryKey: ['wallet'] });
    setStep('done');
  };
  const short = address.length > 12 ? `${address.slice(0, 4)}xxxx${address.slice(-4)}` : address;

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>Withdraw Funds</DialogTitle></DialogHeader>
        {step === 'form' && <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Available: <b className="text-foreground">${balance.toFixed(2)}</b></p>
          <div className="space-y-2"><p className="text-sm font-medium">Network / Coin</p>
            <div className="grid grid-cols-3 gap-2">{DEPOSIT_NETWORKS.map((n) => (
              <Button key={n.code} type="button" variant={network === n.code ? 'default' : 'outline'} onClick={() => setNetwork(n.code as typeof network)} className="h-auto whitespace-normal py-2 text-xs">{n.label}</Button>
            ))}</div></div>
          <label className="block space-y-1 text-sm font-medium">Wallet address
            <input value={address} onChange={(e) => setAddress(e.target.value)} maxLength={120} placeholder={`Paste your ${label} address`} className="w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-xs" /></label>
          <label className="block space-y-1 text-sm font-medium">Amount (USD)
            <div className="flex gap-2"><input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Minimum $10" className="w-full rounded-md border border-input bg-background px-3 py-2" />
              <Button type="button" variant="outline" onClick={() => setAmount(balance.toFixed(2))}>Max</Button></div></label>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button className="w-full" onClick={review}>Review Withdrawal</Button>
        </div>}
        {step === 'review' && <div className="space-y-4">
          <dl className="space-y-2 rounded-lg border border-border p-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Network</dt><dd>{label}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Address</dt><dd className="break-all text-right font-mono text-xs">{address}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Amount</dt><dd className="font-semibold">${Number(amount).toFixed(2)}</dd></div>
          </dl>
          <p className="flex gap-2 rounded-lg bg-muted p-3 text-xs"><AlertTriangle className="h-4 w-4 shrink-0" />Crypto transfers are irreversible. Make sure the address and network are correct.</p>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <div className="flex gap-2"><Button variant="outline" className="flex-1" onClick={() => setStep('form')}>Back</Button><Button className="flex-1" disabled={busy} onClick={() => void confirm()}>{busy ? 'Submitting…' : 'Confirm Withdrawal'}</Button></div>
        </div>}
        {step === 'done' && <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-app-up" />
          <p className="text-sm">Your withdrawal request for {Number(amount).toLocaleString()} USD has been submitted to {short}.</p>
          <p className="font-semibold text-app-up">Withdrawal Submitted — Pending Approval</p>
          <Button className="w-full" onClick={() => close(false)}>DONE</Button>
        </div>}
      </DialogContent>
    </Dialog>
  );
}
