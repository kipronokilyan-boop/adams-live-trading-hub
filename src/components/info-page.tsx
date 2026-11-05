import { Link } from "@tanstack/react-router";

export function InfoPage({ title, intro, sections }: { title: string; intro: string; sections: { h: string; p: string }[] }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-lg font-bold">NovexTrade</Link>
          <nav className="flex gap-5 text-sm text-muted-foreground">
            <Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/login">Sign In</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{intro}</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.h}><h2 className="text-xl font-semibold">{s.h}</h2><p className="mt-2 leading-relaxed text-muted-foreground">{s.p}</p></section>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted-foreground">Questions? Email <a className="underline" href="mailto:support@novextrade.com">support@novextrade.com</a>.</p>
      </main>
    </div>
  );
}
