import { useRouter } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, CSSProperties, SyntheticEvent } from "react";

import type { Card } from "@/lib/site-data";

export const NAV_CATEGORIES = [
  { id: "3", href: "/categories/concerts", label: "Concerts" },
  { id: "4", href: "/categories/sports", label: "Sports" },
  { id: "38", href: "/categories/arts-theatre-comedy", label: "Arts, Theatre & Comedy" },
  { id: "39", href: "/categories/family-entertainment", label: "Family Entertainment" },
];

export const HELP_URL = "https://help.ticketmaster.sg/";
export const CONTACT_URL = "https://help.ticketmaster.sg/hc/en-us/requests/new?ticket_form_id=6418821778065";
export const PRIVACY_URL = "https://privacy.ticketmaster.sg/privacy-policy";
export const LOGO = "/site-assets/images/logo/internet.svg";
export const NO_IMAGE = "/site-assets/images/no-image1.png";

export const CHEVRON =
  "M6.99 9.16a.6.6 0 00-.4-.16.6.6 0 00-.42.16.5.5 0 00-.17.37c0 .14.07.28.17.37l5.45 4.92c.04.06.09.1.15.15.14.05.3.05.44 0a.6.6 0 00.18-.11l5.45-4.92a.5.5 0 00.16-.37.5.5 0 00-.16-.37.6.6 0 00-.41-.16.6.6 0 00-.41.16l-5.03 4.46-5-4.5z";
export const BUBBLE =
  "M9.93 16.41c.23-.35.75-1.26.74-1.24.31-.48.85-.7 1.35-.7h6c.3 0 .48-.18.48-.48V7.01c0-.31-.19-.51-.49-.51H6c-.3 0-.49.2-.49.5v7c0 .3.18.47.49.47h1.78c.87 0 1.04.51 1.1 1.8l.02.4v.05c0 .4.01.59.04.73a3 3 0 001-1.04zm-3.94-.94c-.86 0-1.49-.62-1.49-1.48V7.01c0-.86.63-1.51 1.49-1.51H18c.86 0 1.49.65 1.49 1.5v7c0 .85-.63 1.47-1.48 1.47h-6c-.19 0-.41.09-.51.24.03-.05-.5.87-.75 1.26-.65.96-1.28 1.53-2.02 1.53-.46 0-.7-.33-.78-.8a5.38 5.38 0 01-.07-.96v-.05l-.02-.37c-.03-.7-.08-.85-.1-.85H6z";

/** In-app links navigate without a full reload; everything else is a normal link. */
export function A({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const router = useRouter();
  return (
    <a
      href={href}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          rest.target === "_blank" ||
          !href ||
          !href.startsWith("/") ||
          href.startsWith("//")
        ) {
          return;
        }
        event.preventDefault();
        router.history.push(href);
      }}
    />
  );
}

export function Chevron({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      width="1.5em"
      height="1.5em"
      viewBox="0 0 24 24"
    >
      <path d={CHEVRON} />
    </svg>
  );
}

export function imageFallback(event: SyntheticEvent<HTMLImageElement>) {
  if (!event.currentTarget.src.endsWith(NO_IMAGE)) event.currentTarget.src = NO_IMAGE;
}

export function EventCards({ cards, bare = false }: { cards: Card[]; bare?: boolean }) {
  const items = (
    <>
      {cards.map((card) => (
        <div key={card.href} className="col-lg-4 col-md-4 col-sm-6 col-xs-12 col-12 eventContainer">
          <div className="thumbnails">
            <A className="" href={card.href}>
              <div className="thumb-shadow">
                <img
                  src={card.img.src}
                  width={card.img.w}
                  height={card.img.h}
                  loading="lazy"
                  alt={card.title}
                  title={card.title}
                  onError={imageFallback}
                />
                <Chevron className="gmoWZn" />
              </div>
              <div className="data">
                <div className="date">{card.date}</div>
                <div className="multi_ellipsis">{card.title}</div>
              </div>
            </A>
          </div>
        </div>
      ))}
    </>
  );
  return bare ? items : <div className="row">{items}</div>;
}
