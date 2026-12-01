import type { CaseStudy } from "@/content/site";
import { Icon } from "./Icon";
import { PostTile } from "./PostTile";

/** A phone showing the brand's Instagram or LinkedIn page, drawn in HTML so it stays sharp and editable. */
export function PhoneMockup({ study, className = "" }: { study: CaseStudy; className?: string }) {
  const { profile } = study;
  const initial = study.brand
    .split(/\s+/)
    .filter((w) => /[A-Za-z]/.test(w))
    .map((w) => w[0].toUpperCase())
    .join("")
    .slice(0, 2);
  return (
    <div className={`relative w-[min(16.5rem,calc(100vw-5.5rem))] sm:w-[18rem] ${className}`} role="img" aria-label={`${study.brand}'s profile on a phone${profile.followers ? `: ${profile.followers} followers` : ""}`}>
      <div className="rounded-[2.75rem] bg-ink p-[9px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45),inset_0_0_0_1.5px_rgb(255_255_255/0.12)]">
        <div aria-hidden className="relative overflow-hidden rounded-[2.2rem] bg-white text-[#111]">
          {/* Status bar and dynamic island. */}
          <div className="flex h-8 items-center justify-between px-6 text-[10px] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-ink" />
            <span className="tracking-tighter">▮▮▮ ◔</span>
          </div>

          {study.profileStyle === "x" ? (
            <XScreen study={study} initial={initial} />
          ) : study.profileStyle === "linkedin" ? (
            <LinkedInScreen study={study} initial={initial} />
          ) : (
          <>
          <div className="px-3.5 pb-2">
            <p className="flex items-center gap-1 text-[12px] font-bold">
              {study.handle.replace("@", "")}
              <Icon name="chevron" className="h-3 w-3" />
            </p>
            <div className="mt-2.5 flex items-center gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[conic-gradient(#F5B634,#E8553A,#B0306A,#F5B634)] p-[2px]">
                <div className="grid h-full w-full place-items-center rounded-full border-2 border-white bg-ink font-display text-[15px] font-bold text-white">
                  {initial}
                </div>
              </div>
              <dl className="grid flex-1 grid-cols-3 text-center empty:hidden">
                {(
                  [
                    [profile.posts, "posts"],
                    [profile.followers, "followers"],
                    [profile.following, "following"],
                  ] as const
                )
                  .filter(([v]) => v)
                  .map(([v, l]) => (
                  <div key={l}>
                    <dd className="text-[12px] font-bold leading-tight">{v}</dd>
                    <dt className="text-[9px] text-[#555]">{l}</dt>
                  </div>
                ))}
              </dl>
              {!profile.followers && <p className="text-[13px] font-bold leading-tight">{study.brand}</p>}
            </div>
            <p className={`mt-2 text-[10px] font-semibold ${profile.followers ? "" : "hidden"}`}>{study.brand}</p>
            {profile.bio.map((b) => (
              <p key={b} className="text-[9.5px] leading-snug text-[#222]">
                {b}
              </p>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[9.5px] font-semibold">
              <span className="rounded-md bg-[#0077CC] py-1 text-center text-white">Follow</span>
              <span className="rounded-md bg-[#EFEFEF] py-1 text-center">Message</span>
            </div>
            <div className="mt-2.5 flex gap-2.5">
              {(profile.highlights ?? ["Reels", "Posts", "Team", "About"]).slice(0, 4).map((label, i) => (
                <div key={label} className="flex flex-col items-center gap-0.5">
                  <span className="h-9 w-9 rounded-full border border-[#ddd] p-[2px]">
                    <span className="block h-full w-full rounded-full" style={{ background: study.posts[i % study.posts.length].bg }} />
                  </span>
                  <span className="text-[7.5px] text-[#444]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex border-t border-[#eee] text-[#111]">
            <span className="flex-1 border-b border-[#111] py-1.5">
              <span className="mx-auto block h-2.5 w-2.5 border-[1.5px] border-current" />
            </span>
            <span className="flex-1 py-1.5 text-center opacity-40">
              <Icon name="play" className="mx-auto h-2.5 w-2.5" />
            </span>
            <span className="flex-1 py-1.5 text-center opacity-40">
              <Icon name="bookmark" className="mx-auto h-2.5 w-2.5" />
            </span>
          </div>
          <div className="grid grid-cols-3 gap-px">
            {study.posts.slice(0, 9).map((p, i) => (
              <PostTile key={i} tile={p} compact className="aspect-[3/4]" sizes="96px" />
            ))}
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  );
}

/** X profile: banner, avatar, bio, then two posts from the feed. */
function XScreen({ study, initial }: { study: CaseStudy; initial: string }) {
  const feed = study.posts.slice(0, 2);
  return (
    <div className="bg-white pb-3">
      <div className="h-14 bg-[linear-gradient(120deg,#1E1E1B,#3a3a35_60%,#F5B634)]" />
      <div className="px-3.5">
        <div className="flex items-end justify-between">
          <div className="-mt-6 grid h-12 w-12 place-items-center rounded-full border-2 border-white bg-ink font-display text-[14px] font-bold text-white">
            {initial}
          </div>
          <span className="mt-2 rounded-full bg-[#0F1419] px-3 py-1 text-[9.5px] font-bold text-white">Follow</span>
        </div>
        <p className="mt-1.5 text-[13px] font-extrabold leading-tight">{study.brand}</p>
        <p className="text-[9.5px] leading-snug text-[#333]">{study.profile.bio[0]}</p>
        <p className="text-[8.5px] text-[#536471]">{study.profile.bio[1]}</p>
        <div className="mt-2.5 flex justify-between border-b border-[#eff3f4] text-[9.5px] font-semibold text-[#536471]">
          <span className="border-b-2 border-[#1D9BF0] pb-1 text-[#0F1419]">Posts</span>
          <span>Replies</span>
          <span>Media</span>
          <span>Likes</span>
        </div>
      </div>
      {feed.map((p, i) => (
        <div key={i} className="flex gap-2 border-b border-[#eff3f4] px-3.5 py-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[9px] font-bold text-white">{initial}</span>
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px]">
              <span className="font-bold">{study.brand}</span> <span className="text-[#536471]">· {i === 0 ? "2h" : "1d"}</span>
            </p>
            <p className="mt-0.5 text-[9.5px] leading-snug text-[#0F1419]">{i === 0 ? study.profile.bio[2] ?? p.title : p.title}</p>
            <PostTile tile={p} compact className="mt-1.5 aspect-[16/9] rounded-lg" sizes="220px" />
            <div className="mt-1.5 flex justify-between pr-4 text-[#536471]">
              <Icon name="comment" className="h-2.5 w-2.5" />
              <Icon name="send" className="h-2.5 w-2.5" />
              <Icon name="heart" className="h-2.5 w-2.5" />
              <Icon name="bookmark" className="h-2.5 w-2.5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** LinkedIn company page: banner, logo, follower line, then the latest post in the feed. */
function LinkedInScreen({ study, initial }: { study: CaseStudy; initial: string }) {
  const post = study.posts[0];
  return (
    <div className="bg-[#F4F2EE] pb-3">
      <div className="h-14 bg-[linear-gradient(120deg,#2F3E2C,#4B6145_60%,#F5B634)]" />
      <div className="bg-white px-3.5 pb-3">
        <div className="-mt-6 grid h-12 w-12 place-items-center rounded-md border-2 border-white bg-ink font-display text-[14px] font-bold text-white">
          {initial}
        </div>
        <p className="mt-1.5 text-[13px] font-bold leading-tight">{study.brand}</p>
        <p className="text-[9.5px] leading-snug text-[#333]">{study.profile.bio[0]}</p>
        <p className="mt-0.5 text-[8.5px] text-[#666]">
          {study.profile.bio[1]}
          {study.profile.followers && ` · ${study.profile.followers} followers`}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[9.5px] font-semibold">
          <span className="rounded-full bg-[#0A66C2] py-1 text-center text-white">+ Follow</span>
          <span className="rounded-full border border-[#0A66C2] py-1 text-center text-[#0A66C2]">Visit website</span>
        </div>
        <div className="mt-2.5 flex gap-3 border-b border-[#e5e5e5] text-[9px] font-semibold text-[#666]">
          <span>Home</span>
          <span>About</span>
          <span className="border-b-2 border-[#01754F] pb-1 text-[#01754F]">Posts</span>
          <span>Jobs</span>
        </div>
      </div>

      <div className="mt-1.5 bg-white px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded bg-ink text-[9px] font-bold text-white">{initial}</span>
          <span className="leading-tight">
            <span className="block text-[10px] font-semibold">{study.brand}</span>
            <span className="block text-[8px] text-[#666]">{study.profile.followers ? `${study.profile.followers} followers · ` : ""}2d</span>
          </span>
        </div>
        <p className="mt-2 text-[9.5px] leading-snug text-[#222]">
          {study.profile.bio[2] ?? post.title}
        </p>
      </div>
      <PostTile tile={post} compact className="aspect-[4/5]" sizes="260px" />
      <div className="bg-white px-3.5 py-2">
        <div className="flex items-center justify-between text-[8.5px] text-[#666]">
          <span className="flex items-center gap-1">
            <span className="flex -space-x-1">
              <span className="h-3 w-3 rounded-full border border-white bg-[#378FE9]" />
              <span className="h-3 w-3 rounded-full border border-white bg-[#DF704D]" />
              <span className="h-3 w-3 rounded-full border border-white bg-[#6DAE4F]" />
            </span>
            Reactions
          </span>
          <span>Comments · Reposts</span>
        </div>
        <div className="mt-2 grid grid-cols-4 border-t border-[#eee] pt-1.5 text-center text-[8.5px] font-semibold text-[#555]">
          <span>Like</span>
          <span>Comment</span>
          <span>Repost</span>
          <span>Send</span>
        </div>
      </div>
    </div>
  );
}
