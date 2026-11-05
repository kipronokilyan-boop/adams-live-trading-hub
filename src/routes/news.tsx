import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: [
    { title: "News | NovexTrade" },
    { name: "description", content: 'Latest NovexTrade updates.' },
    { property: "og:title", content: "News | NovexTrade" },
    { property: "og:description", content: 'Latest NovexTrade updates.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="News" intro={'Latest NovexTrade updates.'} sections={[
      { h: 'Platform launch', p: 'NovexTrade now supports crypto deposits in BTC, USDT TRC20 and USDT ERC20.' }
    ]} />,
});
