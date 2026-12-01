/**
 * Everything the site says lives in this file.
 *
 * Built from Astha Shah's resume (2026) and the posts she shared for the portfolio (BNYPay,
 * RegisterKaro, JSR Developers and her own creator page). The `work` list at the bottom holds
 * the real posts; each opens as the live embed from LinkedIn, Instagram or YouTube.
 *
 * Performance numbers: none are invented. When she has figures from Instagram Insights,
 * LinkedIn Analytics or YouTube Studio, add them as `value` + `delta` on a case study's
 * insights and the panels show them as counters.
 *
 * Images are optional. Drop files in /public/images and set the matching `image` / `portrait`
 * field (e.g. "/images/portrait.jpg"). Where a field is empty the site draws a designed
 * placeholder in the brand colours instead, so nothing ever shows a broken image.
 */

export type Platform = "instagram" | "tiktok" | "linkedin" | "facebook" | "youtube" | "pinterest" | "x";

export type Format = "Reel" | "Carousel" | "Post" | "Story" | "TikTok" | "Short" | "Video" | "Poll";

/** How a placeholder post is drawn when there is no photo. */
export type Art = "sun" | "arch" | "stripes" | "grid" | "quote" | "wave" | "chart";

export type PostTile = {
  format: Format;
  /** Headline printed on the tile (quote cards, hooks, carousel covers). */
  title: string;
  /** Background and foreground colours, any CSS colour. */
  bg: string;
  fg: string;
  art: Art;
  /** Optional real image, e.g. "/images/jsr/post-1.jpg". Wins over the drawn art. */
  image?: string;
  /** Optional short muted clip, e.g. "/videos/home-tour.mp4". Plays on hover; `image` is its poster. */
  video?: string;
  /** Optional performance figure shown on the tile, e.g. "312K views". */
  metric?: string;
};

/** A results row. With `value` it counts up (plus optional `delta`); without, it shows `note`. */
export type Insight = { label: string; value?: number; prefix?: string; suffix?: string; delta?: string; note?: string };

export type CaseStudy = {
  slug: string;
  brand: string;
  handle: string;
  category: string;
  /** Which warm accent this project wears: "tomato" | "forest" | "mustard". */
  accent: "tomato" | "forest" | "mustard";
  /** Which app the phone mockup imitates. */
  profileStyle: "instagram" | "linkedin" | "x";
  summary: string;
  role: string;
  duration: string;
  platforms: Platform[];
  links: { platform: Platform | "web"; label: string; url: string }[];
  /**
   * Profile header in the phone. Counts are optional (hidden when empty).
   * LinkedIn / X: bio[0] is the tagline, bio[1] the detail line, bio[2] the caption of the post shown.
   */
  profile: { posts?: string; followers?: string; following?: string; bio: string[]; highlights?: string[] };
  posts: PostTile[];
  goals: string[];
  research: { image: string; target: string; values: string };
  feed: { concept: string[]; palette?: { hex: string; name: string }[] };
  planning: { cadence: string[]; week: { day: string; format: Format; topic: string }[] };
  results: { period: string; headline: string; bullets: string[]; insights: Insight[] };
  skills: string[];
  tools: string[];
};

export type Campaign = {
  title: string;
  brand: string;
  platform: Platform;
  period: string;
  idea: string;
  objectives: string[];
  role: string[];
  deliverables: string[];
  posts: (PostTile & { stats: { label: string; value: string }[] })[];
};

/** A real, published post. `embed` is the platform's embed address, loaded only when opened. */
export type WorkItem = {
  platform: Platform;
  /** Matches a `brands` entry name; used by the filter. */
  brand: string;
  format: Format;
  title: string;
  url: string;
  embed: string;
  /** Cover image saved in /public/images/work. Without one the tile is drawn in the brand colours. */
  thumb?: string;
};

/* Brand colours for drawn tiles. */
const BNY = { bg: "#1E1E1B", fg: "#F3C24D" };
const RK = { bg: "#E8553A", fg: "#FFF4E6" };
const JSR = { bg: "#2F3E2C", fg: "#F6EEDC" };
const ME = { bg: "#C98B5E", fg: "#FFF4E6" };

const li = (urn: string) => `https://www.linkedin.com/embed/feed/update/${urn}`;
const ig = (id: string, thumb = `jsr-${id}`) => ({
  url: `https://www.instagram.com/reel/${id}/`,
  embed: `https://www.instagram.com/reel/${id}/embed`,
  thumb: `/images/work/${thumb}.jpg`,
});
const yt = (id: string) => ({
  url: `https://youtube.com/shorts/${id}`,
  embed: `https://www.youtube-nocookie.com/embed/${id}`,
  thumb: `/images/work/yt-${id}.jpg`,
});

