"use client";

import { devfest } from "@/data/devfest";
import { events } from "@/data/events";
import { useNow } from "@/lib/useNow";
import { Container, primaryButton } from "./ui";

const event = events.find((e) => e.slug === devfest.slug)!;

/** Appears once DevFest has started, so it never shows before the event. */
export function FeedbackCta() {
  const now = useNow();
  if (!devfest.feedbackUrl || now === null || now < Date.parse(event.start)) return null;

  return (
    <section className="py-12">
      <Container>
        <div className="rounded-3xl border-l-8 border-yellow bg-surface p-8 sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How was DevFest Gurugram 2026?</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">
            Tell us what worked and what to improve. Your answers help us plan our next events.
          </p>
          <a className={`${primaryButton} mt-6`} href={devfest.feedbackUrl} target="_blank" rel="noopener noreferrer">
            Share your feedback
          </a>
        </div>
      </Container>
    </section>
  );
}
