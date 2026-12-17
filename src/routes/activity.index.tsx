import { createFileRoute, useRouter } from "@tanstack/react-router";

import { ActivityBrowser, listHref, parseListSearch } from "@/components/site/listing";
import { EVENTS } from "@/lib/site-data";

const TITLE = "Latest Events | Listings and Schedules 2026-27 | Ticketmaster SG";

export const Route = createFileRoute("/activity/")({
  validateSearch: parseListSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: "Browse all upcoming events, concerts and shows in Singapore on Ticketmaster SG." },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: "Browse all upcoming events, concerts and shows in Singapore." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ActivityPage,
});

function ActivityPage() {
  const search = Route.useSearch();
  const router = useRouter();
  return (
    <ActivityBrowser
      base="/activity"
      tab="all"
      events={EVENTS}
      search={search}
      grouped
      onApply={(range) => {
        const next = { ...search };
        delete next.startDate;
        delete next.endDate;
        router.history.push(listHref("/activity", { ...next, ...range }));
      }}
    />
  );
}
