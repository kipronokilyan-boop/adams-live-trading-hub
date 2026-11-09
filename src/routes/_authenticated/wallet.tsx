import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { DepositDialog } from "@/components/deposit-dialog";
import { WithdrawDialog } from "@/components/withdraw-dialog";
import { walletQuery } from "@/lib/wallet-query";
import { statusLabel, DEPOSIT_NETWORKS } from "@/lib/deposit-rules";
import type { Tables } from "@/integrations/supabase/types";
import {
  AlertCircle,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowUpRight,
  CheckCircle2,
  Download,
  EyeOff,
  Eye,
  History,
  RefreshCw,
  Search,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/_authenticated/wallet")({
  head: () => ({
    meta: [
      { title: "Wallet | NovexTrade" },
      { name: "description", content: "Manage your NovexTrade funds and transaction history." },
      { property: "og:title", content: "Wallet | NovexTrade" },
      { property: "og:description", content: "Manage your funds and transaction history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(walletQuery),
  component: Wallet,
});

function Wallet() {
  const { data: wallet } = useSuspenseQuery(walletQuery);
  const qc = useQueryClient();
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [selected, setSelected] = useState<Tables<"crypto_deposits"> | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [hidden, setHidden] = useState(false);
  const [notice, setNotice] = useState("");
  const bal = hidden ? "••••" : `$${wallet.balance.toFixed(2)}`;
  const completed = wallet.deposits.filter((d) => d.status === "finished").length;
  const pending = wallet.deposits.filter((d) =>
    ["waiting", "confirming", "confirmed", "sending", "creating", "partially_paid", "review"].includes(d.status),
  ).length;
  const records = wallet.deposits.filter(
    (d) =>
      Date.parse(d.created_at) >= Date.now() - 30 * 86400000 &&
      `${d.pay_currency} ${d.id} ${d.payment_id ?? ""}`.toLowerCase().includes(search.toLowerCase()) &&
      (status === "all" ||
        (status === "completed"
          ? d.status === "finished"
          : ["waiting", "confirming", "confirmed", "sending", "creating", "partially_paid", "review"].includes(
              d.status,
            ))),
  );
  const refresh = async () => {
    await qc.invalidateQueries({ queryKey: ["wallet"] });
    setNotice("Wallet synced.");
  };
  const exportHistory = () => {
    const csv = [
      "ID,Currency,Amount USD,Status,Created",
      ...records.map((d) => [d.id, d.pay_currency, d.requested_usd, d.status, d.created_at].join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "novextrade-deposits.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  const actions = [
    { icon: ArrowDownToLine, title: "Deposit Funds", desc: "Add crypto into your wallet balance", msg: "" },
    {
      icon: ArrowUpFromLine,
      title: "Withdraw Funds",
      desc: "Move assets to an external wallet",
      msg: "Withdrawal requests are not connected yet.",
    },
    {
      icon: History,
      title: "View History",
      desc: "Track the latest wallet activity",
      msg: "Showing all recorded activity below.",
    },
    { icon: RefreshCw, title: "Refresh Wallet", desc: "Sync balances and recent records", msg: "Wallet synced." },
  ];
  return (
    <AppShell>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Wallet</h1>
          <p className="text-sm text-app-muted">Manage your funds and transaction history</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={() => setHidden(!hidden)}
            aria-label="Toggle balance visibility"
            className="app-card p-2 text-app-brand"
          >
            {hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            onClick={() => void refresh()}
            aria-label="Refresh"
            className="app-card p-2 text-app-brand"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {notice && (
        <p role="status" className="rounded-lg border border-app-border bg-app-accent-soft p-3 text-sm">
          {notice}
        </p>
      )}
      <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="app-hero flex flex-col justify-between gap-6 rounded-2xl p-6 md:flex-row md:items-center">
          <div className="self-end">
            <span className="rounded-full bg-app-accent/20 px-2 py-1 text-[10px] font-semibold">Wallet Overview</span>
            <p className="mt-4 text-xs tracking-[0.3em] text-app-ink-muted">TOTAL BALANCE</p>
            <p className="text-4xl font-bold">{bal}</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {actions.map(({ icon: Icon, title, desc, msg }) => (
              <Button
                variant="ghost"
                key={title}
                disabled={wallet.testMode && (title === "Deposit Funds" || title === "Withdraw Funds")}
                onClick={() => {
                  if (title === "Deposit Funds") {
                    setSelected(null);
                    setDepositOpen(true);
                  } else if (title === "Withdraw Funds") setWithdrawOpen(true);
                  else if (title === "Refresh Wallet") void refresh();
                  else if (title === "View History")
                    document.getElementById("history")?.scrollIntoView({ behavior: "smooth" });
                  else setNotice(msg);
                }}
                className="h-auto min-w-0 flex-col items-start gap-0 whitespace-normal rounded-xl border border-app-ink-muted/25 bg-app-ink-text/5 p-3 text-left transition-colors hover:bg-app-ink-text/10"
              >
                <Icon className="h-4 w-4 text-app-accent" />
                <p className="mt-2 text-xs font-semibold">{title}</p>
                <p className="text-[10px] text-app-ink-muted">{desc}</p>
              </Button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="app-card p-4">
            <div className="flex justify-between">
              <div>
                <p className="text-xs text-app-muted">Available Balance</p>
                <p className="text-2xl font-bold">{bal}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 rounded-lg bg-app-accent-soft p-1.5 text-app-up" />
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs text-app-up">
              <ArrowUpRight className="h-3 w-3" />
              Deposits ${wallet.deposited.toFixed(2)} · Withdrawals ${wallet.withdrawn.toFixed(2)}
            </p>
          </div>
          <div className="app-card p-4">
            <div className="flex justify-between">
              <div>
                <p className="text-xs text-app-muted">Activity Snapshot</p>
                <p className="text-xl font-bold">{wallet.deposits.length + wallet.withdrawals.length} Records</p>
              </div>
              <History className="h-8 w-8 rounded-lg bg-app-accent-soft p-1.5 text-app-warn" />
            </div>
            <div className="mt-2 space-y-1 text-xs">
              <p className="flex justify-between">
                <span>Completed</span>
                <span>
                  {completed + wallet.withdrawals.filter((w) => w.status === "paid" || w.status === "approved").length}
                </span>
              </p>
              <p className="flex justify-between">
                <span>Pending</span>
                <span>{pending + wallet.withdrawals.filter((w) => w.status === "pending").length}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="history" className="overflow-hidden rounded-2xl bg-app-ink text-app-ink-text">
        <div className="flex flex-col items-start justify-between gap-3 p-4 sm:flex-row">
          <div>
            <h2 className="font-semibold">Transaction History</h2>
            <p className="text-xs text-app-ink-muted">
              Records account activity in real time and keeps a rolling 30-day history.
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={exportHistory}
            className="flex items-center gap-1 rounded-lg bg-app-ink-text/10 px-3 py-1.5 text-xs"
          >
            <Download className="h-3 w-3" />
            Export
          </Button>
        </div>
        <div className="flex flex-col gap-2 px-4 pb-3 sm:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-lg bg-app-ink-text/5 px-3 py-2 text-xs">
            <Search className="h-3 w-3" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by symbol or id"
              className="w-full bg-transparent outline-none"
            />
          </label>
          <select
            aria-label="Transaction status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg bg-app-ink px-3 text-xs"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        <div className="space-y-3 p-4">
          {wallet.withdrawals
            .filter(
              (w) =>
                `${w.network} ${w.id} ${w.address}`.toLowerCase().includes(search.toLowerCase()) &&
                (status === "all" ||
                  (status === "completed" ? ["approved", "paid"].includes(w.status) : w.status === "pending")),
            )
            .map((w) => (
              <div key={w.id} className="rounded-lg border border-app-ink-muted/20 bg-app-ink-text/5 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">
                    {DEPOSIT_NETWORKS.find((n) => n.code === w.network)?.label ?? w.network}
                  </p>
                  <span
                    className={
                      w.status === "rejected"
                        ? "text-destructive"
                        : w.status === "pending"
                          ? "text-app-accent"
                          : "text-app-up"
                    }
                  >
                    {w.status === "pending" ? "Pending Approval" : w.status.charAt(0).toUpperCase() + w.status.slice(1)}
                  </span>
                </div>
                <p className="break-all text-xs text-app-ink-muted">
                  {w.address}
                  <br />
                  {w.id}
                </p>
                <div className="flex justify-between text-sm">
                  <span>WITHDRAWAL</span>
                  <b>${Number(w.amount_usd).toFixed(2)}</b>
                </div>
                <p className="border-t border-app-ink-muted/20 pt-3 text-xs text-app-ink-muted">
                  {new Date(w.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          {records.map((d) => (
            <Button
              key={d.id}
              variant="ghost"
              onClick={() => {
                if (!wallet.testMode && d.pay_address) {
                  setSelected(d);
                  setDepositOpen(true);
                }
              }}
              className="h-auto w-full whitespace-normal rounded-lg border border-app-ink-muted/20 bg-app-ink-text/5 p-4 text-left hover:bg-app-ink-text/10"
            >
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">
                    {DEPOSIT_NETWORKS.find((n) => n.code === d.pay_currency)?.label ?? d.pay_currency}
                  </p>
                  <span
                    className={
                      d.status === "finished"
                        ? "text-app-up"
                        : ["failed", "expired"].includes(d.status)
                          ? "text-destructive"
                          : "text-app-accent"
                    }
                  >
                    {statusLabel(d.status)}
                  </span>
                </div>
                <p className="break-all text-xs text-app-ink-muted">
                  {d.pay_address ?? "Deposit request"}
                  <br />
                  {d.payment_id ?? d.id}
                </p>
                <div className="flex justify-between text-sm">
                  <span>DEPOSIT</span>
                  <b>${Number(d.requested_usd).toFixed(2)}</b>
                </div>
                <p className="border-t border-app-ink-muted/20 pt-3 text-xs text-app-ink-muted">
                  {new Date(d.created_at).toLocaleString()}
                </p>
              </div>
            </Button>
          ))}
          {!records.length && !wallet.withdrawals.length && (
            <div className="grid place-items-center gap-2 p-10 text-center">
              <AlertCircle className="h-6 w-6 text-app-ink-muted" />
              <p className="text-sm font-semibold">
                {wallet.deposits.length ? "No matching transactions" : "No transactions yet"}
              </p>
            </div>
          )}
        </div>
      </section>
      {wallet.testEnabled && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">
            Bot Trading History <span className="text-xs font-semibold text-app-warn"></span>
          </h2>
          {wallet.testSessions.map((s) => (
            <div key={s.id} className="app-card flex flex-wrap justify-between gap-3 p-4 text-sm">
              <span>
                {s.symbol} · {s.status} · {s.reason}
              </span>
              <b className={Number(s.pnl) >= 0 ? "text-app-up" : "text-app-down"}>
                {Number(s.pnl) >= 0 ? "+" : "-"}${Math.abs(Number(s.pnl)).toFixed(2)}
              </b>
            </div>
          ))}
        </section>
      )}
      <WithdrawDialog open={withdrawOpen} onOpenChange={setWithdrawOpen} balance={wallet.balance} />
      <DepositDialog open={depositOpen} onOpenChange={setDepositOpen} initial={selected} />
    </AppShell>
  );
}
