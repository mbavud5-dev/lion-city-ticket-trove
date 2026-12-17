import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { A, Chevron, EventCards } from "@/components/site/common";
import { BannerCarousel } from "@/components/site/BannerCarousel";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HOME_LATEST, HOME_UPCOMING, HOME_VENUES, TOP_PICKS } from "@/lib/site-data";
import { imageFallback } from "@/components/site/common";

const TITLE = "Tickets | Sports, Concerts, Festivals | Ticketmaster SG";
const DESCRIPTION =
  "Discover events | Buy tickets for Sports, Festivals and Music | Event listings | Venue info and much more!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [tab, setTab] = useState<"upcoming" | "latest">("upcoming");
  return (
    <SiteLayout>
        {/* start: banner */}
        <BannerCarousel />
        {/* end: banner */}
        {/* MAIN CONTENT SECTION */}
        <div className="container">
          <section id="topPicks" className="mainContent clearfix section-pd">
            <div className="row">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="page-header">
                  <h2 className="header-label">Top Picks</h2>
                </div>
              </div>
            </div>
            <div className="row latestArticles">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="row">
                  {(
                    [
                      ["col-md-1-5 col-sm-4 col-xs-12 col-12 visible-table ", "desktop"],
                      ["col-lg-4 col-md-4 col-sm-4 col-xs-12 col-12 visible-desktop", "desktop"],
                      ["col-md-1-5 col-sm-4 col-xs-12 col-12 hidden-desktop", "mobile"],
                    ] as const
                  ).map(([className, variant]) =>
                    TOP_PICKS.map((pick) => (
                      <div key={className + pick.href} className={className}>
                        <A className="thumbnail" href={pick.href}>
                          <div className="thumb-shadow">
                            <img
                              src={pick[variant].src}
                              width={pick[variant].w}
                              height={pick[variant].h}
                              loading="lazy"
                              alt={pick.title}
                            />
                            <Chevron className="gmoWZn" />
                          </div>
                        </A>
                      </div>
                    )),
                  )}
                </div>
              </div>
            </div>
          </section>
          <div className="leaderboard_banner banner_space">
            <div id="leaderboard-1" className="banner-container text-center" />
            <div className="adsdisclaimer">Advertisement</div>
          </div>
          <section id="latestActivity" className="mainContent clearfix section-pd">
            <div className="row latestArticles">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="page-header">
                  <h2 className="text-left header-label">Popular Events</h2>
                  <A className=" more" href="/activity">
                    See All Events
                  </A>
                </div>
                <ul
                  className="nav nav-pills col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12"
                  role="tablist"
                >
                  <li className="nav-item" role="presentation">
                    <A
                      id="upcoming-activity-tab"
                      className={tab === "upcoming" ? "active" : ""}
                      href="#upcoming-activity"
                      role="tab"
                      aria-controls="upcoming-activity"
                      aria-selected={tab === "upcoming"}
                      onClick={(event) => {
                        event.preventDefault();
                        setTab("upcoming");
                      }}
                    >
                      What's On
                    </A>
                  </li>
                  <li className="nav-item" role="presentation">
                    <A
                      id="latest-selling-tab"
                      className={tab === "latest" ? "active" : ""}
                      href="#latest-selling"
                      role="tab"
                      aria-controls="latest-selling"
                      aria-selected={tab === "latest"}
                      onClick={(event) => {
                        event.preventDefault();
                        setTab("latest");
                      }}
                    >
                      New Onsales
                    </A>
                  </li>
                </ul>
              </div>
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="row tab-content">
                  <div
                    className={
                      "col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 tab-pane fade in" +
                      (tab === "upcoming" ? " active show" : "")
                    }
                    id="upcoming-activity"
                    role="tabpanel"
                    aria-labelledby="upcoming-activity-tab"
                  >
                    <EventCards cards={HOME_UPCOMING} />
                  </div>
                  <div
                    className={
                      "col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 tab-pane fade in" +
                      (tab === "latest" ? " active show" : "")
                    }
                    id="latest-selling"
                    role="tabpanel"
                    aria-labelledby="latest-selling-tab"
                  >
                    <EventCards cards={HOME_LATEST} />
                  </div>
                </div>
              </div>
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <A className="text-primary" href="/activity">
                  <div className="btn btn-more text-center">More Events</div>
                </A>
              </div>
            </div>
          </section>
          <section id="venueHome" className="mainContent clearfix section-pd">
            <div className="row latestArticles">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="page-header">
                  <h2 className="text-left header-label">Venues</h2>
                  <A className=" more" href="/venues" title="See All Venues">
                    See All Venues
                  </A>
                </div>
              </div>
              <div
                id="venuesList"
                className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 mgt-16"
              >
                <div className="row avatar">
                  {HOME_VENUES.map((venue) => (
                    <div key={venue.href} className="col-lg-2 col-md-3 col-sm-4 col-xs-6 col-6">
                      <div className="thumbnails avatar">
                        <A className="" href={venue.href} title={venue.title}>
                          <div className="thumb-shadow">
                            <img
                              className=""
                              src={venue.img.src}
                              width={venue.img.w}
                              height={venue.img.h}
                              loading="lazy"
                              alt={venue.title}
                              title={venue.title}
                              onError={imageFallback}
                            />
                            <Chevron className="gmoWZn" />
                          </div>
                          <div className="data">
                            <div className="multi_ellipsis">{venue.title}</div>
                          </div>
                        </A>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
    </SiteLayout>
  );
}
