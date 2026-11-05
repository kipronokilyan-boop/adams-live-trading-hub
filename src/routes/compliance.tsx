import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/compliance")({
  head: () => ({ meta: [
    { title: "Compliance | NovexTrade" },
    { name: "description", content: 'Our commitment to responsible operation.' },
    { property: "og:title", content: "Compliance | NovexTrade" },
    { property: "og:description", content: 'Our commitment to responsible operation.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Compliance" intro={'Our commitment to responsible operation.'} sections={[
      { h: 'Verification', p: 'We may ask for identity checks to prevent fraud.' },
      { h: 'Monitoring', p: 'Suspicious activity is reviewed and may be restricted.' }
    ]} />,
});
