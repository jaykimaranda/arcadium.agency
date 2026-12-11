# Build Standards — what "industry standard" means for every site

Every build from this template is held to the targets below. Most are **enforced automatically**
(`npm run validate` locally, plus GitHub Actions CI on every push). The rest are checked by hand
in the QA phase of `paper-to-astro-checklist.md`.

Last reviewed: 2026-12-11.

---

## 1. Performance (Core Web Vitals)

| Metric                          | Target   | Enforced by                                       |
| ------------------------------- | -------- | ------------------------------------------------- |
| Largest Contentful Paint (LCP)  | ≤ 2.5 s  | Lighthouse CI (fails build)                       |
| Interaction to Next Paint (INP) | ≤ 200 ms | Field data in Search Console / PageSpeed Insights |
| Cumulative Layout Shift (CLS)   | ≤ 0.1    | Lighthouse CI (fails build)                       |
| Total Blocking Time             | ≤ 200 ms | Lighthouse CI (warning)                           |
| Lighthouse Performance          | ≥ 90     | Lighthouse CI (fails build)                       |

**How the template gets there:**

- Static HTML by default; zero JS unless a component needs it.
- Fonts self-hosted through the Fonts API; only the above-the-fold font is preloaded.
- `<Image />` generates AVIF/WebP, `srcset` and width/height (no layout shift).
- The hero/LCP image uses `loading="eager"` + `fetchpriority="high"`; everything else is lazy.
- Hover prefetch for internal links.
- `/_astro/*` assets cached for a year as immutable (`public/_headers`).

**Rules:** no third-party scripts in `<head>` without a reason; load GTM, chat widgets and embeds as late as possible; no autoplay video above the fold without a poster.

---

## 2. Accessibility: WCAG 2.2 Level AA

WCAG 2.2 AA is the current benchmark (WCAG 3 is still an unfinished W3C draft).

| Check                                                    | Enforced by                                           |
| -------------------------------------------------------- | ----------------------------------------------------- |
| Alt text, labels, ARIA validity, heading/landmark misuse | ESLint `jsx-a11y-strict` rules on every `.astro` file |
| Lighthouse Accessibility ≥ 95                            | Lighthouse CI (fails build)                           |
| Keyboard-only navigation, visible focus, skip link       | Manual QA                                             |
| Colour contrast ≥ 4.5:1 text / 3:1 large text & UI       | Manual QA + Lighthouse                                |
| Target size ≥ 24×24 px (WCAG 2.2)                        | Manual QA                                             |
| `prefers-reduced-motion` respected                       | Built into `global.css`                               |
| Screen reader pass (VoiceOver or NVDA) on key pages      | Manual QA                                             |

Automated tools catch roughly a third to half of issues. The manual checks are not optional.

---

## 3. Technical SEO

Built into the template:

- Unique `<title>` + meta description per page (`BaseLayout` requires a title).
- Absolute canonical URLs from `site` in `astro.config.mjs`.
- `robots` meta with `max-image-preview:large` and `max-snippet:-1` (allows full snippets in search and AI answers).
- Open Graph + Twitter cards with 1200×630 image and alt text.
- `sitemap-index.xml` auto-generated, utility pages excluded.
- `robots.txt` generated from the `site` URL, so it can't point at the wrong domain.
- One `<h1>` per page, logical heading order, semantic HTML landmarks.
- Breadcrumbs with `BreadcrumbList` schema on nested pages.
- `trailingSlash` set once and matched by every internal link.
- 301 redirects for every old URL during a migration (`redirects` in config).
- Lighthouse SEO ≥ 95 (fails build).

At launch: verify in **Google Search Console** and **Bing Webmaster Tools**, submit the sitemap, and watch Coverage for 2–4 weeks.

---

## 4. Structured data (schema.org JSON-LD)

Typed builders live in `src/lib/schema.ts`, are rendered by `JsonLd.astro`, and are passed to the layout via the `schema` prop.

| Page                            | Schema                                                                      |
| ------------------------------- | --------------------------------------------------------------------------- |
| Home                            | `Organization`, `WebSite` (+ `Person` for a founder-led brand)              |
| Service pages                   | `Service` (+ `BreadcrumbList`)                                              |
| Blog posts                      | `BlogPosting` with author, `datePublished`, `dateModified`                  |
| Any FAQ section                 | `FAQPage` (via `Faq.astro`)                                                 |
| Local businesses (dental, vet…) | `LocalBusiness` subtype, e.g. `Dentist`, `VeterinaryCare` (add per project) |

**Rules:**

- Only mark up content that is **visible on the page**.
- Use the same `@id`s (`/#organization`, `/#person`) so entities link together across pages.
- Validate with the Schema.org validator before launch.
- Note: Google stopped showing FAQ rich results in May 2026, but `FAQPage` markup is still valid and still read to understand the page. Keep it for real Q&A content; don't add FAQs just for markup.

