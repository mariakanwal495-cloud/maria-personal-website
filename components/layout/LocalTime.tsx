"use client";

import { useEffect, useState } from "react";

/**
 * Maria's local time (DESIGN.md §13), e.g. "14:05". Rendered after mount only — the page
 * stays static (Cache Components) and no hydration mismatch is possible. Ticks each 30s.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return <time className="tabular">{time ?? "--:--"}</time>;
}
