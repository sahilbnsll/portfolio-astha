"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { site, type WorkItem } from "@/content/site";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { PostTile } from "./PostTile";

const ARTS = ["wave", "grid", "stripes", "arch", "sun", "chart"] as const;

/** The tile shows a short hook: the first sentence, trimmed to about six words. */
function hook(title: string) {
  const first = title.split(/(?<=[.?!…])\s/)[0];
  if (first.length <= 40) return first;
  const words = first.split(" ");
  let out = "";
  for (const w of words) {
    if ((out + " " + w).trim().length > 36) break;
    out = (out + " " + w).trim();
  }
  return `${out.replace(/[,:;–-]$/, "")}…`;
}

/**
 * Her real posts, filterable by brand. A tile opens the live post in a pop-up using the
 * platform's own embed, which only loads when opened (nothing third-party loads with the page).
 */
export function Gallery({ only }: { only?: string } = {}) {
  const [filter, setFilter] = useState(only ?? "All");
  const [open, setOpen] = useState<WorkItem | null>(null);

  const brands = useMemo(() => Array.from(new Set(site.work.map((w) => w.brand))), []);
  const items = filter === "All" ? site.work : site.work.filter((w) => w.brand === filter);
  if (items.length === 0) return null;

  return (
    <section id={only ? "live-posts" : "content"} aria-labelledby="content-title" className={`relative overflow-hidden py-24 sm:py-28 ${only ? "bg-paper-2" : "bg-paper"}`}>
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-reveal>
            <p className="eyebrow text-ink-2">
              {only ? `${only} · ${items.length} live posts` : `Published work · ${site.work.length} posts`}
            </p>
            <h2 id="content-title" className="display mt-3 text-[clamp(3rem,8vw,6.5rem)]">
              The real <span className="italic text-tomato-deep">posts</span>
              <Sparkle className="ml-2 inline h-[0.4em] w-[0.4em] align-top text-mustard" animated />
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink-2">Tap any post to watch it right here, as it went live.</p>
          </div>

          <div role="group" aria-label="Filter by brand" className={`flex flex-wrap gap-2 ${only ? "hidden" : ""}`} data-reveal>
            {["All", ...brands].map((b) => {
              const active = filter === b;
              const count = b === "All" ? site.work.length : site.work.filter((w) => w.brand === b).length;
              return (
                <button
                  key={b}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(b)}
                  className={`pill min-h-10 border px-4 ${active ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"}`}
                >
                  {b}
                  <span className={`num text-[12px] ${active ? "text-paper/60" : "text-ink-2"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {items.map((w, i) => (
            <li key={w.url}>
              <button type="button" onClick={() => setOpen(w)} className="group block w-full text-left" aria-label={`Watch: ${w.title} (${w.brand}, ${platformLabel[w.platform]})`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl transition duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_10px_0_rgb(var(--ink))]">
                  {w.thumb ? (
                    <Image src={w.thumb} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <PostTile
                      tile={{ format: w.format, title: hook(w.title), art: ARTS[i % ARTS.length], ...(site.workColors[w.brand] ?? { bg: "#2F3E2C", fg: "#F6EEDC" }) }}
                      className="h-full w-full"
                    />
                  )}
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-sm">
                    <Icon name={w.platform} className="h-3.5 w-3.5" />
                    {w.format}
                  </span>
                  <span className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition group-hover:bg-ink/25 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-paper text-ink shadow-[0_6px_0_rgb(var(--ink))]">
                      <Icon name="play" className="h-5 w-5" />
                    </span>
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 px-1 font-semibold leading-snug">{w.title}</p>
                <p className="px-1 text-sm text-ink-2">
                  {w.brand} · {platformLabel[w.platform]}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <EmbedDialog item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/** Pop-up holding the platform's own embed, sized to the format. */
function EmbedDialog({ item, onClose }: { item: WorkItem | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  const size =
    item?.platform === "youtube"
      ? "aspect-[9/16] w-[min(22rem,80vw)] max-h-[78vh]"
      : item?.platform === "instagram"
        ? "h-[min(46rem,78vh)] w-[min(25rem,88vw)]"
        : "h-[min(44rem,78vh)] w-[min(34rem,90vw)]";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={item ? `${item.title}, ${item.brand}` : "Post"}
      className="m-auto max-h-[94vh] max-w-[94vw] overflow-visible bg-transparent p-0 backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
    >
      {item && (
        <div className="flex flex-col items-center gap-3">
          <div className={`relative overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ${size}`}>
            {/* Shows until the platform's embed paints over it. */}
            <p className="absolute inset-0 grid place-items-center text-sm font-semibold text-ink-2" aria-hidden>
              Loading the post from {platformLabel[item.platform]}…
            </p>
            <iframe
              src={item.embed}
              title={`${item.title}, ${item.brand} on ${platformLabel[item.platform]}`}
              className="relative h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            <a href={item.url} target="_blank" rel="noreferrer" className="pill min-h-10 bg-paper px-4 text-ink hover:bg-mustard">
              <Icon name={item.platform} className="h-4 w-4" /> Open on {platformLabel[item.platform]}
            </a>
            <button type="button" onClick={onClose} className="pill min-h-10 bg-ink px-4 text-paper hover:bg-tomato">
              <Icon name="close" className="h-4 w-4" /> Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
