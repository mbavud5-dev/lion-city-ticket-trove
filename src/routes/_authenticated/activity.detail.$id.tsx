import { createFileRoute, notFound } from "@tanstack/react-router";

import { A, imageFallback } from "@/components/site/common";
import { findEvent, sessionRows } from "@/lib/site-utils";

export const Route = createFileRoute("/_authenticated/activity/detail/$id")({
  loader: ({ params }) => {
    const event = findEvent(params.id);
    if (!event) throw notFound();
    return { slug: event.slug };
  },
  head: ({ params }) => {
    const event = findEvent(params.id);
    const title = event ? `${event.title} | Ticketmaster SG` : "Event | Ticketmaster SG";
    return {
      meta: [
        { title },
        { name: "description", content: event ? `Dates, venue and sessions for ${event.title}.` : "Event details." },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: EventPage,
});

function EventPage() {
  const { id } = Route.useParams();
  const event = findEvent(id);
  if (!event) return null;
  const rows = sessionRows([event]);
  return (
    <section className="mainContent clearfix">
      <div className="container" id="content">
        <div className="row latestArticles mgt-16">
          <div className="col-12 mb-3">
            <A href="/activity">&lsaquo; All events</A>
          </div>
          <div className="col-lg-5 col-md-5 col-sm-12 col-xs-12 col-12 mb-3">
            <img
              className="img-fluid"
              src={event.img.src}
              width={event.img.w}
              height={event.img.h}
              fetchPriority="high"
              alt={event.title}
              onError={imageFallback}
            />
          </div>
          <div className="col-lg-7 col-md-7 col-sm-12 col-xs-12 col-12">
            <h1 className="h3 text-bold">{event.title}</h1>
            {event.label ? <div className="text-small date pt-1">{event.label}</div> : null}
            {event.venues.length ? (
              <div className="text-med-light pt-1">{event.venues.join(", ")}</div>
            ) : null}
            <h2 className="h5 text-bold mt-4">Sessions</h2>
            <div className="event-list">
              {rows.map((row) => (
                <div key={row.key} className="eventbl col-12">
                  <div className="row align-items-center">
                    <div className="col-lg-8 col-md-8 col-sm-8 col-xs-12 col-12">
                      <div className="text-small date">{row.date}</div>
                      <div className="text-bold pt-1">{row.title}</div>
                    </div>
                    <div className="col-lg-4 col-md-4 col-sm-4 col-xs-12 col-12 text-sm-end">
                      {row.note ? <span className="text-danger text-bold">{row.note}</span> : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-small text-med-light mt-4">
              Ticket sales for this event are not available in this version of the site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
