import { createFileRoute, useRouter } from "@tanstack/react-router";

import { ActivityBrowser, listHref, parseListSearch } from "@/components/site/listing";
import { EVENTS } from "@/lib/site-data";

const LATEST = EVENTS.filter((event) => event.latest).sort((a, b) => a.lorder - b.lorder);
const TITLE = "New Onsales | Latest Events | Ticketmaster SG";

export const Route = createFileRoute("/activity/latest")({
  validateSearch: parseListSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: "Events that have just gone on sale in Singapore." },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: "Events that have just gone on sale in Singapore." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LatestPage,
});

function LatestPage() {
  const search = Route.useSearch();
  const router = useRouter();
  return (
    <ActivityBrowser
      base="/activity/latest"
      tab="latest"
      events={LATEST}
      search={search}
      grouped={false}
      onApply={(range) => {
        const next = { ...search };
        delete next.startDate;
        delete next.endDate;
        router.history.push(listHref("/activity/latest", { ...next, ...range }));
      }}
    />
  );
}
