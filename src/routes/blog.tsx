import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [
    { title: "Blog | NovexTrade" },
    { name: "description", content: 'Insights on markets and trading.' },
    { property: "og:title", content: "Blog | NovexTrade" },
    { property: "og:description", content: 'Insights on markets and trading.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Blog" intro={'Insights on markets and trading.'} sections={[
      { h: 'Getting started', p: 'Learn the basics of setting up your first trading bot in our Help Center.' }
    ]} />,
});
