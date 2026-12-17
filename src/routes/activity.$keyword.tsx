import { createFileRoute, useRouter } from "@tanstack/react-router";

import { ActivityBrowser, listHref, parseListSearch } from "@/components/site/listing";
import { EVENTS } from "@/lib/site-data";

export const Route = createFileRoute("/activity/$keyword")({
  validateSearch: parseListSearch,
  head: ({ params }) => ({
    meta: [
      { title: `Search results for: ${params.keyword} | Ticketmaster SG` },
      { name: "description", content: `Events matching "${params.keyword}" on Ticketmaster SG.` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { keyword } = Route.useParams();
  const search = Route.useSearch();
  const router = useRouter();
  const needle = keyword.trim().toLowerCase();
  const found = EVENTS.filter((event) => event.title.toLowerCase().includes(needle));
  const base = `/activity/${encodeURIComponent(keyword)}`;
  return (
    <ActivityBrowser
      base={base}
      tab="all"
      events={found}
      search={search}
      heading={`Search results for: ${keyword}`}
      grouped
      onApply={(range) => {
        const next = { ...search };
        delete next.startDate;
        delete next.endDate;
        router.history.push(listHref(base, { ...next, ...range }));
      }}
    />
  );
}
