"use client";

import { useEffect, useState } from "react";

/** Astha's local time in Gurugram (IST), ticking every 15 seconds. Renders after mount to avoid a hydration mismatch. */
export function LocalTime({ timeZone = "Asia/Kolkata", label = "IST" }: { timeZone?: string; label?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { timeZone, hour: "numeric", minute: "2-digit", hour12: true });
    const tick = () => setNow(fmt.format(new Date()).toLowerCase());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <time className="num tabular-nums" suppressHydrationWarning>
      {now ?? "--:--"} {label}
    </time>
  );
}
