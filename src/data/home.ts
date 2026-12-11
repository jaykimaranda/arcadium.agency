// Home page content, taken from the Paper design "Arcadium Agency · Home · Desktop 1440".
// Items marked `placeholder: true` still have placeholder copy/metrics in the design —
// replace them with real, client-confirmed facts before launch.
import type { ImageMetadata } from 'astro';
import workBullseyes from '@/assets/images/work-bullseyes.jpg';
import workWisk from '@/assets/images/work-wisk.jpg';
import workSolar from '@/assets/images/work-solarscada.jpg';
import workAth3na from '@/assets/images/work-ath3na.jpg';
import workWebflow3 from '@/assets/images/work-webflow-3.jpg';
import workAstro1 from '@/assets/images/work-astro-1.jpg';
import workAstro2 from '@/assets/images/work-astro-2.jpg';
import workAstro3 from '@/assets/images/work-astro-3.jpg';
import workSeo1 from '@/assets/images/work-seo-1.jpg';
import workSeo2 from '@/assets/images/work-seo-2.jpg';
import serviceBrand from '@/assets/images/service-brand.jpg';
import serviceWebDesign from '@/assets/images/service-web-design.jpg';
import serviceWebflow from '@/assets/images/service-webflow.jpg';
import serviceAstro from '@/assets/images/service-astro.jpg';
import serviceSeo from '@/assets/images/service-seo.jpg';
import whyPlan from '@/assets/images/why-plan.jpg';
import whyBuild from '@/assets/images/why-build.jpg';
import whyConnect from '@/assets/images/why-connect.jpg';
import clients1 from '@/assets/images/clients-1.jpg';
import clients2 from '@/assets/images/clients-2.jpg';
import clients3 from '@/assets/images/clients-3.jpg';

// `count` + `suffix` animate as a count-up; `value` is shown as-is.
export const stats: {
  value: string;
  count?: number;
  suffix?: string;
  label: string;
  accent?: boolean;
}[] = [
  { value: '6 +', count: 6, suffix: ' +', label: 'Years building in Webflow' },
  { value: '40+', count: 40, suffix: '+', label: 'Sites launched' }, // TODO: confirm count
  { value: '1–2 wks', label: 'From kickoff to live' },
  { value: '100%', count: 100, suffix: '%', label: 'Client-owned builds', accent: true },
];

export const trustedBy = [
  { name: 'Bullseyes AI', style: 'sans-600' },
  { name: 'WISK', style: 'mono-500' },
  { name: 'SolarSCADA', style: 'sans-500' },
  { name: 'Ath3na', style: 'sans-italic' },
  { name: 'CRYPTOWREX', style: 'mono-600' },
  { name: 'Northfold', style: 'sans-500' }, // TODO: confirm this is a real client
];

export interface Case {
  client: string;
  meta: string; // e.g. "AI SAAS · 2025"
  platform: 'Webflow' | 'Astro';
  summary: string;
  metric: { value: string; accent?: string; label: string };
  image: ImageMetadata;
  href?: string;
  placeholder?: boolean;
}

const bullseyes: Case = {
  client: 'Bullseyes AI',
  meta: 'AI SaaS · 2025',
  platform: 'Webflow',
  summary: 'A product site that explains a complex AI tool in one scroll.',
  metric: { value: '<2 wks', label: 'Kickoff to live' },
  image: workBullseyes,
};
const wisk: Case = {
  client: 'Wisk',
  meta: 'Hospitality SaaS · 2025',
  platform: 'Webflow',
  summary: 'A Webflow rebuild the marketing team now ships without developers.',
  metric: { value: '120+', label: 'CMS pages migrated' }, // TODO: confirm
  image: workWisk,
  href: 'https://www.wisk.ai/',
};
const solarscada: Case = {
  client: 'SolarSCADA',
  meta: 'Energy · 2025',
  platform: 'Webflow',
  summary: 'Turned an engineering-heavy offer into a site buyers understand.',
  metric: { value: '2', accent: '×', label: 'Demo requests' }, // TODO: confirm
  image: workSolar,
  href: 'https://www.solarscada.com/',
};

