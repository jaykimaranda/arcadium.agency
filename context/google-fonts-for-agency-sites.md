# Google Fonts for Marketing Agency Sites

A shortlist for agency / client marketing builds. All of these are on Google Fonts (open licenses, free for commercial use) and work with the Astro Fonts API (`fontProviders.google()`), which downloads and self-hosts them at build time.

**Rules of thumb**

- Max **2 families** per site (heading + body). One variable family often covers both.
- Prefer **variable** fonts → one file covers every weight (`weights: ['300 700']`).
- Load only the weights you use. Preload only the above-the-fold font.
- Body text: high x-height, open shapes, tested at 16px on mobile.
- If the Paper design already specifies fonts, use those — this list is for when you're choosing.

---

## 1. Workhorse sans-serifs (body + UI, safe for any client)

| Font                  | Variable        | Feel                             | Good for                                           |
| --------------------- | --------------- | -------------------------------- | -------------------------------------------------- |
| **Inter**             | Yes             | Neutral, very legible            | SaaS, dashboards, anything text-heavy              |
| **DM Sans**           | Yes             | Friendly geometric, low contrast | Agencies, startups, healthcare/dental              |
| **Manrope**           | Yes             | Modern, slightly technical       | Tech, fintech, B2B                                 |
| **Plus Jakarta Sans** | Yes             | Clean, warm, contemporary        | Agencies, SaaS landing pages                       |
| **Figtree**           | Yes             | Friendly, rounded geometric      | Healthcare, dental, local services                 |
| **Hanken Grotesk**    | Yes             | Simple grotesk, quiet            | Corporate, consulting                              |
| **Onest**             | Yes             | Crisp, neutral grotesk           | Product/UI-heavy sites                             |
| **Geist**             | Yes             | Swiss-style, developer feel      | Tech, AI, dev-tool sites                           |
| **Lexend**            | Yes             | Built for readability            | Education, accessibility-focused clients           |
| **Montserrat**        | Yes             | Wide geometric, familiar         | General business (overused — use with intent)      |
| **Poppins**           | **No** (static) | Rounded geometric                | General business (overused; load discrete weights) |

## 2. Display sans-serifs (headlines with personality)

| Font                    | Variable             | Feel                           | Pair with (body)                              |
| ----------------------- | -------------------- | ------------------------------ | --------------------------------------------- |
| **Space Grotesk**       | Yes                  | Quirky, techy                  | Inter, DM Sans                                |
| **Sora**                | Yes                  | Geometric, futuristic          | Inter, Manrope                                |
| **Outfit**              | Yes                  | Clean geometric, bold headings | DM Sans, Inter                                |
| **Urbanist**            | Yes                  | Modern geometric, elegant      | Inter, Figtree                                |
| **Syne**                | Yes                  | Artsy, wide at heavy weights   | Inter, Hanken Grotesk                         |
| **Bricolage Grotesque** | Yes                  | Editorial, characterful        | Inter, DM Sans                                |
| **Schibsted Grotesk**   | Yes                  | Editorial/newsroom grotesk     | Itself, or Inter                              |
| **Archivo**             | Yes (width + weight) | Strong, condensed options      | Inter, Hanken Grotesk                         |
| **Unbounded**           | Yes                  | Very wide, loud                | Inter, Manrope (headings only, use sparingly) |

## 3. Serifs (premium, editorial, trust)

| Font                 | Variable              | Feel                          | Pair with (body)             |
| -------------------- | --------------------- | ----------------------------- | ---------------------------- |
| **Fraunces**         | Yes                   | Soft "wonky" serif, warm      | Inter, DM Sans               |
| **Playfair Display** | Yes                   | High-contrast, classic luxury | Inter, Manrope               |
| **DM Serif Display** | **No** (400 only)     | Bold editorial headlines      | DM Sans (same family system) |
| **Instrument Serif** | **No** (400 + italic) | Trendy, elegant, condensed    | Inter, Geist                 |
| **Newsreader**       | Yes                   | Readable editorial serif      | Inter (or as body for blogs) |
| **Lora**             | Yes                   | Calm, readable body serif     | Montserrat, Inter            |

---

## Ready-made pairings by client type

| Client / vibe                               | Heading                      | Body                  |
| ------------------------------------------- | ---------------------------- | --------------------- |
| Dental / healthcare (friendly, trustworthy) | Plus Jakarta Sans            | Figtree or Inter      |
| Dental / aesthetic clinic (premium)         | Fraunces or Playfair Display | DM Sans               |
| Veterinary / family services                | Outfit                       | Figtree               |
| Marketing agency (bold, modern)             | Bricolage Grotesque or Syne  | Inter                 |
| SaaS / tech startup                         | Manrope or Sora              | Inter                 |
| AI / dev tools                              | Geist                        | Geist (single family) |
| Corporate / B2B / industrial                | Archivo                      | Hanken Grotesk        |
| Luxury / editorial                          | Instrument Serif             | Inter or Geist        |
| Content-heavy blog                          | Newsreader                   | Inter                 |

---

## Astro config snippets

**Variable font (covers a weight range):**

```js
// astro.config.mjs
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  fonts: [
    {
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-heading',
      provider: fontProviders.google(),
      weights: ['500 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'Figtree',
      cssVariable: '--font-body',
      provider: fontProviders.google(),
      weights: ['400 600'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
```

**Static font (list exact weights):**

```js
{
  name: 'DM Serif Display',
  cssVariable: '--font-heading',
  provider: fontProviders.google(),
  weights: [400],
  styles: ['normal'],
  fallbacks: ['Georgia', 'serif'],
}
```

**Layout `<head>`** (preload body font only, or whichever renders the hero):

```astro
<Font cssVariable="--font-body" preload />
<Font cssVariable="--font-heading" />
```

**Tokens** (`src/styles/tokens.css`): by default the template sets `--font-heading: var(--font-body);`
so headings use the body font. When you add a separate heading font with `cssVariable: '--font-heading'`,
**delete that line** in tokens.css — otherwise it overrides the font from the config.

> Before launch, double-check the exact family name and available weights on fonts.google.com — the Fonts API warns "No data found for font family" if the name is wrong.
