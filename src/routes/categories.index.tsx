import { createFileRoute } from "@tanstack/react-router";

import { A, imageFallback } from "@/components/site/common";
import { CATEGORIES } from "@/lib/site-data";

const TITLE = "Find Tickets | Sports, Concerts, Festivals in 2026-27 | Ticketmaster SG";

export const Route = createFileRoute("/categories/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: "Find tickets by category: concerts, sports, arts, theatre, comedy and family entertainment." },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: "Find tickets by category." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <section className="mainContent clearfix">
      <div className="container" id="content">
        <div className="row latestArticles">
          <div className="mgt-16 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12" id="categoriesPage">
            <div className="panel-heading">Categories</div>
            <div className="panel-body">
              <div className="row mgt-16">
                {CATEGORIES.map((category) => (
                  <div
                    key={category.slug}
                    className="col-lg-4 col-md-4 col-sm-6 col-xs-12 col-12 eventContainer"
                  >
                    <div className="thumbnails">
                      <A href={`/categories/${category.slug}`}>
                        <div className="thumb-shadow">
                          <img
                            src={category.img.src}
                            width={category.img.w}
                            height={category.img.h}
                            alt={category.title}
                            title={category.title}
                            onError={imageFallback}
                          />
                        </div>
                        <div className="data">
                          <div className="multi_ellipsis">{category.title}</div>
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
