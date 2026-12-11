# Instructions for Claude (Paper → Astro builds)

Read `context/` first: `build-standards.md` (non-negotiable targets), `project-brief.md`, `paper-to-astro-checklist.md`, `astro-v6-essentials.md`, `google-fonts-for-agency-sites.md`.

## Workflow when a Paper design is handed off

1. Inspect the Paper file (get_basic_info, get_tree_summary, get_screenshot per artboard). List pages, components, and any missing states/breakpoints — ask before guessing.
2. Pull tokens (get_tokens, get_computed_styles, get_font_family_info) into `src/styles/tokens.css` and the `fonts` config.
3. Build shared components, then sections, then pages. Use get_jsx only as a structural reference — rewrite into Astro components with tokens; never paste inline styles.
4. Export assets into `src/assets/` and render with `<Image />` / SVG components.
5. Work through the checklist phases; tick items in `context/paper-to-astro-checklist.md`.
6. `npm run validate` must pass (types, lint incl. a11y, formatting, build) and Lighthouse budgets must pass in CI before handoff. Compare against Paper screenshots at all breakpoints.

## Code rules

- Project is pinned to **Astro v6**. Use v6 APIs (no `Astro.glob`, `<ViewTransitions />`, `entry.render()`, `z` from `astro:content`) and avoid things that break in v7 (essentials §13). Don't upgrade to v7 unless Jay asks.
- Static output by default; add an adapter only when a page truly needs the server.
- Client-First naming (`section_name`, `name_element`, `is-state`); globals in `global.css`, everything else scoped.
- Only design tokens in CSS — no stray hex values or magic px numbers.
- Zero JS by default: CSS first, then `<script>`, then a framework island only if necessary.
- Every image has alt text; every page has a unique title + description; always valid HTML.
- Every page: `BaseLayout` with unique title/description and the right `schema` (see build-standards §4). Mark up only visible content.
- Copy: answer-first under each heading, question-style headings where natural, real FAQs via `Faq.astro` (AEO/GEO, build-standards §5–6).
- Keep entity data (name, description, sameAs) only in `src/lib/site.ts`.
- No llms.txt, no AI-only pages, no hidden text — not part of the standard.
