import { useEffect, useRef, useState } from "react";

import { A, Chevron, EventCards, imageFallback } from "@/components/site/common";
import type { Card, Img, SiteEvent } from "@/lib/site-data";
import { fromSiteDate, inRange, monthGroups, toSiteDate, TODAY } from "@/lib/site-utils";

export type ListSearch = { type?: "table"; startDate?: string; endDate?: string };

/** Reads ?type, ?startDate and ?endDate the way the site writes them (DD-MM-YYYY). */
export function parseListSearch(search: Record<string, unknown>): ListSearch {
  const out: ListSearch = {};
  if (search["type"] === "table") out.type = "table";
  const start = search["startDate"];
  const end = search["endDate"];
  if (typeof start === "string" && fromSiteDate(start)) out.startDate = start;
  if (typeof end === "string" && fromSiteDate(end)) out.endDate = end;
  return out;
}

export function listHref(base: string, search: ListSearch): string {
  const params = new URLSearchParams();
  if (search.type) params.set("type", search.type);
  if (search.startDate) params.set("startDate", search.startDate);
  if (search.endDate) params.set("endDate", search.endDate);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

export type Row = {
  key: string;
  href: string;
  img: Img;
  date: string;
  title: string;
  venue?: string;
  note?: string | null;
};

export function eventToCard(event: SiteEvent): Card {
  return {
    href: `/activity/detail/${event.slug}`,
    title: event.title,
    img: event.img,
    ...(event.label ? { date: event.label } : {}),
  };
}

/** The card / table switch shown above a listing. */
export function DisplayToggle({
  base,
  search,
  children,
}: {
  base: string;
  search: ListSearch;
  children?: React.ReactNode;
}) {
  const isTable = search.type === "table";
  const cardSearch: ListSearch = { ...search };
  delete cardSearch.type;
  return (
    <ul className="list-group list-group-horizontal border-0 display-type">
      {children}
      <li className={"list-group-item border-0" + (isTable ? "" : " active")} data-type="card">
        <A href={listHref(base, cardSearch)} aria-label="Card view">
          <i aria-hidden="true" className="fa fa-th-large"></i>
        </A>
      </li>
      <li className={"list-group-item border-0" + (isTable ? " active" : "")} data-type="table">
        <A href={listHref(base, { ...search, type: "table" })} aria-label="List view">
          <i aria-hidden="true" className="fa fa-list-ul"></i>
        </A>
      </li>
    </ul>
  );
}

/** Calendar button and date-range picker, writing the chosen days to the address. */
export function DateRangeFilter({
  search,
  onApply,
}: {
  search: ListSearch;
  onApply: (next: { startDate?: string; endDate?: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const startIso = fromSiteDate(search.startDate) ?? "";
  const endIso = fromSiteDate(search.endDate) ?? "";
  const [from, setFrom] = useState(startIso);
  const [to, setTo] = useState(endIso);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFrom(startIso);
    setTo(endIso);
  }, [startIso, endIso]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (event.target instanceof Node && !boxRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const text = startIso && endIso ? `${search.startDate} - ${search.endDate}` : startIso ? `${search.startDate} -` : "";
  const apply = () => {
    const next: { startDate?: string; endDate?: string } = {};
    if (from) next.startDate = toSiteDate(from);
    if (to) next.endDate = toSiteDate(to);
    setOpen(false);
    onApply(next);
  };

  return (
    <li className="list-group-item border-0 d-none d-sm-block" ref={boxRef} style={{ position: "relative" }}>
      <div className="input-group">
        <div className="input-group-prepend border" style={{ borderRadius: "2px 0 0 2px" }}>
          <button
            className="btn btn-sm m-0 text-dark"
            type="button"
            aria-label="Choose dates"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i className="fa fa-calendar" aria-hidden="true"></i>
          </button>
        </div>
        <input
          className="form-control"
          id="dateRange"
          name="dateRange"
          placeholder="Select date range"
          readOnly
          type="text"
          value={text}
          aria-label="Date range"
          onClick={() => setOpen(true)}
        />
      </div>
      {open ? (
        <div
          role="dialog"
          aria-label="Select date range"
          className="bg-white border p-3 shadow"
          style={{ position: "absolute", right: 0, top: "100%", zIndex: 20, width: 280 }}
        >
          <label className="d-block mb-2 text-start" htmlFor="rangeFrom">
            From
            <input
              id="rangeFrom"
              type="date"
              className="form-control"
              min={TODAY}
              value={from}
              onChange={(event) => {
                setFrom(event.target.value);
                if (to && event.target.value > to) setTo("");
              }}
            />
          </label>
          <label className="d-block mb-3 text-start" htmlFor="rangeTo">
            To
            <input
              id="rangeTo"
              type="date"
              className="form-control"
              min={from || TODAY}
              value={to}
              onChange={(event) => setTo(event.target.value)}
            />
          </label>
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-sm btn-default"
              onClick={() => {
                setFrom("");
                setTo("");
                setOpen(false);
                onApply({});
              }}
            >
              Clear
            </button>
            <button type="button" className="btn btn-sm btn-default" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-sm btn-primary" onClick={apply}>
              Apply
            </button>
          </div>
        </div>
      ) : null}
    </li>
  );
}

/** One image card per session, with the sale note over the picture. */
export function SessionCards({ rows }: { rows: Row[] }) {
  return (
    <>
      {rows.map((row) => (
        <div
          key={row.key}
          className="col-lg-4 col-md-4 col-sm-6 col-xs-12 col-12 eventContainer"
        >
          <div className="thumbnails">
            <A href={row.href}>
              <div className="thumb-shadow">
                <img
                  src={row.img.src}
                  width={row.img.w}
                  height={row.img.h}
                  loading="lazy"
                  alt={row.title}
                  onError={imageFallback}
                />
                {row.note ? <div className="note-end event-unavailable">{row.note}</div> : null}
              </div>
              <div className="data">
                <div className="date">{row.date}</div>
                <div className="multi_ellipsis">{row.title}</div>
              </div>
            </A>
          </div>
        </div>
      ))}
    </>
  );
}

/** The list view: picture, date, title, venue and a "Find tickets" button. */
export function EventTable({ rows }: { rows: Row[] }) {
  return (
    <div className="event-list">
      {rows.map((row) => (
        <div key={row.key} className="eventbl col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
          <div className="row align-items-center">
            <div className="col-lg-2 col-md-2 col-sm-2 col-xs-3 col-3 d-none d-sm-block">
              <A href={row.href}>
                <img
                  className="img-fluid"
                  src={row.img.src}
                  width={row.img.w}
                  height={row.img.h}
                  loading="lazy"
                  alt={row.title}
                  onError={imageFallback}
                />
              </A>
            </div>
            <div className="col-lg-8 col-md-7 col-sm-7 col-xs-5 col-12 mb-2 mb-sm-0">
              <div className="text-small date">{row.date}</div>
              <div className="text-bold pt-1 pb-1">
                <A href={row.href}>{row.title}</A>
              </div>
              {row.venue ? <div className="text-small text-med-light">{row.venue}</div> : null}
              {row.note ? <div className="text-small text-danger">{row.note}</div> : null}
            </div>
            <div className="col-lg-2 col-md-3 col-sm-3 col-xs-12 col-12 text-center">
              <A className="btn btn-primary text-bold m-0" href={row.href}>
                Find tickets
              </A>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function eventRows(events: SiteEvent[]): Row[] {
  return events.map((event) => ({
    key: event.slug,
    href: `/activity/detail/${event.slug}`,
    img: event.img,
    date: event.label ?? "",
    title: event.title,
    venue: event.venues.join(", "),
  }));
}

/** Everything under the All / New Onsales tabs: toolbar, month groups or list. */
export function ActivityBrowser({
  base,
  tab,
  events,
  search,
  heading,
  grouped,
  onApply,
}: {
  base: string;
  tab: "all" | "latest";
  events: SiteEvent[];
  search: ListSearch;
  heading?: string;
  grouped: boolean;
  onApply: (next: { startDate?: string; endDate?: string }) => void;
}) {
  const shown = inRange(
    events,
    fromSiteDate(search.startDate),
    fromSiteDate(search.endDate),
  );
  const isTable = search.type === "table";
  const keep = (path: string) => listHref(path, search);
  return (
    <section className="mainContent clearfix">
      <div className="container" id="content">
        <div className="row align-items-start align-items-center latestArticles">
          <div className="col-lg-6 col-md-6 col-sm-6 col-xs-8 col-8">
            <ul className="nav nav-pills" role="tablist">
              <li className="nav-item">
                <A className={tab === "all" ? "active" : ""} href={keep("/activity")}>
                  All
                </A>
              </li>
              <li className="nav-item">
                <A className={tab === "latest" ? "active" : ""} href={keep("/activity/latest")}>
                  New Onsales
                </A>
              </li>
            </ul>
          </div>
          <div className="col d-flex justify-content-end">
            <DisplayToggle base={base} search={search}>
              <DateRangeFilter search={search} onApply={onApply} />
            </DisplayToggle>
          </div>
        </div>
        <div className="row latestArticles">
          {heading ? (
            <div className="col-12 mgt-16">
              <h5>{heading}</h5>
            </div>
          ) : null}
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
            <div className="row listing-container" id="activityListTab">
              {shown.length === 0 ? (
                <div className="col-12 mgt-16">
                  <div className="alert alert-info text-center">No events found</div>
                </div>
              ) : isTable ? (
                <EventTable rows={eventRows(shown)} />
              ) : grouped ? (
                monthGroups(shown).map((group) => (
                  <div
                    key={group.heading}
                    className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 activityGroup"
                  >
                    <div className="panel-heading">
                      <i className="fa fa-calendar" aria-hidden="true"></i> {group.heading}
                    </div>
                    <div className="panel-body">
                      <div className="row">
                        <EventCards cards={group.events.map(eventToCard)} bare />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <EventCards cards={shown.map(eventToCard)} bare />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Chevron };
