import { createFileRoute } from "@tanstack/react-router";

import { A, imageFallback } from "@/components/site/common";
import { VENUES } from "@/lib/site-data";

export const Route = createFileRoute("/venues/")({
  head: () => ({
    meta: [
      { title: "Venues | Ticketmaster SG" },
      { name: "description", content: "Venues in Singapore where you can buy tickets with Ticketmaster SG." },
      { property: "og:title", content: "Venues | Ticketmaster SG" },
      { property: "og:description", content: "Venues in Singapore where you can buy tickets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VenuesPage,
});

function VenuesPage() {
  return (
    <section className="mainContent clearfix">
      <div className="container" id="content">
        <div className="row latestArticles">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12" id="venuesPage">
            <div className="panel-heading">Venues</div>
            <div className="panel-body">
              <div className="row mgt-16">
                {VENUES.map((venue) => (
                  <div
                    key={venue.slug}
                    className="col-lg-2 col-md-3 col-sm-3 col-xs-6 col-6 eventContainer"
                  >
                    <div className="thumbnails avatar">
                      <A href={`/venues/${venue.slug}`}>
                        <div className="thumb-shadow">
                          <img
                            src={venue.img.src}
                            width={venue.img.w}
                            height={venue.img.h}
                            loading="lazy"
                            alt={venue.title}
                            title={venue.title}
                            onError={imageFallback}
                          />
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
        </div>
      </div>
    </section>
  );
}
