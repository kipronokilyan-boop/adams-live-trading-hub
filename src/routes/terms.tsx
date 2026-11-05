import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms of Service | NovexTrade" },
    { name: "description", content: 'The rules for using NovexTrade.' },
    { property: "og:title", content: "Terms of Service | NovexTrade" },
    { property: "og:description", content: 'The rules for using NovexTrade.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Terms of Service" intro={'The rules for using NovexTrade.'} sections={[
      { h: 'Accounts', p: 'You must provide accurate details and keep your login secure.' },
      { h: 'Trading risk', p: 'Crypto trading carries risk of loss. Past results do not guarantee future returns.' },
      { h: 'Withdrawals', p: 'Withdrawal requests are reviewed before payout.' }
    ]} />,
});
