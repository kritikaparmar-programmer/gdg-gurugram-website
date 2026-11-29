"use client";

import { useEffect, useState } from "react";

/**
 * The current time, or null until the page has loaded in the browser.
 * Add ?now=2026-12-12T11:00:00+05:30 to a page address to preview another date.
 */
export function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("now");
    // A "+" in a query string is read as a space, so put it back.
    const preview = raw ? Date.parse(raw.replace(" ", "+")) : NaN;
    if (!Number.isNaN(preview)) {
      setNow(preview);
      return;
    }
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return now;
}