---

## 5. AEO — Answer Engine Optimisation

Goal: get your content pulled as _the_ answer in featured snippets, voice and AI answers.

**Content rules (apply to every page and post):**

- **Answer first.** The first one or two sentences under a heading answer the question completely on their own. Detail comes after.
- **Headings phrased like real questions** people search ("How long does a Webflow build take?").
- **Short, specific answers** (40–60 words) for definitions, prices, timelines and steps, then expand.
- **Use lists and tables** for steps, comparisons and specs. Answer engines extract these cleanly.
- **One topic per page.** Don't bury five services in one page; give each a URL.
- **Real FAQ sections** on service pages, using `Faq.astro`: native `<details>`, `<h3>` questions and matching schema.

---

## 6. GEO — Generative Engine Optimisation (AI search: Google AI Overviews / AI Mode, ChatGPT, Perplexity, Claude, Gemini)

Grounded position (Dec 2026): **Google says optimising for its AI features is ordinary SEO.** There's no special file or markup that gets you cited. What helps is being crawlable, being clearly the source, and being specific.

**Do:**

- **Stay crawlable.** `robots.txt` allows all crawlers by default. Opting out of AI _training_ (GPTBot, Google-Extended, Applebot-Extended, ClaudeBot, CCBot) is a per-client business decision; the lines are pre-written and commented out in `src/pages/robots.txt.ts`. Never block search crawlers by accident.
- **Server-rendered HTML.** Astro's static HTML means every word is in the page source. Many AI crawlers don't run JavaScript, so never put key content behind client-side rendering.
- **Consistent entity data.** Same business name, description, address and profiles across the site, schema `sameAs`, Google Business Profile, LinkedIn and directories (all from `src/lib/site.ts`).
- **Original, specific facts** that AI can quote and attribute: prices or ranges, timelines, process steps, numbers, named case studies with results.
- **Visible authorship and freshness.** Author name, published and "Updated" dates on posts, matching `dateModified` in schema. Update key pages when facts change.
- **Cite sources** for claims, and link to them.
- **Earn mentions elsewhere** (reviews, directories, guest posts, podcasts). AI answers lean heavily on third-party sources.

**Don't (no evidence it helps):**

- `llms.txt`: Google has said its search and AI features don't use it, and studies show almost no AI crawler requests for it. Optional for developer/docs sites only; not part of this standard.
- Separate "AI-only" pages, hidden text for bots, keyword-stuffed Q&A, or schema for content that isn't on the page.

**Measure:** track referrals from `chatgpt.com`, `perplexity.ai`, `gemini.google.com` and similar in GA4. Periodically ask the main assistants the client's core questions and note whether the site is cited.

---

## 7. Security

- HTTPS only; HSTS set in `public/_headers` (Netlify / Cloudflare Pages; Vercel uses `vercel.json`).
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`.
- No secrets in the repo: `.env` is git-ignored, and only `PUBLIC_` variables reach the browser.
- Forms: server-side validation plus spam protection (honeypot and/or Turnstile).
- JSON-LD output is escaped (`JsonLd.astro`) so content can't break out of the script tag.
- Content-Security-Policy: add per project once third-party scripts (GTM, widgets) are known. Astro's `security.csp` option can hash scripts and styles automatically.
- Run `npm audit` before launch; keep Astro on the latest v6 patch.

---

## 8. Code quality & workflow

| Standard                     | Tool                                                                               | Command              |
| ---------------------------- | ---------------------------------------------------------------------------------- | -------------------- |
| Type safety                  | TypeScript strict + `astro check`                                                  | `npm run check`      |
| Lint + accessibility rules   | ESLint 10, typescript-eslint, eslint-plugin-astro (jsx-a11y strict)                | `npm run lint`       |
| Formatting                   | Prettier + prettier-plugin-astro                                                   | `npm run format`     |
| Consistent editors           | `.editorconfig`, `.gitattributes` (LF line endings)                                | —                    |
| Everything at once           | —                                                                                  | `npm run validate`   |
| Performance/a11y/SEO budgets | Lighthouse CI (`lighthouserc.json`)                                                | `npm run lighthouse` |
| CI                           | GitHub Actions (`.github/workflows/ci.yml`) runs all of the above on every push/PR | —                    |

**Git:** `main` is always deployable; work on branches; use clear commit messages (e.g. `feat: add services page`, `fix: hero image CLS`); deploy previews for review.

---

## 9. Definition of done (per page)

- [ ] Matches the Paper design at every breakpoint
- [ ] Unique title + description; one `<h1>`; correct schema for the page type
- [ ] Answer-first copy under each heading; FAQ where it helps
- [ ] All images via `<Image />` with real alt text
- [ ] Keyboard and screen-reader pass
- [ ] `npm run validate` passes; Lighthouse budgets pass in CI
