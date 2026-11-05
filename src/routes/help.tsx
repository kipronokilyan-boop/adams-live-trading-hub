import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [
    { title: "Help Center | NovexTrade" },
    { name: "description", content: 'Answers to common questions.' },
    { property: "og:title", content: "Help Center | NovexTrade" },
    { property: "og:description", content: 'Answers to common questions.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Help Center" intro={'Answers to common questions.'} sections={[
      { h: 'Depositing', p: 'Open Wallet → Deposit Funds, pick a network and send the exact amount shown.' },
      { h: 'Withdrawing', p: 'Open Wallet → Withdraw Funds. Requests are reviewed before payout.' },
      { h: 'Trading bot', p: 'Open Trade Live, choose a bot, pair and amount, save, then start.' }
    ]} />,
});
