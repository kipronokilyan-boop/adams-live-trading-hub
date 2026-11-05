import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/risk-disclosure")({
  head: () => ({ meta: [
    { title: "Risk Disclosure | NovexTrade" },
    { name: "description", content: 'Understand the risks before you trade.' },
    { property: "og:title", content: "Risk Disclosure | NovexTrade" },
    { property: "og:description", content: 'Understand the risks before you trade.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Risk Disclosure" intro={'Understand the risks before you trade.'} sections={[
      { h: 'Volatility', p: 'Crypto prices can move sharply and quickly.' },
      { h: 'Automated trading', p: 'Bots follow rules and cannot prevent losses.' },
      { h: 'Only invest what you can afford to lose', p: 'Never trade with money you need.' }
    ]} />,
});