export const workFilters: {
  id: string;
  label: string;
  total: number;
  cases: Case[];
}[] = [
  { id: 'all', label: 'All', total: 12, cases: [bullseyes, wisk, solarscada] },
  {
    id: 'webflow',
    label: 'Webflow',
    total: 7,
    cases: [
      {
        client: 'Ath3na AI',
        meta: 'AI Education · 2025',
        platform: 'Webflow',
        summary: 'Placeholder: one line on what the new Webflow site changed.',
        metric: { value: '00%', label: 'Result metric (placeholder)' },
        image: workAth3na,
        href: 'https://www.ath3na.ai/',
        placeholder: true,
      },
      wisk,
      {
        client: 'Client name',
        meta: 'Placeholder project',
        platform: 'Webflow',
        summary: 'Placeholder: one line on the project and its result.',
        metric: { value: '00', accent: '×', label: 'Result metric (placeholder)' },
        image: workWebflow3,
        placeholder: true,
      },
    ],
  },
  {
    id: 'astro',
    label: 'Astro',
    total: 3,
    cases: [
      {
        client: 'Client name',
        meta: 'Placeholder project · Astro',
        platform: 'Astro',
        summary: 'Placeholder: a Webflow site rebuilt on Astro that now loads almost instantly.',
        metric: { value: '0.0s', label: 'Page load (placeholder)' },
        image: workAstro1,
        placeholder: true,
      },
      {
        client: 'Client name',
        meta: 'Placeholder project · Astro',
        platform: 'Astro',
        summary: 'Placeholder: one line on the speed rebuild and what it changed.',
        metric: { value: '100', label: 'Lighthouse score (placeholder)' },
        image: workAstro2,
        placeholder: true,
      },
      {
        client: 'Client name',
        meta: 'Placeholder project · Astro',
        platform: 'Astro',
        summary: 'Placeholder: one line on the project and its result.',
        metric: { value: '00%', label: 'Result metric (placeholder)' },
        image: workAstro3,
        placeholder: true,
      },
    ],
  },
  {
    id: 'seo',
    label: 'SEO and growth',
    total: 4,
    cases: [
      {
        client: 'Client name',
        meta: 'Placeholder project · SEO',
        platform: 'Webflow',
        summary: 'Placeholder: one line on how search traffic grew after launch.',
        metric: { value: '+00%', label: 'Organic traffic (placeholder)' },
        image: workSeo1,
        placeholder: true,
      },
      {
        client: 'Client name',
        meta: 'Placeholder project · SEO',
        platform: 'Webflow',
        summary: 'Placeholder: one line on showing up in Google and AI search.',
        metric: { value: 'Top 3', label: 'Key rankings (placeholder)' },
        image: workSeo2,
        placeholder: true,
      },
      solarscada,
    ],
  },
];

export const whyCards = [
  {
    title: 'Conversion-first',
    text: "Every page is laid out around one action. We map the buyer's questions before we design a single screen.",
    link: 'How we plan',
    href: '/#process',
    image: whyPlan,
  },
  {
    title: 'Fast and findable',
    text: 'Clean structure, 90+ Lighthouse scores and technical SEO set up before launch, not after.',
    link: 'How we build',
    href: '/#process',
    image: whyBuild,
  },
  {
    title: 'Connected to your stack',
    text: 'Forms that go straight into your CRM, email flows and chat, so no lead waits.',
    link: 'How we connect',
    href: '/#process',
    image: whyConnect,
  },
];

