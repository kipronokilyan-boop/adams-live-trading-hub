import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/status")({
  head: () => ({ meta: [
    { title: "System Status | NovexTrade" },
    { name: "description", content: 'Current platform status.' },
    { property: "og:title", content: "System Status | NovexTrade" },
    { property: "og:description", content: 'Current platform status.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="System Status" intro={'Current platform status.'} sections={[
      { h: 'All systems operational', p: 'Trading, deposits and accounts are running normally.' }
    ]} />,
});
