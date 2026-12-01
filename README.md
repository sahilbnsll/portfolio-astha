# Social Media Manager portfolio template

A one-page portfolio for a social media manager who leads on **LinkedIn and Instagram**. It's built with
Next.js 14 and Tailwind, and the look is a retro editorial serif on cream paper with forest, mustard and tomato colours.

```powershell
npm install
npm run dev     # http://localhost:3005
npm run build   # production build
```

## Make it hers

Almost everything is in **`src/content/site.ts`**. Every name, brand and number in it is sample
data, so replace all of it before the site goes live.

| What | Where in `site.ts` |
| --- | --- |
| Name, role, specialty, tagline, bio, contact, socials | top of `site` |
| Photo | `portrait: "/images/portrait.jpg"` (put the file in `public/images/`) |
| Headline numbers (count up on scroll) | `stats` |
| Platform playbook tabs (LinkedIn / Instagram / more) | `playbook` |
| Services | `services` |
| Case studies (brand, goals, tasks, results, phone mock-up) | `caseStudies`. Set `profileStyle` to `"linkedin"` or `"instagram"` |
| Campaigns with stats for each post | `campaigns` |
| Process + sample content calendar | `process`, `calendar` |
| Content wall | `gallery` |
| CV, certificates, tools, skills | `experience`, `education`, `tools`, `skills` |
| Testimonials | `testimonials` |

| Live domain (for share previews) | `url` (e.g. `"https://asthashah.com"`) |
| Before & after slider | `transformations` (`before` / `after` photo paths) |
| "Brands I've worked with" strip | `brands` (optional `logo` paths) |
| Resume download | `cvUrl` (file in `public/`) |

Each case study also gets its own page at `/work/<slug>` with its own share image, so a single
project can be sent as a link. The contact form opens the visitor's email app with their brief
filled in, so there's no server and nothing is stored.

**Hover video on posts:** any tile takes `video: "/videos/clip.mp4"` (muted, plays on hover) with
`image` as its poster.

**Builds:** to build while `npm run dev` is running, use a separate folder so the dev server keeps
working: `$env:NEXT_DIST_DIR=".next-build"; npx next build`.

**Real post images:** any post tile takes `image: "/images/brand/post-1.jpg"`, which replaces the
drawn placeholder.

**Colours:** the six brand tokens sit at the top of `src/app/globals.css`.

**Sample copy inside mock-ups:** the LinkedIn post and the Instagram comment thread in the Platform
playbook are written in `src/components/Playbook.tsx` (`LinkedInMock`, `InstagramMock`). Edit them to show
one of her real posts.

## Page order

Hero → About + stats → Platform playbook → Services → Selected work (contents + case studies) →
Campaigns → How I work + content calendar → Content wall → Resume → Testimonials → Contact.
Reorder or remove sections in `src/app/page.tsx`.
