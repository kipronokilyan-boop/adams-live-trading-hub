import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/api-docs")({
  head: () => ({ meta: [
    { title: "API Documentation | NovexTrade" },
    { name: "description", content: 'Developer access to NovexTrade.' },
    { property: "og:title", content: "API Documentation | NovexTrade" },
    { property: "og:description", content: 'Developer access to NovexTrade.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="API Documentation" intro={'Developer access to NovexTrade.'} sections={[
      { h: 'Coming soon', p: 'Public API access is not available yet. Contact support for updates.' }
    ]} />,
});
