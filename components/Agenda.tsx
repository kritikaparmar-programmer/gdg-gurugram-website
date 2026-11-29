"use client";

import { useState } from "react";
import { tracks } from "@/data/devfest";

export function Agenda() {
  const [active, setActive] = useState(0);

  return (
    <div className="max-w-3xl">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a track">
        {tracks.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-full border px-5 font-semibold ${active === i ? "border-ink bg-ink text-bg" : "border-line text-muted hover:text-ink"}`}
          >
            {t.name} track
          </button>
        ))}
      </div>
      <ol className="mt-6 divide-y divide-line border-y border-line">
        {tracks[active].slots.map((s) => (
          <li key={s.time} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <span className="text-muted tabular-nums">{s.time}</span>
            <div>
              <p className="font-semibold">{s.title}</p>
              {s.people && <p className="text-muted">{s.people}</p>}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-muted">Times are in IST. The schedule may change.</p>
    </div>
  );
}