export const site = {
  /**
   * The live address, used for share previews (LinkedIn, WhatsApp) and search results.
   * Set it once the site has a domain, e.g. "https://asthashah.com".
   */
  url: "",
  name: "Astha Shah",
  firstName: "Astha",
  role: "Social Media Manager",
  /** One line under the role: what she is known for. */
  specialty: "Content, Meta ads & lead generation",
  /** Big word stacked in the hero. Short words (5–8 letters) look best. */
  heroWord: "Social",
  /** Sticker on the hero portrait. */
  badge: { big: "On camera", small: "Face of the brand" },
  tagline: "I plan, shoot and present content that turns followers into enquiries.",
  intro:
    "I handle the whole loop: write and shoot the content, edit it, post it on schedule, put money behind what works on Meta, and follow up every lead until it becomes a customer.",
  bio: [
    "I'm a social media manager who works across LinkedIn, Instagram and YouTube. Right now I run content for BNYPay, a payments startup, turning fintech jargon into posts business owners actually read. Before that I was the face of JSR Developers, an interior design and architecture firm, presenting home tours, site progress and before-and-after renovations on camera.",
    "I've written and presented video explainers on camera for RegisterKaro's 200K-follower LinkedIn page, managed 8–9 client accounts at once, and I create brand collabs on my own Instagram. I'm finishing an MBA in Marketing Management.",
    "Day to day that means handling accounts end to end: posting and scheduling, writing and scripting, editing videos in CapCut, designing in Canva, drafting faster with Claude AI, running Meta and Instagram ads, and following up leads until they turn into customers.",
  ],
  location: "Gurugram, India",
  /** Optional second line after the location, e.g. "Open to remote". Empty hides it. */
  remote: "",
  availability: "Open to social media roles and projects",
  email: "Asthashah020@gmail.com",
  /** Shown on the site. Set to "" to keep the number off the public page. */
  phone: "",
  /** Link for "Book a call" (Calendly, Cal.com…). Leave empty to hide the button. */
  bookingUrl: "",
  /** Path under /public, e.g. "/images/portrait.jpg". Empty draws a placeholder. */
  portrait: "/images/portrait-hero.jpg",
  /**
   * Photos that take turns on the hero card, every few seconds. `focus` is where the photo
   * sits in the frame (CSS object-position), so faces stay in view. Add or reorder freely.
   */
  heroPhotos: [
    { src: "/images/portrait-hero.jpg", focus: "50% 95%", alt: "Astha sitting on a bench at night" },
    { src: "/images/portrait-red.jpg", focus: "50% 35%", alt: "Close-up portrait of Astha in red" },
  ],
  /** Photo on the About section's contact card. Empty falls back to `portrait`. */
  portraitContact: "/images/portrait-contact.jpg",
  /** Optional PDF CV under /public, e.g. "/Astha_Shah_Resume.pdf". Empty hides the link. */
  cvUrl: "/Astha_Shah_Resume.pdf",
  socials: [
    { platform: "linkedin", handle: "Astha Shah", url: "https://www.linkedin.com/in/astha-shah465a92230" },
    { platform: "instagram", handle: "@astha_11___", url: "https://www.instagram.com/astha_11___/" },
  ] as { platform: Platform; handle: string; url: string }[],

  /** Headline facts. `value` counts up on scroll; `text` shows as-is. */
  stats: [
    { value: 203, suffix: "K", label: "Followers on the RegisterKaro LinkedIn page where I presented video explainers" },
    { value: 7, label: "Brands I've created content for, from fintech to skincare" },
    { text: "8–9", label: "Client accounts managed at once at Register Karo" },
    { value: 4, label: "Platforms: LinkedIn, Instagram, YouTube and X" },
  ] as { value?: number; decimals?: number; suffix?: string; text?: string; label: string }[],

  /** Scrolling strip under the about section. */
  marquee: [
    "Social media management",
    "Content writing",
    "Video creation",
    "Meta ads",
    "Lead generation",
    "On-camera presenting",
    "Video editing",
    "Content calendars",
  ],

  /**
   * One tab per platform in "Platform playbook". Each tab shows an illustration built from her
   * real posts (Playbook.tsx).
   */
  playbook: [
    {
      platform: "linkedin",
      title: "LinkedIn",
      tagline: "Explaining complicated things so business owners stop scrolling.",
      does: [
        "Company page content for BNYPay, a payments startup, since September 2026",
        "Video explainer series for RegisterKaro, scripted and presented on camera: LLPs, Private Limited companies, incorporation documents",
        "Carousels that break a process into steps, like a payment's four stops from collection to reconciliation",
        "Myth-busting videos with a clear takeaway and one call to action",
        "A first comment from the brand with a poll or a DM keyword, so every post starts a conversation",
        "Campaign scripts and captions for finance and service clients on X as well",
      ],
      formats: ["Video explainers", "Carousels", "Text + image posts", "Polls in comments"],
      kpis: [
        { value: "203K", label: "followers on the RegisterKaro page" },
        { value: "2", label: "brand pages: fintech and business services" },
      ],
    },
    {
      platform: "instagram",
      title: "Instagram",
      tagline: "Reels with a hook in the first line and a reason to DM.",
      does: [
        "Reels for JSR Developers, many in collab with Build Glory: home tours, renovations, design explainers",
        "Hooks in Hinglish and English, written for the scroll: “2D mein confusion… 3D mein conversion.”",
        "On camera as the brand's face: interiors, site progress, design highlights",
        "Calls to action that bring in enquiries: “DM ‘HOME’ to start”",
        "Creator collabs on my own page for Evereve, VEGA and Swahaa Skincare",
        "Monthly calendars planned with the sales and design teams",
      ],
      formats: ["Reels", "Collab Reels", "Creator content", "Carousels"],
      kpis: [
        { value: "On cam", label: "face of JSR Developers" },
        { value: "3", label: "creator collabs on my own page" },
      ],
    },
    {
      platform: "youtube",
      title: "YouTube",
      tagline: "Shorts that follow a project from start to finish.",
      does: [
        "Shorts for JSR Developers, filmed on site and edited in CapCut",
        "Renovation journeys, like a resort renovation in Rishikesh, before and after",
        "Talking-head explainers on budgets, design decisions and delays",
        "Titles and descriptions managed in YouTube Studio",
      ],
      formats: ["Shorts", "Walkthroughs", "Explainers"],
      kpis: [],
    },
    {
      platform: "facebook",
      title: "Meta ads & leads",
      tagline: "Paid reach on Facebook and Instagram, and a follow-up on every lead.",
      does: [
        "Meta and Instagram ad campaigns set up in Ads Manager: objective, audience, placements and budget",
        "Ad creatives cut from the organic Reels and posts that already performed",
        "Lead forms and click-to-DM ads, so enquiries land where they can be answered fast",
        "Cost per lead and lead quality watched daily, budget moved to what works",
        "Every lead followed up and tracked in a sheet, from first message to booked call",
        "Warm leads handed to sales or closed directly, so ads turn into customers",
      ],
      formats: ["Lead ads", "Click-to-DM", "Boosted Reels", "Retargeting"],
      kpis: [],
    },
  ] as {
    platform: Platform;
    title: string;
    tagline: string;
    does: string[];
    formats: string[];
    kpis: { value: string; label: string }[];
  }[],

  services: [
    {
      title: "Social media management",
      text: "Your accounts handled end to end: posting, scheduling, replying to comments and DMs, and keeping every channel consistent.",
      deliverables: ["Account handling", "Posting & scheduling", "Comments & DMs"],
    },
    {
      title: "Content writing & scripting",
      text: "Captions, post copy, hooks and video scripts that sound like your brand and give people a reason to act.",
      deliverables: ["Captions & copy", "Video scripts", "Content marketing"],
    },
    {
      title: "Content & video creation",
      text: "Reels, Shorts and explainers planned, shot and presented on camera. A real face builds trust faster than any graphic.",
      deliverables: ["Reels & Shorts", "On-camera presenting", "Creator collabs"],
    },
    {
      title: "Video editing & design",
      text: "Edits in CapCut and creatives in Canva: captions on screen, clean cuts, carousels and post designs, ready to publish.",
      deliverables: ["CapCut editing", "Canva creatives", "Carousels"],
    },
    {
      title: "Meta & Instagram ads",
      text: "Performance campaigns in Meta Ads Manager, built from the organic posts that already work and tuned on cost per lead.",
      deliverables: ["Campaign setup", "Audiences & creatives", "Cost-per-lead tracking"],
    },
    {
      title: "Lead generation & follow-up",
      text: "Leads from ads, forms and DMs captured, followed up quickly and tracked until they turn into paying customers.",
      deliverables: ["Lead capture", "Client follow-ups", "Leads into customers"],
    },
    {
      title: "Strategy, calendars & analytics",
      text: "Monthly calendars built around your sales goals, and a monthly review of reach, engagement and enquiries.",
      deliverables: ["Monthly calendar", "Content pillars", "Insights review"],
    },
    {
      title: "AI-assisted workflows",
      text: "Claude AI and ChatGPT for research, first drafts and repurposing, so content ships faster without losing your voice.",
      deliverables: ["Claude AI", "Research & drafts", "Repurposing"],
    },
  ],

  caseStudies: [
    {
      slug: "bnypay",
      brand: "BNYPay",
      handle: "BNYPay",
      category: "Fintech · LinkedIn · Current role",
      accent: "mustard",
      profileStyle: "linkedin",
      summary:
        "BNYPay is a payments platform for businesses: collections, payouts and checkout. Since September 2026 I've run their LinkedIn, turning payments jargon into short videos, myth-busters and carousels that business owners actually read.",
      role: "Social media: LinkedIn strategy, scripts, captions, carousels and the brand's first comment on every post.",
      duration: "Sep 2026 – present",
      platforms: ["linkedin"],
      links: [
        { platform: "linkedin", label: "Latest video", url: "https://www.linkedin.com/feed/update/urn:li:activity:7533400531973742592" },
        { platform: "web", label: "bnypay.in", url: "https://www.bnypay.in/" },
      ],
      profile: {
        bio: [
          "Payments, collections and payouts for businesses",
          "Fintech · India",
          "One tap. One second. Done. ⚡ That's all your customer sees. But behind that one second, an entire world is working…",
        ],
      },
      posts: [
        { format: "Video", title: "One tap. One second. Done.", ...BNY, art: "wave", image: "/images/work/bny-one-tap.jpg" },
        { format: "Post", title: "Customers don't remember smooth payments.", ...BNY, art: "quote", image: "/images/work/bny-smooth-payments.jpg" },
        { format: "Carousel", title: "Your money has a journey too.", ...BNY, art: "grid", image: "/images/work/bny-money-journey.png" },
        { format: "Video", title: "Payment myth: more options = better checkout?", ...BNY, art: "stripes", image: "/images/work/bny-payment-myth.jpg" },
      ],
      goals: [
        "Build a LinkedIn presence for a young payments brand",
        "Explain payments in plain language for business owners",
        "Start conversations in the comments, not just collect likes",
      ],
      research: {
        image: "Clear, calm and trustworthy. Short sentences, one idea per post.",
        target: "Founders, small-business owners and finance teams in India choosing how to take payments.",
        values: "Speed, trust and no surprises.",
      },
      feed: {
        concept: [
          "Three formats on rotation: a short video, a myth-buster, and a carousel that walks through a process step by step.",
          "Every post ends on a question, and the brand adds the first comment: a poll, or a DM keyword like “SETTLEMENT”.",
        ],
      },
      planning: {
        cadence: ["2–3 LinkedIn posts a week, planned in a monthly calendar", "Video, myth-buster and carousel in rotation"],
        week: [
          { day: "Mon", format: "Video", topic: "How payments work" },
          { day: "Wed", format: "Carousel", topic: "Step-by-step explainer" },
          { day: "Fri", format: "Post", topic: "Myth vs fact" },
        ],
      },
      results: {
        period: "Since Sep 2026",
        headline: "A fintech page that explains instead of advertises.",
        bullets: [
          "A steady weekly rhythm of videos, myth-busters and carousels on LinkedIn.",
          "Every post ends with a question, and the brand's own first comment keeps the thread going.",
          "Clear calls to action: a DM keyword, a poll, or a link to bnypay.in.",
        ],
        insights: [
          { label: "Format", note: "Video · Carousel · Post" },
          { label: "Engagement", note: "First-comment prompts" },
          { label: "CTA", note: "DM keywords + polls" },
        ],
      },
      skills: ["LinkedIn strategy", "Explainer scripts", "Carousel writing", "Community prompts"],
      tools: ["LinkedIn", "Canva", "CapCut", "ChatGPT"],
    },
    {
      slug: "jsr-developer",
      brand: "JSR Developers",
      handle: "@jsrdeveloper",
      category: "Interiors & architecture · Instagram + YouTube",
      accent: "forest",
      profileStyle: "instagram",
      summary:
        "JSR Developers is an interior design and architecture firm in Gurugram, often working in collab with Build Glory. I ran their social media end to end and became the face of the company on camera, presenting home tours, site progress, renovations and design explainers.",
      role: "Social Media Executive: calendars, scripts, shoots, on-camera presenting, posting, engagement and analytics.",
      duration: "Jan – Jul 2026",
      platforms: ["instagram", "youtube"],
      links: [
        { platform: "instagram", label: "@jsrdeveloper", url: "https://www.instagram.com/jsrdeveloper/" },
        { platform: "youtube", label: "JSR Developers", url: "https://www.youtube.com/@JSRDevelopers" },
      ],
      profile: {
        bio: ["Architecture · Construction · Interiors", "Dream 🧿 Design ✨ Deliver with JSR 🏠", "Gurugram, India"],
        highlights: ["Home tours", "Sites", "Interiors", "Build Glory"],
      },
      posts: [
        { format: "Reel", title: "Home tour: when a vision becomes reality", ...JSR, art: "sun", image: "/images/work/jsr-Dac4ddvPU33.jpg" },
        { format: "Reel", title: "Still guessing your home cost? DM ‘HOME’", ...JSR, art: "quote", image: "/images/work/jsr-DW9GAkBj9sp.jpg" },
        { format: "Reel", title: "A dream home is too valuable for random choices", ...JSR, art: "arch", image: "/images/work/jsr-DcQ21-Nv11q.jpg" },
        { format: "Reel", title: "Stop! One wrong decision could cost ₹5–10 lakhs", ...JSR, art: "stripes", image: "/images/work/jsr-DbA9rUmiPOw.jpg" },
        { format: "Reel", title: "2D mein confusion… 3D mein conversion.", ...JSR, art: "grid", image: "/images/work/jsr-DYrpRgBC2i2.jpg" },
        { format: "Reel", title: "80% complete… aur honestly?", ...JSR, art: "wave", image: "/images/work/jsr-DWq9XY1D88q.jpg" },
        { format: "Reel", title: "Planning to build your dream home?", ...JSR, art: "arch", image: "/images/work/jsr-Da2oujyTqLr.jpg" },
        { format: "Short", title: "Resort renovation, Rishikesh", ...JSR, art: "stripes", image: "/images/work/yt-LHhcGShDQDc.jpg" },
        { format: "Short", title: "Budget nahi… clarity", ...JSR, art: "sun", image: "/images/work/yt-TpdahdkKYPw.jpg" },
      ],
      goals: [
        "Grow engagement and visibility with consistent Reels",
        "Build trust by showing real projects as they take shape",
        "Turn content into enquiries with a clear DM call to action",
        "Keep every month's content aligned with sales goals",
      ],
      research: {
        image: "Transparent and personal: real sites, real progress, a real person presenting.",
        target: "Families in Gurugram and Delhi NCR planning to build, renovate or do interiors.",
        values: "Show the work, not just the brochure.",
      },
      feed: {
        concept: [
          "Reels lead the feed: home tours, renovation journeys and design explainers, presented on camera and often posted as collabs with Build Glory.",
          "Hooks mix Hinglish and English, and calls to action ask for a DM (“DM ‘HOME’ to start”) so content turns into enquiries.",
        ],
      },
      planning: {
        cadence: ["A structured monthly calendar aligned with marketing and sales goals", "Saturday site visits to film progress and before-and-after footage"],
        week: [
          { day: "Mon", format: "Reel", topic: "Home tour" },
          { day: "Wed", format: "Reel", topic: "Design explainer" },
          { day: "Fri", format: "Short", topic: "Renovation update" },
          { day: "Sat", format: "Video", topic: "Site visit shoot" },
        ],
      },
      results: {
        period: "Jan – Jul 2026",
        headline: "A design studio with a face, and a feed built to bring in enquiries.",
        bullets: [
          "Consistent engagement growth and stronger visibility through Reel campaigns and storytelling.",
          "Content planned with sales and design teams around lead generation and conversion.",
          "Strategy tuned each month on reach, engagement and enquiry trends.",
        ],
        insights: [
          { label: "Reach", note: "Tracked monthly" },
          { label: "Engagement", note: "Tracked monthly" },
          { label: "Enquiry trends", note: "Shared with sales" },
        ],
      },
      skills: ["On-camera presenting", "Reel creation", "Hinglish hooks", "Lead generation"],
      tools: ["Meta Business Suite", "CapCut", "Canva", "YouTube Studio"],
    },
    {
      slug: "register-karo",
      brand: "RegisterKaro",
      handle: "RegisterKaro",
      category: "Business services · LinkedIn, X + YouTube",
      accent: "tomato",
      profileStyle: "linkedin",
      summary:
        "RegisterKaro helps founders register and run their companies, with 203,926 followers on LinkedIn. I managed 8–9 client accounts across X and YouTube, and wrote and presented video explainers on camera for their LinkedIn page: LLPs, Private Limited companies and incorporation documents.",
      role: "Social Media Executive: calendars, explainer scripts, on-camera presenting, captions, short-form video and scheduling.",
      duration: "Internship",
      platforms: ["linkedin", "x", "youtube"],
      links: [
        {
          platform: "linkedin",
          label: "LLP explainer",
          url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7436741409069633536",
        },
        { platform: "web", label: "registerkaro.in", url: "https://www.registerkaro.in/" },
      ],
      profile: {
        followers: "203,926",
        bio: [
          "Business registration & compliance for founders",
          "Business services · India",
          "Choosing a business structure isn't just paperwork. It impacts taxation, compliance, fundraising and long-term growth. 📈",
        ],
      },
      posts: [
        { format: "Video", title: "Private Limited vs the rest: which to pick?", ...RK, art: "chart", image: "/images/work/rk-private-limited.jpg" },
        { format: "Video", title: "Why startups choose an LLP", ...RK, art: "quote", image: "/images/work/rk-llp.jpg" },
        { format: "Video", title: "Documents you need to register a company", ...RK, art: "grid", image: "/images/work/rk-documents.jpg" },
      ],
      goals: [
        "Keep 8–9 client accounts publishing consistently",
        "Turn dense legal and finance topics into short video scripts",
        "Plan structured calendars for finance and service campaigns",
      ],
      research: {
        image: "Clear and credible: plain language for legal and financial topics.",
        target: "First-time founders and small businesses deciding how to register.",
        values: "Accuracy, clarity, consistency.",
      },
      feed: {
        concept: [
          "A LinkedIn video series, one question per episode: which structure, which documents, why an LLP.",
          "Every client account got a structured calendar of campaign posts, explainers and reminders, scheduled ahead and tracked in sheets.",
        ],
      },
      planning: {
        cadence: ["A monthly calendar for each client account", "Explainer videos written as a series, one question per episode"],
        week: [
          { day: "Mon", format: "Video", topic: "Explainer episode" },
          { day: "Wed", format: "Post", topic: "Campaign post" },
          { day: "Fri", format: "Short", topic: "Quick tip" },
        ],
      },
      results: {
        period: "Internship",
        headline: "Nine accounts on schedule, and a video series for a 200K-follower page.",
        bullets: [
          "Managed 8–9 client accounts across X and YouTube.",
          "Wrote and presented RegisterKaro's LinkedIn video explainer series on camera.",
          "Supported promotional shoots and digital marketing campaigns.",
        ],
        insights: [
          { label: "Page followers", value: 203926 },
          { label: "Client accounts", note: "8–9" },
          { label: "Platforms", note: "LinkedIn · X · YouTube" },
        ],
      },
      skills: ["Explainer scripts", "On-camera presenting", "Calendar planning", "Short-form video"],
      tools: ["Google Sheets", "Canva", "CapCut", "ChatGPT"],
    },
  ] as CaseStudy[],

  /**
   * Brands she has created for, shown with their logos under the stats. Logos are transparent
   * PNGs/SVGs in /public/logos/brands; to add one with a white background, run
   * `node scripts/make-transparent-logos.mjs <file>` first.
   */
  brands: [
    { name: "BNYPay", note: "Fintech · current", logo: "/logos/brands/bnypay-icon.png" },
    { name: "RegisterKaro", note: "Business services", logo: "/logos/brands/registerkaro.svg" },
    { name: "JSR Developers", note: "Interiors & architecture", logo: "/logos/brands/jsr.png" },
    { name: "Build Glory", note: "Interiors · collabs", logo: "/logos/brands/build-glory.png" },
    { name: "Evereve", note: "Creator collab", logo: "/logos/brands/evereve.png" },
    { name: "VEGA", note: "Creator collab", logo: "/logos/brands/vega.png" },
    { name: "Swahaa Skincare", note: "Creator collab", logo: "/logos/brands/swahaa.png" },
  ],

  /** Campaign write-ups with per-post stats. Empty hides the section: add real campaigns here. */
  campaigns: [] as Campaign[],

  /** How she works, step by step. */
  process: [
    { title: "Plan", text: "Goals agreed with marketing and sales, turned into a monthly content calendar." },
    { title: "Create", text: "Hook, script and caption written; shot on camera, edited in CapCut, designed in Canva." },
    { title: "Publish", text: "Posted and scheduled on time, with a first comment and replies to every DM." },
    { title: "Promote", text: "The best organic posts become Meta and Instagram ads, tuned on cost per lead." },
    { title: "Convert", text: "Every lead followed up and tracked, from first message to paying customer." },
    { title: "Review", text: "Reach, engagement, leads and conversions checked, and next month adjusted." },
  ],

  /** The sample month shown in "How I work". Days 1–30; one post per entry. */
  calendar: {
    month: "A typical month",
    /** 0 = Monday. The grid starts on a Sunday, like November 2026. */
    startsOn: 6,
    days: 30,
    posts: [
      { day: 2, platform: "linkedin", label: "Explainer video" },
      { day: 3, platform: "instagram", label: "Home tour Reel" },
      { day: 4, platform: "linkedin", label: "Carousel" },
      { day: 6, platform: "linkedin", label: "Myth vs fact" },
      { day: 7, platform: "youtube", label: "Site shoot" },
      { day: 9, platform: "linkedin", label: "Explainer video" },
      { day: 10, platform: "instagram", label: "Hook Reel" },
      { day: 11, platform: "linkedin", label: "Carousel" },
      { day: 13, platform: "youtube", label: "Renovation Short" },
      { day: 16, platform: "linkedin", label: "Explainer video" },
      { day: 17, platform: "instagram", label: "Creator collab" },
      { day: 18, platform: "linkedin", label: "Poll in comments" },
      { day: 20, platform: "linkedin", label: "Myth vs fact" },
      { day: 21, platform: "youtube", label: "Site shoot" },
      { day: 23, platform: "linkedin", label: "Explainer video" },
      { day: 24, platform: "instagram", label: "DM-keyword Reel" },
      { day: 25, platform: "linkedin", label: "Carousel" },
      { day: 27, platform: "youtube", label: "Before & after" },
      { day: 30, platform: "linkedin", label: "Month recap" },
    ] as { day: number; platform: Platform; label: string }[],
  },

  /**
   * Her real published posts. Each tile opens the live post (embedded) in a pop-up, and links
   * out to the platform. Add, remove or reorder freely.
   */
  work: [
    // BNYPay · LinkedIn (current role)
    { platform: "linkedin", brand: "BNYPay", format: "Video", title: "One tap. One second. Done.", url: "https://www.linkedin.com/feed/update/urn:li:activity:7533400531973742592", embed: li("urn:li:activity:7533400531973742592"), thumb: "/images/work/bny-one-tap.jpg" },
    { platform: "linkedin", brand: "BNYPay", format: "Post", title: "Customers don't remember smooth payments. They remember broken ones.", url: "https://www.linkedin.com/feed/update/urn:li:activity:7533055154644746241", embed: li("urn:li:activity:7533055154644746241"), thumb: "/images/work/bny-smooth-payments.jpg" },
    { platform: "linkedin", brand: "BNYPay", format: "Carousel", title: "Your money has a journey too: the four stops of a payment", url: "https://www.linkedin.com/feed/update/urn:li:activity:7530518305355317248", embed: li("urn:li:activity:7530518305355317248"), thumb: "/images/work/bny-money-journey.png" },
    { platform: "linkedin", brand: "BNYPay", format: "Video", title: "Payment myth: more payment options = a better checkout?", url: "https://www.linkedin.com/feed/update/urn:li:activity:7527981953095139328", embed: li("urn:li:activity:7527981953095139328"), thumb: "/images/work/bny-payment-myth.jpg" },
    // RegisterKaro · LinkedIn video series
    { platform: "linkedin", brand: "RegisterKaro", format: "Video", title: "Private Limited vs the rest: which structure should you pick?", url: "https://www.linkedin.com/feed/update/urn:li:activity:7471531829200789504", embed: li("urn:li:activity:7471531829200789504"), thumb: "/images/work/rk-private-limited.jpg" },
    { platform: "linkedin", brand: "RegisterKaro", format: "Video", title: "The documents you need to register a company, fast", url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7466378082455678976", embed: li("urn:li:ugcPost:7466378082455678976"), thumb: "/images/work/rk-documents.jpg" },
    { platform: "linkedin", brand: "RegisterKaro", format: "Video", title: "Why so many startups choose an LLP", url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7436741409069633536", embed: li("urn:li:ugcPost:7436741409069633536"), thumb: "/images/work/rk-llp.jpg" },
    // JSR Developers · Instagram Reels
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "A dream home is too valuable for random choices", ...ig("DcQ21-Nv11q") },
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "Stop! One wrong decision could cost you ₹5–10 lakhs", ...ig("DbA9rUmiPOw") },
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "Planning to build your dream home?", ...ig("Da2oujyTqLr") },
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "Home tour: every dream home starts with a vision", ...ig("Dac4ddvPU33") },
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "2D mein confusion… 3D mein conversion.", ...ig("DYrpRgBC2i2") },
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "Still guessing your home cost? DM ‘HOME’", ...ig("DW9GAkBj9sp") },
    { platform: "instagram", brand: "JSR Developers", format: "Reel", title: "80% complete… aur honestly?", ...ig("DWq9XY1D88q") },
    // JSR Developers · YouTube Shorts
    { platform: "youtube", brand: "JSR Developers", format: "Short", title: "Before & After begins: resort renovation in Rishikesh", ...yt("LHhcGShDQDc") },
    { platform: "youtube", brand: "JSR Developers", format: "Short", title: "Sabse bada problem budget nahi hota… clarity hoti hai.", ...yt("TpdahdkKYPw") },
    { platform: "youtube", brand: "JSR Developers", format: "Short", title: "It's not just “choose a design & done”", ...yt("VDgK0OMPXQM") },
    // Her own page · creator collabs
    { platform: "instagram", brand: "Creator collabs", format: "Reel", title: "Evereve period panty: wear it, forget it", ...ig("DeXAS8JxLai", "me-evereve") },
    { platform: "instagram", brand: "Creator collabs", format: "Reel", title: "VEGA 3-in-1 styler: one styler, three moods", ...ig("Dd0ignWxk2Z", "me-vega") },
    { platform: "instagram", brand: "Creator collabs", format: "Reel", title: "Swahaa Skincare: dry skin needs a little extra love", ...ig("DfewpW5MMIb", "me-swahaa") },
  ] as WorkItem[],

  /** Tile colours for each brand on the content wall. */
  workColors: {
    BNYPay: BNY,
    RegisterKaro: RK,
    "JSR Developers": JSR,
    "Creator collabs": ME,
  } as Record<string, { bg: string; fg: string }>,

  experience: [
    {
      years: "Sep 2026 – now",
      role: "Social Media Executive",
      org: "BNYPay · Fintech",
      text: "Runs LinkedIn for a payments startup: short videos, myth-busters and carousels that explain payments in plain language, with first-comment prompts and DM keywords to start conversations.",
    },
    {
      years: "Jan – Jul 2026",
      role: "Social Media Executive",
      org: "JSR Developers · Gurugram",
      text: "Ran social end to end and was the company's face on camera. Reels and Shorts, many in collab with Build Glory; monthly calendars with sales and design; Saturday site shoots; content tuned on reach, engagement and enquiries.",
    },
    {
      years: "Internship",
      role: "Social Media Executive Intern",
      org: "RegisterKaro",
      text: "Managed 8–9 client accounts across X and YouTube, and wrote and presented video explainers for the brand's 200K-follower LinkedIn page.",
    },
    {
      years: "Ongoing",
      role: "Content creator",
      org: "@astha_11___ · Instagram",
      text: "Brand collabs on my own page for Evereve, VEGA and Swahaa Skincare: scripted, shot, presented and captioned.",
    },
  ],
  education: [
    { years: "2024 – 2026", title: "MBA, Marketing Management", org: "Dr. D. Y. Patil Vidyapeeth (Online)" },
    { years: "2020 – 2023", title: "BBA", org: "Babu Banarasi Das University, Lucknow" },
  ],
  tools: [
    { short: "Ma", name: "Meta Ads & Business Suite" },
    { short: "Ig", name: "Instagram Insights" },
    { short: "Yt", name: "YouTube Studio" },
    { short: "Cv", name: "Canva" },
    { short: "Cc", name: "CapCut" },
    { short: "Cl", name: "Claude AI" },
    { short: "Gp", name: "ChatGPT" },
    { short: "Gs", name: "Google Sheets" },
    { short: "Li", name: "LinkedIn" },
    { short: "Ms", name: "MS Office" },
  ],
  skills: [
    "Social media management",
    "Posting & scheduling",
    "Content writing",
    "Content marketing",
    "Content scripting",
    "Content creation",
    "Video creation",
    "Video editing",
    "Canva design",
    "Meta & Instagram ads",
    "Performance marketing",
    "Lead generation",
    "Client follow-ups",
    "Converting leads to customers",
    "On-camera presenting",
    "Claude AI",
  ],
  /** Empty lists hide their block on the resume. */
  languages: [] as { name: string; level: string }[],
  interests: [] as string[],

  /** Client quotes. Empty hides the section: add real recommendations here. */
  testimonials: [] as { quote: string; name: string; title: string }[],
};

export type Site = typeof site;
