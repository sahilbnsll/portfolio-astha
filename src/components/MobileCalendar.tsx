"use client";

import { useState } from "react";
import type { Platform } from "@/content/site";
import { Icon, platformLabel } from "./Icon";

type Post = { day: number; platform: Platform; label: string };

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/**
 * The phone version of the content calendar: a real month grid where each posting day shows its
 * platform icon, and tapping a day shows what goes out that day underneath.
 */
export function MobileCalendar({
  month,
  startsOn,
  days,
  posts,
  chip,
}: {
  month: string;
  startsOn: number;
  days: number;
  posts: Post[];
  chip: Partial<Record<Platform, string>>;
}) {
  const cells: (number | null)[] = [
    ...Array.from({ length: startsOn }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const byDay = new Map<number, Post[]>();
  for (const p of posts) byDay.set(p.day, [...(byDay.get(p.day) ?? []), p]);

  const [selected, setSelected] = useState(posts[0]?.day ?? 1);
  const picked = byDay.get(selected) ?? [];
  const weekday = WEEKDAYS[(startsOn + selected - 1) % 7];

  return (
    <div className="mt-6 md:hidden">
      <div className="grid grid-cols-7 gap-1" role="grid" aria-label={`${month} posting calendar`}>
        {DAYS.map((d, i) => (
          <div key={i} role="columnheader" className="pb-1 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={i} role="gridcell" className="aspect-square rounded-lg bg-paper-2/60" />;
          const list = byDay.get(day) ?? [];
          const active = day === selected;
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              aria-selected={active}
              aria-label={`${day}${list.length ? `: ${list.map((p) => `${p.label} on ${platformLabel[p.platform]}`).join(", ")}` : ", no post"}`}
              onClick={() => setSelected(day)}
              className={`flex aspect-square flex-col items-center justify-between rounded-lg p-1 transition ${
                active ? "bg-ink text-paper" : list.length ? "bg-paper-2 text-ink hover:bg-ink/10" : "bg-paper-2/40 text-ink-2"
              }`}
            >
              <span className="num text-[12px] font-semibold leading-none">{day}</span>
              {list.length > 0 ? (
                <span className="flex gap-0.5">
                  {list.map((p) => (
                    <span key={p.label} className={`grid h-[1.05rem] w-[1.05rem] place-items-center rounded-full ${chip[p.platform] ?? "bg-ink text-paper"} ${active ? "ring-1 ring-paper/70" : ""}`}>
                      <Icon name={p.platform} className="h-2.5 w-2.5" />
                    </span>
                  ))}
                </span>
              ) : (
                <span className="h-[1.05rem]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl bg-paper-2 p-4" aria-live="polite">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">
          {weekday} {selected}
        </p>
        {picked.length ? (
          <ul className="mt-2 space-y-2">
            {picked.map((p) => (
              <li key={p.label} className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-semibold ${chip[p.platform] ?? "bg-ink text-paper"}`}>
                  <Icon name={p.platform} className="h-3.5 w-3.5 shrink-0" />
                  {p.label}
                </span>
                <span className="text-sm text-ink-2">on {platformLabel[p.platform]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-ink-2">No post this day: replies, DMs and lead follow-ups.</p>
        )}
        <p className="mt-3 text-[12px] text-ink-2/80">Tap any day to see what goes out.</p>
      </div>
    </div>
  );
}
