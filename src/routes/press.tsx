import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/press")({
  head: () => ({ meta: [
    { title: "Press | NovexTrade" },
    { name: "description", content: 'News and media resources.' },
    { property: "og:title", content: "Press | NovexTrade" },
    { property: "og:description", content: 'News and media resources.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Press" intro={'News and media resources.'} sections={[
      { h: 'Media enquiries', p: 'Email support@novextrade.com.' }
    ]} />,
});
