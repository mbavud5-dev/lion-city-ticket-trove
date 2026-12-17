import { createFileRoute } from "@tanstack/react-router";

import { PolicyPage } from "@/components/site/PolicyPage";
import terms from "@/content/terms-of-use";

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Ticketmaster SG" },
      { name: "description", content: "The terms that govern the use of the Ticketmaster SG website." },
      { property: "og:title", content: "Terms of Use | Ticketmaster SG" },
      { property: "og:description", content: "The terms that govern the use of the Ticketmaster SG website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PolicyPage html={terms} />,
});
