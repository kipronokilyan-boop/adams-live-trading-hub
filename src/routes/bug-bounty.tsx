import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/bug-bounty")({
  head: () => ({ meta: [
    { title: "Bug Bounty | NovexTrade" },
    { name: "description", content: 'Help us keep NovexTrade safe.' },
    { property: "og:title", content: "Bug Bounty | NovexTrade" },
    { property: "og:description", content: 'Help us keep NovexTrade safe.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Bug Bounty" intro={'Help us keep NovexTrade safe.'} sections={[
      { h: 'Report an issue', p: 'Email support@novextrade.com with steps to reproduce.' },
      { h: 'Rules', p: "Do not access other users' data or disrupt the service." }
    ]} />,
});