export const services = [
  {
    id: 'brand',
    name: 'Brand identity',
    text: 'A look that makes a seed-stage company read like a category leader.',
    tags: ['Logo', 'Type', 'Color', 'Guidelines'],
    cta: 'See a brand project',
    image: serviceBrand,
  },
  {
    id: 'web-design',
    name: 'Web design',
    text: 'Pages designed around how your buyers decide, not around a template.',
    tags: ['UX map', 'Wireframes', 'Design system', 'Prototype'],
    cta: 'See a web design project',
    image: serviceWebDesign,
  },
  {
    id: 'webflow',
    name: 'Webflow development',
    text: 'Pixel-accurate, Client-First builds your team can edit without breaking.',
    tags: ['CMS', 'Interactions', 'Client-First', 'Hosting'],
    cta: 'See a Webflow build',
    image: serviceWebflow,
  },
  {
    id: 'astro',
    name: 'Astro development',
    isNew: true,
    text: 'Need a faster website? Astro pages load almost instantly, and Google notices.',
    tags: ['Astro', 'Headless CMS', 'Core Web Vitals', 'Edge hosting'],
    cta: 'See a speed rebuild',
    image: serviceAstro,
  },
  {
    id: 'seo',
    name: 'SEO and growth',
    text: 'Found on Google and in AI search, with the tracking to prove it.',
    tags: ['Technical SEO', 'Schema', 'AI search', 'Analytics'],
    cta: 'See an SEO project',
    image: serviceSeo,
  },
];

export const processSteps = [
  { label: 'Days 1–2', name: 'Discover', text: 'You get goals, a buyer map and the sitemap.' },
  { label: 'Days 3–5', name: 'Design', text: 'You get designed pages and a design system.' },
  {
    label: 'Days 6–9',
    name: 'Build',
    text: 'You get a Client-First Webflow build, CMS and interactions.',
  },
  {
    label: 'Days 10–12',
    name: 'Launch',
    text: 'You get SEO, analytics, redirects and QA on every device.',
  },
  { label: 'Ongoing', name: 'Grow', text: 'Optional monthly support and improvements.' },
];

export const clientLedger = [
  { client: 'Bullseyes AI', clientStyle: 'sans-600', value: '<2 wks', label: 'Kickoff to live' },
  { client: 'WISK', clientStyle: 'mono-500', value: '120+', label: 'CMS pages migrated' },
  {
    client: 'SolarSCADA',
    clientStyle: 'sans-500',
    value: '2',
    accent: '×',
    label: 'Demo requests',
  },
];

export const clientSlides = [
  {
    dim: 'Founders come back.',
    bright: 'Three projects and counting.',
    // Real testimonial (verbatim) from Nick Venturino.
    quote:
      'Jay is an exceptional developer to work with. So far I’ve done 3 different Webflow projects with him and counting.',
    name: 'Nick Venturino',
    role: 'Founder, Ath3na AI',
    image: clients1,
  },
  {
    dim: 'Wisk ships its own pages now.',
    bright: 'No developer in the loop.',
    quote:
      'Client quote goes here. What changed for the Wisk team after launch, ideally with a number.',
    name: 'Client name',
    role: 'Head of Marketing, Wisk',
    image: clients2,
    placeholder: true,
  },
  {
    dim: 'Twice the demo requests.',
    bright: 'Same team, faster site.',
    quote:
      'Client quote goes here. What changed for SolarSCADA after launch, ideally with a number.',
    name: 'Client name',
    role: 'Founder, SolarSCADA',
    image: clients3,
    placeholder: true,
  },
];

export const faqs = [
  {
    question: 'How much does a website cost?',
    // TODO: replace $X–$Y with your real range before launch.
    answer:
      'Most projects range from $X to $Y depending on page count and whether you need design, build or both. You get a fixed quote after the first call.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'Most sites go live in one to two weeks from kickoff. Larger builds with a lot of CMS content take longer, and you get a dated plan with your quote.',
  },
  {
    question: 'Can you build my existing Figma design in Webflow?',
    answer:
      'Yes. We build Figma designs in Webflow to match the design exactly, fully responsive, using Client-First so the site stays easy to maintain.',
  },
  {
    question: 'Do you handle both design and build?',
    answer:
      'Yes. We can design and build your site from scratch, or build from a design your team already has.',
  },
  {
    question: 'Can my team update the site after launch?',
    answer:
      'Yes. Content lives in the Webflow CMS and Editor, so your team can change text, images and blog posts without touching code. You get a walkthrough at handoff.',
  },
  {
    question: 'Do you offer ongoing support?',
    answer:
      'Yes. Optional monthly support covers edits, new pages, CMS updates, performance checks and continuous improvements.',
  },
];
