import Link from "next/link";
import type { CommunityEvent } from "@/data/events";
import { formatDate, type Phase } from "@/lib/phase";
import { accentBorders, secondaryButton } from "./ui";

export function EventCard({ event, phase, index }: { event: CommunityEvent; phase: Phase; index: number }) {
  return (
    <article id={event.slug} className={`flex flex-col rounded-2xl border-t-4 bg-surface p-6 ${accentBorders[index % accentBorders.length]}`}>
      <p className="text-muted">
        <time dateTime={event.start}>{formatDate(event.start)}</time>
        {phase === "today" && <strong className="ml-3 text-yellow">Today</strong>}
      </p>
      <h3 className="mt-2 text-xl font-bold">{event.title}</h3>
      <p className="mt-1 text-muted">{event.venue}</p>
      <p className="mt-4">{event.summary}</p>
      <ul aria-label="Topics" className="mt-4 flex flex-wrap gap-2">
        {event.topics.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>)}
      </ul>
      {event.page && (
        <div className="mt-auto pt-6">
          <Link href={event.page} className={secondaryButton}>View event details</Link>
        </div>
      )}
    </article>
  );
}
