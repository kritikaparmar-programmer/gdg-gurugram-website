"use client";

import { devfest } from "@/data/devfest";
import { events } from "@/data/events";
import { getPhase } from "@/lib/phase";
import { useNow } from "@/lib/useNow";
import { primaryButton } from "./ui";

const event = events.find((e) => e.slug === devfest.slug)!;

/** The ticket button shows only before the start time. */
export function TicketPanel() {
  const now = useNow();

  let content = <p className="text-muted">Checking ticket availability.</p>;
  if (now !== null && now < Date.parse(event.start)) {
    content = (
      <>
        <p className="text-2xl font-bold">{devfest.price} <span className="text-base font-normal text-muted">attendee ticket</span></p>
        <a className={`${primaryButton} mt-4`} href={devfest.ticketUrl} target="_blank" rel="noopener noreferrer">Buy ticket on Commudle</a>
        <p className="mt-3 text-muted">Seats are limited by venue capacity and security guidelines.</p>
      </>
    );
  } else if (now !== null) {
    const phase = getPhase(event, now);
    content = (
      <p className="text-lg font-semibold">
        {phase === "past"
          ? "DevFest 2026 has wrapped up. Photos and a recap are coming soon."
          : now < Date.parse(event.end)
            ? "DevFest is on today. Ticket sales are closed."
            : "That is a wrap for today. Thank you for coming."}
      </p>
    );
  }

  return <div aria-live="polite" className="min-h-40 rounded-2xl bg-surface p-6">{content}</div>;
}
