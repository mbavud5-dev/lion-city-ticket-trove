import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";
import purchase from "@/content/purchase";

export const Route = createFileRoute("/purchase")({
  head: () => ({
    meta: [
      { title: "Purchase Policy | Ticketmaster SG" },
      { name: "description", content: "The terms and conditions that apply to ticket purchases on Ticketmaster SG." },
      { property: "og:title", content: "Purchase Policy | Ticketmaster SG" },
      { property: "og:description", content: "Terms and conditions for ticket purchases." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PolicyPage html={purchase} />,
});
