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
project can be sent as a link.

## Contact form setup (Formspree)

The "Send a quick brief" form posts to [Formspree](https://formspree.io), which emails each
message to Astha (`src/app/actions.ts`). To turn it on:

1. Create a Formspree form whose recipient is Astha's email, and have her confirm the
   verification email Formspree sends.
2. Copy the form id from its endpoint, `https://formspree.io/f/<id>`.
3. Put `FORMSPREE_FORM_ID=<id>` in `.env.local` (see `.env.example`) and in the Vercel project's
   environment variables, then restart `npm run dev` / redeploy.

Until it's set, the form says it isn't set up yet and offers a one-click "send it by email"
link instead, so no message is lost.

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

## SEO, sharing and security

- **Domain:** canonical links, the sitemap and share previews use `site.url` in `src/content/site.ts`. Leave it empty on Vercel and it falls back to the project's production domain; set it (e.g. `https://asthashah.com`) once a custom domain is connected.
- **Generated routes:** `/sitemap.xml`, `/robots.txt` (preview deployments are kept out of search), `/manifest.webmanifest`, app icons, and a share image per page (`opengraph-image.tsx`) with her photo.
- **Structured data:** Person, WebSite, ProfilePage, case-study CreativeWork and breadcrumbs (`src/lib/seo.ts`).
- **Security headers:** set in `next.config.mjs`. The Content Security Policy only allows this site plus the LinkedIn, Instagram and YouTube players; if you add another embed or script host, add it there.
- **Fonts** are self-hosted in `src/app/fonts`, so builds never depend on Google Fonts.
