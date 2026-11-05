import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/security")({
  head: () => ({ meta: [
    { title: "Security | NovexTrade" },
    { name: "description", content: 'How we protect your account and funds.' },
    { property: "og:title", content: "Security | NovexTrade" },
    { property: "og:description", content: 'How we protect your account and funds.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Security" intro={'How we protect your account and funds.'} sections={[
      { h: 'Account protection', p: 'Passwords are securely stored and checked against known leaks.' },
      { h: 'Payments', p: 'Crypto deposits are confirmed with our payment provider before crediting.' }
    ]} />,
});
