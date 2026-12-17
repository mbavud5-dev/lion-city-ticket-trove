import { createFileRoute, notFound } from "@tanstack/react-router";

import { BannerHeader } from "@/components/site/BannerHeader";
import { DisplayToggle, EventTable, SessionCards, parseListSearch } from "@/components/site/listing";
import { CATEGORIES, EVENTS } from "@/lib/site-data";
import { categoriesOf, sessionRows } from "@/lib/site-utils";

export const Route = createFileRoute("/categories/$slug")({
  validateSearch: parseListSearch,
  loader: ({ params }) => {
    const category = CATEGORIES.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    return { slug: category.slug };
  },
  head: ({ params }) => {
    const category = CATEGORIES.find((c) => c.slug === params.slug);
    const name = category?.title ?? "Category";
    const title = `Buy ${name} Tickets | Events, Listings and Schedules 2026-27 | Ticketmaster SG`;
    return {
      meta: [
        { title },
        { name: "description", content: `Find ${name} events and tickets in Singapore.` },
        { property: "og:title", content: title },
        { property: "og:description", content: `Find ${name} events and tickets in Singapore.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return null;
  const rows = sessionRows(EVENTS.filter((event) => categoriesOf(event).includes(slug)));
  const base = `/categories/${slug}`;
  return (
    <>
      <BannerHeader title={category.title} banner={category.banner} mobileBanner={category.mobileBanner} />
      <section className="whiteNav shadow">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 pt-3 pt-sm-0">
              <nav className="navbar navbar-default d-block">
                <div className="navbar-header">
                  <ul className="nav items" id="whiteNavList">
                    <li className="nav-item">
                      <span className="nav-link active">Events</span>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <section className="mainContent box-shadow py-3">
        <div className="container" id="content">
          <div className="row">
            {rows.length ? (
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 d-flex justify-content-end">
                <DisplayToggle base={base} search={search} />
              </div>
            ) : null}
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
              <div className="row listing-container">
                {rows.length === 0 ? (
                  <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 mgt-16">
                    <div className="alert alert-info text-center">Stay tuned</div>
                  </div>
                ) : search.type === "table" ? (
                  <EventTable rows={rows} />
                ) : (
                  <SessionCards rows={rows} />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
