import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";

import { BannerHeader } from "@/components/site/BannerHeader";
import { DisplayToggle, EventTable, SessionCards, parseListSearch } from "@/components/site/listing";
import { EVENTS, VENUES } from "@/lib/site-data";
import { sessionRows } from "@/lib/site-utils";

export const Route = createFileRoute("/venues/$slug")({
  validateSearch: parseListSearch,
  loader: ({ params }) => {
    if (!VENUES.some((v) => v.slug === params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const venue = VENUES.find((v) => v.slug === params.slug);
    const name = venue?.title ?? "Venue";
    const title = `${name} | 2026-27 Events and Tickets | Guide and Info | Ticketmaster SG`;
    return {
      meta: [
        { title },
        { name: "description", content: `Events, tickets and information for ${name} in Singapore.` },
        { property: "og:title", content: title },
        { property: "og:description", content: `Events, tickets and information for ${name}.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: VenuePage,
});

function VenuePage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const venue = VENUES.find((v) => v.slug === slug);
  const [tab, setTab] = useState<"events" | "about">("events");
  if (!venue) return null;
  const rows = sessionRows(EVENTS.filter((event) => event.venueSlugs.includes(slug)));
  const base = `/venues/${slug}`;
  const tabLink = (id: "events" | "about", label: string) => (
    <li className="nav-item">
      <a
        className={"nav-link" + (tab === id ? " active" : "")}
        href={`#${id}`}
        role="tab"
        aria-selected={tab === id}
        aria-controls={id}
        onClick={(event) => {
          event.preventDefault();
          setTab(id);
        }}
      >
        {label}
      </a>
    </li>
  );
  return (
    <>
      <BannerHeader title={venue.title} banner={venue.banner} mobileBanner={venue.mobileBanner} />
      <section className="whiteNav shadow">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 pt-3 pt-sm-0">
              <nav className="navbar navbar-default d-block">
                <div className="navbar-header">
                  <ul className="nav items" id="whiteNavList" role="tablist">
                    {tabLink("events", "Events")}
                    {tabLink("about", "ABOUT")}
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <section className="mainContent clearfix box-shadow py-3">
        <div className="container tab-content" id="content">
          <div
            className={"row tab-pane fade" + (tab === "about" ? " show active" : "")}
            id="about"
            role="tabpanel"
          >
            <h2 className="black-heading mt-3">ABOUT</h2>
            <div
              className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12"
              dangerouslySetInnerHTML={{ __html: venue.about }}
            />
          </div>
          <div
            className={"row tab-pane fade" + (tab === "events" ? " show active" : "")}
            id="events"
            role="tabpanel"
          >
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
