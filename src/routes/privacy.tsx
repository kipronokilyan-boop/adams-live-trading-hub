import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | NovexTrade" },
    { name: "description", content: 'How NovexTrade handles your information.' },
    { property: "og:title", content: "Privacy Policy | NovexTrade" },
    { property: "og:description", content: 'How NovexTrade handles your information.' },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <InfoPage title="Privacy Policy" intro={'How NovexTrade handles your information.'} sections={[
      { h: 'What we collect', p: 'Your name, email, phone, country and account activity.' },
      { h: 'How we use it', p: 'To run your account, process deposits and withdrawals, and keep the platform secure.' },
      { h: 'Your choices', p: 'Contact support to update or delete your data.' }
    ]} />,
});
