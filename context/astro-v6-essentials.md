# Astro v6 — What You Need to Know (Webflow → Astro)

> Compiled from docs.astro.build on 2026-12-11. **This template is pinned to Astro v6 (`^6.4.8`)**.
> The latest Astro at that date is 7.5.0 — see §13 for what changes when you upgrade later.
> The live docs site shows v7 now; where v6 and v7 differ, this file says so.

---

## 1. Requirements & versions

| Thing       | Requirement                                                         |
| ----------- | ------------------------------------------------------------------- |
| Node.js     | **≥ 22.12.0** (v6). Node 18/20 dropped. Even-numbered versions only |
| Bundler     | Vite 7 (Astro 6)                                                    |
| Validation  | Zod 4 — import `z` from `astro/zod` (NOT from `astro:content`)      |
| TypeScript  | `@astrojs/check` currently needs TS 5 or 6 (TS 7 fails peer deps)   |
| Config file | `astro.config.mjs` (`.ts`/`.js` ok, `.cjs` removed)                 |

Start a project: `npm create astro@latest` (or copy `astro-starter-template/`).
Scripts: `astro dev` (port 4321), `astro build` → `dist/`, `astro preview`.

---

## 2. Mental model (vs Webflow)

| Webflow                       | Astro                                                             |
| ----------------------------- | ----------------------------------------------------------------- |
| Page                          | File in `src/pages/` (file-based routing)                         |
| Symbol / Component            | `.astro` component in `src/components/`                           |
| Component props               | `Astro.props` + `interface Props`                                 |
| Slot / nested content         | `<slot />`, named `<slot name="x" />`                             |
| CMS Collection                | Content collection (`src/content.config.ts`) or headless CMS      |
| Collection template page      | Dynamic route `src/pages/blog/[...id].astro` + `getStaticPaths()` |
| Global classes (Client-First) | `src/styles/global.css` imported in the layout                    |
| Class on an element           | Scoped `<style>` inside the component (auto-scoped)               |
| Interactions (IX2)            | `<script>` tag / CSS / a JS animation lib (GSAP, Motion)          |
| Custom code embed             | `<script>` (bundled) or `<script is:inline>` (as-is)              |
| Assets panel                  | `src/assets/` (optimised) or `public/` (copied as-is)             |
| 301 redirects panel           | `redirects: {}` in `astro.config.mjs`                             |
| SEO settings                  | `<head>` tags in a layout/SEO component                           |
| Hosting                       | Static `dist/` on Netlify, Vercel, Cloudflare Pages, etc.         |

**Key idea:** Astro ships **zero JavaScript by default**. Everything renders to HTML at build time. You opt in to JS per component.

---

## 3. Project structure

```
public/            → copied as-is (favicon, robots.txt, og images, fonts you don't want processed)
src/
  pages/           → ROUTES (the only reserved folder)
  components/      → reusable .astro / framework components
  layouts/         → page shells (<html>, <head>, header/footer)
  styles/          → global CSS
  assets/          → images Astro should optimise
  content/         → markdown/json for collections
  content.config.ts→ collection definitions
  fetch.ts         → free in v6, but RESERVED in v7 — avoid this filename so upgrading is painless.
astro.config.mjs
tsconfig.json
```

- Prefix a file/folder in `src/pages/` with `_` to exclude it from routing.
- `src/pages/404.astro` → custom 404.

---

## 4. Astro component anatomy

```astro
---
// Component script: runs on the server/build only. Never sent to the browser.
import Button from '@/components/ui/Button.astro';
interface Props {
  title: string;
  subtitle?: string;
}
const { title, subtitle = 'Default' } = Astro.props;
const items = ['A', 'B'];
---

<section>
  <h2>{title}</h2>
  {subtitle && <p>{subtitle}</p>}
  <ul>
    {items.map((i) => (
      <li>{i}</li>
    ))}
  </ul>
  <slot /> <!-- default slot -->
  <slot name="footer">Fallback</slot>
</section>

<style>
  h2 {
    color: var(--color-brand);
  } /* scoped to this component only */
</style>
```

Template rules (differs from JSX):

- Use `class`, not `className`. Attributes are kebab-case (`data-id`).
- Multiple root elements are fine.
- `<!-- html comments -->` ship to the browser; `{/* js comments */}` don't.
- No `onClick={...}` — attach events in a `<script>`.
- Raw HTML: `<Fragment set:html={html} />`.
- Conditional classes: `class:list={['card', { 'is-active': active }]}`.
- Pass multiple elements to a named slot: `<Fragment slot="actions">…</Fragment>`.
- `Astro.slots.has('name')` to check if a slot was filled.
- Named slots must be **direct children** of the component.

---

## 5. Styling

- `<style>` in a component = **scoped** (Astro adds `data-astro-cid-*`).
- Parent scoped styles don't reach child components → style a wrapper, or use `:global()`:
  `article :global(h2) { … }` (useful for rich text / Markdown output).
