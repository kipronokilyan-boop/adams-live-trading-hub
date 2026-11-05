import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [
    { title: "Cookie Policy | NovexTrade" },
    { name: "description", content: 'How NovexTrade uses cookies.' },
    { property: "og:title", content: "Cookie Policy | NovexTrade" },
    { property: "og:description", content: 'How NovexTrade uses cookies.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Cookie Policy" intro={'How NovexTrade uses cookies.'} sections={[
      { h: 'Essential cookies', p: 'Used to keep you signed in and secure your session.' },
      { h: 'Preferences', p: 'Remember settings such as your selected market.' }
    ]} />,
});
