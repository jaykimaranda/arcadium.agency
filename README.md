# Astro Starter Template

Reusable starting point for client sites built from Paper designs (Astro v6 — `^6.4.8`, static output).

## Start a new project

1. Copy this whole folder and rename it (e.g. `client-name-site`). Skip `node_modules/` if present.
2. Change `"name"` in `package.json`.
3. `npm install` (Node ≥ 22.12.0)
4. `npm run dev` → http://localhost:4321
5. Fill in `context/project-brief.md`, then work through `context/paper-to-astro-checklist.md`.

## Scripts

| Command                           | What it does                                                                      |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server (http://localhost:4321)                                                |
| `npm run check`                   | TypeScript + template check                                                       |
| `npm run lint` / `lint:fix`       | ESLint incl. accessibility rules                                                  |
| `npm run format` / `format:check` | Prettier                                                                          |
| `npm run build`                   | Build to `dist/`                                                                  |
| `npm run validate`                | check + lint + format:check + build (run before every push)                       |
| `npm run lighthouse`              | Lighthouse CI budgets against `dist/` (needs Chrome; also runs in GitHub Actions) |

Standards every build must meet: `context/build-standards.md`.

## What's included

- `src/layouts/BaseLayout.astro` — html shell, fonts, SEO, skip link, header/footer
- `src/components/global/` — `Seo` (meta, OG, Twitter, canonical, robots), `JsonLd`, `Breadcrumbs` (+ schema), `Header` (accessible mobile toggle), `Footer`
- `src/components/sections/Faq.astro` — AEO-friendly FAQ with `FAQPage` schema
- `src/lib/schema.ts` — typed JSON-LD builders (Organization, WebSite, Person, Service, BlogPosting, FAQPage, BreadcrumbList)
- `src/pages/robots.txt.ts` — robots.txt generated from `site` (AI-training opt-out lines ready, commented)
- `public/_headers` — security + caching headers (Netlify / Cloudflare Pages)
- Tooling: ESLint (a11y strict), Prettier, EditorConfig, Lighthouse CI budgets, GitHub Actions CI
- `src/components/ui/Button.astro` — primary/secondary variants
- `src/components/sections/Hero.astro` — example section with a named slot
- `src/styles/tokens.css` — design tokens (replace from Paper)
- `src/styles/global.css` — reset + Client-First style globals (`padding-global`, `container-*`, `padding-section-*`)
- `src/lib/site.ts` — site name, contact, nav (single source of truth)
- `src/content.config.ts` + `src/pages/blog/` — blog collection example with BlogPosting schema
- `@astrojs/sitemap`, Fonts API (Inter placeholder), responsive images, `@/` import alias

## Per-project TODOs

Search for `TODO` in `astro.config.mjs`, then fill `src/lib/site.ts` (entity data drives SEO + schema) and `src/styles/tokens.css`. Add `public/og-default.jpg` (1200×630) and `public/logo.png`.

## Optional add-ons

- Tailwind 4: `npx astro add tailwind`
- Framework islands: `npx astro add react` (or vue/svelte/preact/solid)
- Hosting adapter (only for on-demand pages/forms/actions): `npx astro add netlify` | `vercel` | `cloudflare` | `node`
- MDX: `npx astro add mdx`
