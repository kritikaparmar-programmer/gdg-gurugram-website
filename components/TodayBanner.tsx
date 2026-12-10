"use client";

import Link from "next/link";
import { devfest } from "@/data/devfest";
import { events } from "@/data/events";
import { getPhase } from "@/lib/phase";
import { useNow } from "@/lib/useNow";
import { Container } from "./ui";

/** Appears only on the day of an event (IST). */
export function TodayBanner() {
  const now = useNow();
  if (now === null) return null;
  const event = events.find((e) => getPhase(e, now) === "today");
  if (!event) return null;
  const over = now >= Date.parse(event.end);

  return (
    <div className="bg-yellow text-bg">
      <Container className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 font-semibold">
        <span>{over ? `Thank you for joining ${event.title} today.` : `Happening today: ${event.title}`}</span>
        {over && event.slug === devfest.slug && devfest.feedbackUrl ? (
          <a href={devfest.feedbackUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Share your feedback</a>
        ) : (
          <Link href={event.page ?? `/events/#${event.slug}`} className="underline underline-offset-4">
            {over ? "See the event" : "Agenda and venue"}
          </Link>
        )}
      </Container>
    </div>
  );
}
