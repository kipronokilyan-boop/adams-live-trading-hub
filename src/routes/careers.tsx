import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [
    { title: "Careers | NovexTrade" },
    { name: "description", content: 'Build the future of trading with us.' },
    { property: "og:title", content: "Careers | NovexTrade" },
    { property: "og:description", content: 'Build the future of trading with us.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Careers" intro={'Build the future of trading with us.'} sections={[
      { h: 'Open roles', p: 'There are no open positions right now. Send your CV to support@novextrade.com.' }
    ]} />,
});