- `<style is:global>` = whole block global.
- `<style define:vars={{ brand }}>` → `var(--brand)`.
- Global CSS: `import '@/styles/global.css'` in the layout frontmatter. Import it **first** so component styles override it.
- Precedence: `<link>` < imported CSS < scoped styles (same specificity → later wins).
- Sass: `npm i sass` → `<style lang="scss">`.
- Tailwind 4: `npx astro add tailwind` → `@import "tailwindcss";` in a CSS file. (The old `@astrojs/tailwind` integration is Tailwind 3 only.)
- CSS in `public/` must be linked with an absolute path (`/styles/x.css`) and isn't processed.

---

## 6. Scripts / interactivity

```astro
<button data-toggle>Menu</button>
<script>
  // Processed: TypeScript, bundled, npm imports OK, type="module", deduped per page
  document
    .querySelectorAll('[data-toggle]')
    .forEach((el) => el.addEventListener('click', () => el.classList.toggle('is-open')));
</script>
```

- Server → browser data: put it in `data-*` attributes, read via `dataset`.
- Per-instance logic: use a **custom element** (`class X extends HTMLElement { connectedCallback(){} }`).
- `<script is:inline>` = untouched, not bundled, duplicated per component instance. Use for third-party snippets (GTM, analytics, chat widgets).
- Scripts and styles render **in the order defined** (since v6).
- If you use `<ClientRouter />` (view transitions), init code must re-run on `astro:page-load`.

### Framework islands (React/Vue/Svelte/etc.)

`npx astro add react` then:

| Directive                           | Hydrates                 |
| ----------------------------------- | ------------------------ |
| none                                | never (static HTML)      |
| `client:load`                       | immediately              |
| `client:idle`                       | when browser is idle     |
| `client:visible`                    | when scrolled into view  |
| `client:media="(max-width: 768px)"` | when media query matches |
| `client:only="react"`               | browser only, no SSR     |

Props to hydrated components must be serialisable (no functions). Framework components can't import `.astro` files. `.astro` components can't take `client:*`.

---

## 7. Images

```astro
---
import { Image, Picture } from 'astro:assets';
import hero from '@/assets/images/hero.jpg';
import Logo from '@/assets/logo.svg'; // SVG → inline component
---

<Image src={hero} alt="Dentist with patient" />
<Picture src={hero} formats={['avif', 'webp']} alt="…" />
<Image src="https://cdn.example.com/a.jpg" alt="…" width={800} height={600} />
<Logo width={120} height={40} fill="currentColor" />
```

- `alt` is **required** (`alt=""` for decorative).
- `src/` images = optimised + width/height auto-set (no CLS). `public/` images = untouched, no responsive support.
- Remote images only optimised if host is in `image.domains` / `image.remotePatterns`.
- Responsive: `image.layout: 'constrained'` + `image.responsiveStyles: true` in config (or `layout` prop) → auto `srcset`/`sizes`.
- Above-the-fold hero: add `loading="eager"` / `fetchpriority="high"`.
- Collections: `schema: ({ image }) => z.object({ cover: image() })`.

---

## 8. Fonts (built-in Fonts API — stable)

```js
// astro.config.mjs
import { defineConfig, fontProviders } from 'astro/config';
export default defineConfig({
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-body',
      provider: fontProviders.google(),
      weights: ['300 700'],
    },
  ],
});
```

```astro
---
import { Font } from 'astro:assets';
---

<head>
  <Font cssVariable="--font-body" preload />
</head>
```

Providers: google, bunny, fontsource, fontshare, adobe, npm, `local()` (files in `src/assets/fonts/`). Fonts are downloaded at build and self-hosted. Preload only above-the-fold fonts.

---

## 9. Routing

- `src/pages/about.astro` → `/about`; `src/pages/services/index.astro` → `/services`.
- Dynamic: `[slug].astro`; rest: `[...path].astro`.
- Static builds need `getStaticPaths()` returning `{ params, props }`.
- Redirects: `redirects: { '/old': '/new', '/x': { status: 302, destination: '/y' } }` (default 301).
- Route priority: static beats dynamic, more segments win, named params beat rest params.
- `trailingSlash: 'never' | 'always' | 'ignore'` — pick one and match the old Webflow URLs.

---

## 10. Content collections

```ts
// src/content.config.ts
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      pubDate: z.coerce.date(),
      cover: image().optional(),
      author: reference('team'),
    }),
});
const team = defineCollection({
  loader: file('src/data/team.json'),
  schema: z.object({ name: z.string() }),
});
export const collections = { blog, team };
```

```astro
---
import { getCollection, getEntry, render } from 'astro:content';
const posts = (await getCollection('blog')).sort(
  (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
);
const { Content } = await render(post); // NOT post.render()
---
```

