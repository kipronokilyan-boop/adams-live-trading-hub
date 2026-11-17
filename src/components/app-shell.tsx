import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  BriefcaseBusiness,
  ChevronDown,
  Clock,
  CreditCard,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  TrendingUp,
  User,
  X,
  ShieldCheck,
} from "lucide-react";
import { useAuthSession, useSignOut } from "@/components/auth-session";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { getAdminAccess } from "@/lib/admin.functions";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: BriefcaseBusiness },
  { to: "/trade", label: "Markets", icon: TrendingUp },
  { to: "/trade-live", label: "Trade Live", icon: Clock },
  { to: "/wallet", label: "Wallet", icon: CreditCard },
] as const;

export function useDisplayName() {
  const { user } = useAuthSession();
  const m = (user?.user_metadata ?? {}) as Record<string, string>;
  const name = [m["first_name"], m["last_name"]].filter(Boolean).join(" ");
  return name || user?.email?.split("@")[0] || "Trader";
}

function NavLabel({ label }: { label: string }) {
  if (label !== "Trade Live") return <>{label}</>;
  return (
    <>
      Trade <span className="text-app-up">Live</span>
    </>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const name = useDisplayName();
  const signOut = useSignOut();
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { user } = useAuthSession();
  const { data: isAdmin } = useQuery({ queryKey: ['admin-access', user?.id], queryFn: () => getAdminAccess(), enabled: Boolean(user), staleTime: 60000 });
  return (
    <div className="novex-app min-h-screen bg-app-bg text-app-text">
      <header className="sticky top-0 z-30 border-b border-app-border bg-app-card/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3 text-xl font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-app-brand text-app-ink-text">
              <TrendingUp className="h-5 w-5" />
            </span>
            NovexTrade
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-app-muted transition-colors hover:text-app-text"
                activeProps={{ className: "bg-app-accent-soft !text-app-brand" }}
              >
                <Icon className="h-4 w-4" />
                <NavLabel label={label} />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Moon className="hidden h-5 w-5 text-app-muted sm:block" aria-hidden />
            <div className="relative">
              <Button
                variant="ghost"
                onClick={() => setMenu(!menu)}
                className="h-10 gap-2 px-1 text-sm hover:bg-app-soft"
                aria-label="Account menu"
                aria-expanded={menu}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-app-border bg-app-soft font-semibold text-app-brand">
                  {name[0]?.toUpperCase()}
                </span>
                <span className="hidden max-w-36 truncate sm:inline">{name}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
              {menu && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-app-border bg-app-card p-1 shadow-lg">
                  <Link
                    to="/account"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-app-soft"
                  >
                    <User className="h-4 w-4" />
                    My Account
                  </Link>
                  {isAdmin && <Link to="/admin" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-app-soft"><ShieldCheck className="h-4 w-4" />Administration</Link>}
                  <Button
                    variant="ghost"
                    onClick={() => void signOut()}
                    className="w-full justify-start px-3 py-2 text-sm text-app-down hover:bg-app-soft"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobile(!mobile)}
              aria-label="Toggle menu"
              aria-expanded={mobile}
            >
              {mobile ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {mobile && (
          <nav className="grid grid-cols-2 gap-2 border-t border-app-border p-3 lg:hidden">
            {nav.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobile(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
                activeProps={{ className: "bg-app-accent-soft text-app-brand" }}
              >
                <Icon className="h-4 w-4" />
                <NavLabel label={label} />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 pb-24 sm:px-8 sm:py-8">
        {children}
      </main>
      <Link
        to="/contact"
        aria-label="Chat with support"
        className="app-support fixed bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-app-brand text-app-ink-text"
      >
        <MessageCircle className="h-5 w-5" />
      </Link>
    </div>
  );
}

export function StatCard({
  label,
  value,
  note,
  tone = "text-app-text",
  icon,
}: {
  label: string;
  value: ReactNode;
  note?: string;
  tone?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="app-card p-5 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="app-label">{label}</p>
          <p className={`mt-3 text-3xl font-bold ${tone}`}>{value}</p>
        </div>
        {icon && (
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-app-accent-soft text-app-accent">
            {icon}
          </span>
        )}
      </div>
      {note && <p className="mt-4 text-app-muted">{note}</p>}
    </div>
  );
}

export const money = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
