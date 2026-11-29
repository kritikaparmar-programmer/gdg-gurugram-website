import type { CommunityEvent } from "@/data/events";

const IST_OFFSET = 5.5 * 60 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;

/** Used for the static HTML, before the visitor's clock is known. */
export const CONTENT_DATE = Date.parse("2026-11-29T00:00:00+05:30");

const istDay = (ms: number) => Math.floor((ms + IST_OFFSET) / DAY);

export type Phase = "upcoming" | "today" | "past";

/** An event stays "today" until midnight IST, then becomes "past". */
export function getPhase(event: CommunityEvent, now: number): Phase {
  const today = istDay(now);
  if (today > istDay(Date.parse(event.end))) return "past";
  if (today >= istDay(Date.parse(event.start))) return "today";
  return "upcoming";
}

/** Upcoming events soonest first, past events newest first. */
export function splitEvents(list: CommunityEvent[], now: number) {
  const byStart = (a: CommunityEvent, b: CommunityEvent) => Date.parse(a.start) - Date.parse(b.start);
  return {
    upcoming: list.filter((e) => getPhase(e, now) !== "past").sort(byStart),
    past: list.filter((e) => getPhase(e, now) === "past").sort((a, b) => byStart(b, a)),
  };
}

const format = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...options }).format(new Date(iso));

export const formatDate = (iso: string) =>
  format(iso, { day: "numeric", month: "short", year: "numeric" });

export const formatDay = (iso: string) => format(iso, { day: "numeric", month: "short" });
