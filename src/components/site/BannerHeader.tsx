import type { Img } from "@/lib/site-data";

/** The dark picture strip with the page name that tops category and venue pages. */
export function BannerHeader({
  title,
  banner,
  mobileBanner,
}: {
  title: string;
  banner: Img | null;
  mobileBanner: Img | null;
}) {
  const shade = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6))";
  const desktop = banner ?? mobileBanner;
  const phone = mobileBanner ?? banner;
  return (
    <section className="event-banner">
      {desktop ? (
        <div
          className="large-banner d-none d-sm-block"
          style={{ backgroundImage: `${shade}, url(${desktop.src})` }}
        >
          {" "}
        </div>
      ) : null}
      {phone ? (
        <div
          className="small-banner d-block d-sm-none"
          style={{ backgroundImage: `${shade}, url(${phone.src})` }}
        >
          {" "}
        </div>
      ) : null}
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
            <div className="masthead-wrap">
              <div className="masthead-text">
                <h1>{title}</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
