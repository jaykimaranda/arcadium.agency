# Paper Design → Astro Build Checklist

Use this every time a Paper design is handed off. Work top to bottom; don't skip a phase.
Targets and the reasons behind them are in `build-standards.md`.
Tick `[x]` as you go and keep this file in the project's `context/` folder.

---

## Phase 0 — Intake (before writing any code)

- [ ] `context/project-brief.md` filled in (client, domain, pages, host, forms, integrations)
- [ ] Paper file opened; every artboard/page listed with its target route
- [ ] Desktop, tablet and mobile artboards exist for each page (if missing → flag, don't guess)
- [ ] Hover / active / focus / open states designed for buttons, links, nav, dropdowns, forms (if missing → flag)
- [ ] Old site URLs exported (Webflow sitemap.xml) for redirect mapping
- [ ] Content source decided per page: hard-coded, Markdown collection, or CMS
- [ ] Copy is final or clearly marked as placeholder
- [ ] Image/video assets available at full resolution (not screenshots)

**Paper tools to pull from the design:**

| Need                              | Tool                                 |
| --------------------------------- | ------------------------------------ |
| File/page overview                | `get_basic_info`, `get_tree_summary` |
| Visual reference                  | `get_screenshot` per artboard        |
| Structure / markup starting point | `get_jsx`                            |
| Exact spacing, sizes, colors      | `get_computed_styles`                |
| Design tokens                     | `get_tokens`                         |
| Fonts used                        | `get_font_family_info`               |
| Images / icons / SVGs             | `export`                             |

---

## Phase 1 — Project setup

- [ ] Copied `astro-starter-template/` → new project folder, renamed in `package.json`
- [ ] `npm install` runs clean; Node ≥ 22.12.0 (Astro v6)
- [ ] `astro.config.mjs`: `site` = real production domain
- [ ] `trailingSlash` matches the old site's URL style
- [ ] `public/robots.txt` sitemap URL updated
- [ ] `src/lib/site.ts` filled (name, contact, address, social, nav)
- [ ] `.env` created from `.env.example` (never committed)
- [ ] Git repo initialised, first commit made

---

## Phase 2 — Design system (tokens first, pages second)

- [ ] Colors from Paper → `src/styles/tokens.css` (`--color-*`)
- [ ] Type scale → `--text-*` (use `clamp()` where desktop/mobile sizes differ)
- [ ] Line-heights, letter-spacing, font weights captured
- [ ] Spacing scale → `--space-*`; section paddings → `.padding-section-*`
- [ ] Container widths → `--container-*`; page gutter → `--padding-global`
- [ ] Radii, shadows, borders, transitions → tokens
- [ ] Breakpoints agreed (template uses 991 / 767 / 479, Webflow-style)
- [ ] Fonts picked from Paper (or `context/google-fonts-for-agency-sites.md`) and added via Fonts API in `astro.config.mjs` (only weights actually used); `<Font preload />` only for above-the-fold fonts
- [ ] No hard-coded hex values / px sizes left in components — only tokens

---

## Phase 3 — Components

Build shared pieces before pages.

- [ ] Inventory: list every repeated block in the Paper file (buttons, cards, CTA, testimonial, FAQ, etc.)
- [ ] Global: Header/nav (desktop + mobile menu), Footer
- [ ] UI primitives: Button variants, links, form fields, badges, icons
- [ ] Section components in `src/components/sections/` with typed `Props`
- [ ] Naming follows Client-First style (`section_hero`, `hero_heading`, `is-active`)
- [ ] Each component's styles are scoped; `:global()` used only for rich text / slot content
- [ ] Props have sensible defaults; optional slots checked with `Astro.slots.has()`
- [ ] No component uses `client:*` unless it truly needs a framework; plain `<script>` first

---

## Phase 4 — Pages & content

- [ ] One file per route in `src/pages/` matching the old URL slugs
- [ ] Every page uses `BaseLayout` with a unique `title` + `description`
- [ ] Collections defined in `src/content.config.ts` with Zod schemas (blog, services, team, locations…)
- [ ] Dynamic routes use `getStaticPaths()`; lists are explicitly sorted
- [ ] CMS/Webflow content migrated; rich text HTML is valid (no unclosed tags or `<div>` inside `<p>`)
- [ ] Custom `404.astro` styled to the design
- [ ] Legal pages (privacy, terms, accessibility statement) present if required

---

## Phase 5 — Images & media

- [ ] Images exported from Paper into `src/assets/images/` (not `public/`) so they get optimised
- [ ] All images rendered with `<Image />` / `<Picture />`; every one has meaningful `alt` (or `alt=""` if decorative)
- [ ] Hero/LCP image: `loading="eager"` and `fetchpriority="high"`; everything else lazy
- [ ] SVG icons imported as components (`import Icon from '…svg'`) with `fill="currentColor"`
- [ ] Remote image hosts added to `image.domains`
- [ ] OG image 1200×630 in `public/` and set in `site.ts`; favicon set (svg + png/ico fallback)
- [ ] Videos: compressed, `poster` set, no autoplay with sound

---

## Phase 6 — Interactions & behaviour

- [ ] Mobile menu opens/closes, has `aria-expanded`, closes on link click and Escape
- [ ] Dropdowns, tabs, accordions, sliders rebuilt (no Webflow.js) and keyboard-accessible
- [ ] Animations match Paper timing/easing; respect `prefers-reduced-motion`
- [ ] Smooth anchor scrolling accounts for sticky header offset
- [ ] Third-party embeds (maps, booking widgets, reviews) load lazily or with `is:inline`
- [ ] If `<ClientRouter />` is used, all init scripts re-run on `astro:page-load`

---

## Phase 7 — Forms

- [ ] Form backend chosen (Netlify Forms / Formspree / Astro Action / serverless function)
- [ ] Labels tied to inputs, required fields marked, proper `type`/`autocomplete`
- [ ] Validation + error + success states built (and designed)
- [ ] Spam protection (honeypot and/or Turnstile)
- [ ] Test submission received at the client's email
- [ ] Conversion event fires (GTM/GA4) on success

---

## Phase 8 — SEO & tracking

- [ ] Unique `<title>` (≤ 60 chars) and meta description (≤ 160) per page
- [ ] One `<h1>` per page; heading order not skipped
- [ ] Canonical URLs correct (production domain, matching trailing slash setting)
- [ ] JSON-LD schema: Organization / LocalBusiness / Dentist, BlogPosting, FAQPage, BreadcrumbList as needed
- [ ] `sitemap-index.xml` generated; drafts/noindex pages excluded
- [ ] `redirects` in config map every old URL that changed (301)
- [ ] GTM / GA4 / pixels added in the layout with `is:inline`; consent banner if required
- [ ] Open Graph + Twitter tags verified with a share debugger

---

## Phase 9 — QA (compare against Paper screenshots)

- [ ] Side-by-side visual check at 1440, 1280, 991, 767, 479, 375 px
- [ ] Spacing/typography spot-checked with `get_computed_styles` values
- [ ] No horizontal scroll at any width
- [ ] Links: no 404s, external links correct, tel:/mailto: work
- [ ] Accessibility: keyboard-only pass, visible focus, color contrast AA, skip link works, landmarks present
- [ ] Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] Cross-browser: Chrome, Safari (incl. iOS), Firefox, Edge
- [ ] `npm run validate` passes (types, lint incl. a11y, formatting, build)
- [ ] Lighthouse CI budgets pass: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- [ ] Structured data validated (validator.schema.org) on every page type
- [ ] AEO/GEO: answer-first copy, FAQ on service pages, author + updated dates on posts, `site.ts` entity data complete

---

## Phase 10 — Deploy & handoff

- [ ] Host chosen; adapter added only if a page needs on-demand rendering
- [ ] Env vars set on the host
- [ ] Preview/staging URL reviewed by client (staging set to `noindex`)
- [ ] DNS TTL lowered → DNS switched from Webflow → SSL verified → www/non-www redirect set
- [ ] Google Search Console: property verified, sitemap submitted, old-URL coverage watched for 2–4 weeks
- [ ] Analytics receiving data on production
- [ ] README updated: how to run, edit content, and deploy
- [ ] Webflow site kept (unpublished, not deleted) until the new site is confirmed stable
