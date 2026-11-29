"use client";

import Link from "next/link";
import { events } from "@/data/events";
import { CONTENT_DATE, formatDay, getPhase } from "@/lib/phase";
import { useNow } from "@/lib/useNow";
import { accentBorders, accents } from "./ui";

/** This year's events drawn as stops on a line. Filled stops have already happened. */
export function YearLine({ year = 2026 }: { year?: number }) {
  const now = useNow() ?? CONTENT_DATE;
  const stops = events
    .filter((e) => e.start.startsWith(String(year)))
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));

  return (
    <div>
      <h2 className="text-lg font-semibold">Our {year}, event by event</h2>
      <ol className="mt-5 flex flex-col md:flex-row">
        {stops.map((e, i) => {
          const done = getPhase(e, now) === "past";
          const colour = i % accents.length;
          return (
            <li key={e.slug} className="relative flex-1 pb-6 pl-10 last:pb-0 md:pt-10 md:pr-4 md:pb-0 md:pl-0">
              {i < stops.length - 1 && (
                <span aria-hidden className={`absolute top-3 -bottom-3 left-[9px] w-1.5 md:top-[9px] md:bottom-auto md:left-3 md:h-1.5 md:w-full ${accents[colour]}`} />
              )}
              <span aria-hidden className={`absolute top-0 left-0 size-6 rounded-full border-[5px] ${accentBorders[colour]} ${done ? accents[colour] : "bg-bg"}`} />
              <Link href={e.page ?? `/events/#${e.slug}`} className="group block">
                <span className="block text-muted">{formatDay(e.start)}{done ? "" : getPhase(e, now) === "today" ? ", today" : ", coming up"}</span>
                <span className="block font-semibold group-hover:underline">{e.shortTitle}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