- Use `entry.id` (no more `slug`), `getEntry()` (no `getEntryBySlug`).
- `getCollection()` order isn't guaranteed — always sort.
- Remote/CMS data: custom loader or community loader (e.g. a Webflow CMS API loader).
- **Live collections** (`src/live.config.ts`, `getLiveCollection`) fetch at request time — needs an adapter; no MDX/image optimisation.
- Markdown (v6): remark/rehype-based — add plugins via `markdown.remarkPlugins` / `markdown.rehypePlugins`. (v7 switches the default processor to Sätteri.)

---

## 11. Static vs on-demand rendering

- Default: everything prerendered to static HTML. **Most marketing/dental sites should stay static.**
- Single dynamic page: `export const prerender = false;` + an adapter (`npx astro add netlify|vercel|cloudflare|node`).
- `output: 'server'` flips the default; opt pages back with `prerender = true`.
- On-demand pages get `Astro.request`, `Astro.cookies`, `Astro.redirect()`, `Astro.response.status`.
- Server islands: `<Comp server:defer />` (needs adapter).
- Actions (`astro:actions`) — type-safe form/backend functions. Needs an adapter.
- Route caching (`cache` + `routeRules`) is **v7 only** — not available in v6.

---

## 12. Environment variables

- `.env` in root. `import.meta.env.X` on the server; only `PUBLIC_*` reaches the browser.
- Values are inlined as strings — compare `=== "true"`, never truthy-check booleans.
- Type-safe: `env.schema` with `envField.string({ context: 'server', access: 'secret' })`, import from `astro:env/server` / `astro:env/client`.
- `.env` is NOT loaded inside `astro.config.mjs` (use `process.env` / Vite `loadEnv`).

---

## 13. What's different in v6 vs v7 (read before upgrading)

This template runs v6. These are the v7 changes — **not active now**, but avoid patterns that break under them:

- **Rust compiler only**: unclosed tags = build error; invalid nesting (`<div>` in `<p>`) is no longer auto-fixed. Paste-in HTML from Webflow exports must be valid.
- **`compressHTML` defaults to `'jsx'`** in v7: whitespace between inline elements can vanish. The template sets `compressHTML: true` explicitly so behaviour won't change on upgrade.
- **Sätteri** is the default Markdown processor (remark plugins need `@astrojs/markdown-remark`).
- **`src/fetch.ts`** is reserved (advanced routing on by default). Use `fetchFile` config to rename/disable.
- **`@astrojs/db` removed** → use `node:sqlite`, Drizzle, etc.
- `astro:transitions` `TRANSITION_*` constants removed → use string event names like `'astro:after-swap'`.
- Remove `experimental.{logger,queuedRendering,rustCompiler,advancedRouting,cache}` flags.

Already removed in v6 (old v4/v5 tutorials still show these — don't use):

- `Astro.glob()` → `import.meta.glob('./x/*.md', { eager: true })`
- `<ViewTransitions />` → `<ClientRouter />` from `astro:transitions`
- `entry.render()` → `render(entry)`; `slug` → `id`
- `z` from `astro:content` → `z` from `astro/zod`; `z.string().email()` → `z.email()`
- `Astro.site` inside `getStaticPaths` → `import.meta.env.SITE`
- `i18n.routing.redirectToDefaultLocale` now defaults to `false`

---

## 14. Webflow → Astro migration gotchas

- There is **no official Webflow migration guide** — plan it yourself (see the build checklist).
- **HTML validity**: v6 still auto-corrects some bad nesting, but write valid HTML anyway — v7's compiler won't.
- **URLs**: export the Webflow sitemap first; keep identical slugs or add 301s in `redirects`.
- **CMS**: export collections as CSV → convert to Markdown/JSON for collections, or pull via the Webflow CMS API with a loader. Keep rich text HTML valid.
- **Webflow.js / IX2** don't come with you. Rebuild tabs, sliders, dropdowns, nav menus, and animations with `<script>`/CSS or a lib.
- **Forms**: Webflow form handling is gone. Use Netlify Forms, Formspree, Basin, an Astro Action, or a serverless function. Add spam protection (e.g. Turnstile).
- **Assets**: Webflow CDN URLs will eventually break — download images into `src/assets/` so Astro optimises them.
- **Custom code**: site-wide head/body embeds go into the layout (`is:inline` for third-party snippets).
- **SEO parity**: titles, meta descriptions, OG images, canonicals, schema markup, alt text, robots, sitemap.
- **DNS cutover**: lower TTL beforehand, then move DNS from Webflow to the new host and verify SSL.

Sources: docs.astro.build (getting started, install, project structure, components, template syntax, styling, scripts, framework components, images, fonts, routing, content collections, on-demand rendering, env variables, migrate-to-astro, upgrade guides v6 & v7).
