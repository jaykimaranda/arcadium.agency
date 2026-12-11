// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO per project: set the real production domain (needed for sitemap + canonical URLs)
const SITE_URL = 'https://arcadium.agency'; // TODO: confirm production domain

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',

  // Static by default. Add an adapter (npx astro add netlify|vercel|cloudflare|node)
  // only when a page needs on-demand rendering or server islands.
  // output: 'static',

  integrations: [
    sitemap({
      // keep utility pages out of the sitemap
      filter: (page) => !page.includes('/404'),
    }),
  ],

  // Prefetch internal links on hover for near-instant navigation
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  // Astro v6 default. (v7 changes this default to 'jsx', which can collapse
  // whitespace between inline elements — keep it explicit for a smooth upgrade.)
  compressHTML: true,

  build: {
    format: 'directory',
  },

  image: {
    // Optimised responsive images for everything in src/
    layout: 'constrained',
    responsiveStyles: true,
    // Add CDN / CMS hosts here so remote images get optimised
    domains: [],
  },

  // Fonts from the Paper design (Arcadium Agency): Schibsted Grotesk + Geist Mono
  fonts: [
    {
      name: 'Schibsted Grotesk',
      cssVariable: '--font-sans',
      provider: fontProviders.google(),
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      provider: fontProviders.google(),
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],

  // 301 redirects from the old (e.g. Webflow) URLs
  redirects: {
    // '/old-page': '/new-page',
  },
});
