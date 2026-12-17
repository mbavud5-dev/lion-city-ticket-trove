import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News | Ticketmaster SG" },
      { name: "description", content: "News from Ticketmaster SG." },
      { property: "og:title", content: "News | Ticketmaster SG" },
      { property: "og:description", content: "News from Ticketmaster SG." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <section className="mainContent clearfix funcContent mgt-10" id="newsPage">
      <div className="container" id="content">
        <div className="row latestArticles">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
            <div className="page-header">
              <h2 className="text-left header-label">News</h2>
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12" id="newslist">
            <p className="m-3 text-center">There is no news at this time. Please stay tuned.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
