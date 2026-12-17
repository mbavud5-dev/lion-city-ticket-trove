import { EVENTS, type SiteEvent } from "@/lib/site-data";

/** UTF-8 byte length, as the site's search box counts characters. */
export function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

export function highlightParts(text: string, search: string): { text: string; match: boolean }[] {
  if (!search) return [{ text, match: false }];
  const lower = text.toLowerCase();
  const needle = search.toLowerCase();
  const parts: { text: string; match: boolean }[] = [];
  let from = 0;
  for (;;) {
    const at = lower.indexOf(needle, from);
    if (at === -1) break;
    if (at > from) parts.push({ text: text.slice(from, at), match: false });
    parts.push({ text: text.slice(at, at + needle.length), match: true });
    from = at + needle.length;
  }
  if (from < text.length) parts.push({ text: text.slice(from), match: false });
  return parts;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "2026-12-01" -> "01 Dec 2026 (Tue.)" */
export function formatDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number) as [number, number, number];
  const date = new Date(Date.UTC(y, m - 1, d));
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y} (${DAYS[date.getUTCDay()]}.)`;
}

/** "DD-MM-YYYY" (the site's own date-range format) -> "YYYY-MM-DD" */
export function fromSiteDate(value: string | undefined): string | undefined {
  const m = value?.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
}

export function toSiteDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}-${m}-${y}`;
}

/** Events that overlap the chosen days, in listing order. */
export function inRange(events: SiteEvent[], start?: string, end?: string): SiteEvent[] {
  return events.filter((event) => {
    if (!event.start || !event.end) return !start && !end;
    if (start && event.end < start) return false;
    if (end && event.start > end) return false;
    return true;
  });
}

export function monthGroups(events: SiteEvent[]): { heading: string; events: SiteEvent[] }[] {
  const groups = new Map<string, SiteEvent[]>();
  for (const event of events) {
    const key = (event.start ?? "9999-01").slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), event]);
  }
  return [...groups.entries()].map(([key, list]) => {
    const [y, m] = key.split("-").map(Number) as [number, number];
    const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const pad = (n: number) => String(n).padStart(2, "0");
    return { heading: `${formatDay(`${y}-${pad(m)}-01`)} ~ ${formatDay(`${y}-${pad(m)}-${pad(last)}`)}`, events: list };
  });
}

export function findEvent(slug: string): SiteEvent | undefined {
  return EVENTS.find((event) => event.slug === slug);
}

export const TODAY = "2026-12-17";
