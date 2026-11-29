"use client";

import Link from "next/link";
import { events } from "@/data/events";
import { CONTENT_DATE, getPhase, splitEvents } from "@/lib/phase";
import { useNow } from "@/lib/useNow";
import { EventCard } from "./EventCard";
import { Placeholder, Section, secondaryButton } from "./ui";

/** Pass pastLimit to show a short version with a link to all events. */
export function EventLists({ pastLimit }: { pastLimit?: number }) {
  const now = useNow() ?? CONTENT_DATE;
  const { upcoming, past } = splitEvents(events, now);
  const shownPast = pastLimit ? past.slice(0, pastLimit) : past;
  const grid = "grid gap-5 md:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <Section title="Coming up" id="upcoming">
        {upcoming.length ? (
          <div className={grid}>
            {upcoming.map((e, i) => <EventCard key={e.slug} event={e} phase={getPhase(e, now)} index={i} />)}
          </div>
        ) : (
          <Placeholder>The next event has not been announced yet. Join the group to hear about it.</Placeholder>
        )}
      </Section>
      <Section title={pastLimit ? "Recent events" : "Past events"} id="past">
        <div className={grid}>
          {shownPast.map((e, i) => <EventCard key={e.slug} event={e} phase="past" index={i + 1} />)}
        </div>
        {pastLimit && (
          <div className="mt-8"><Link href="/events/" className={secondaryButton}>See all events</Link></div>
        )}
      </Section>
    </>
  );
}
