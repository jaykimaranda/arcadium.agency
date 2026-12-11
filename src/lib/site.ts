// Site-wide data + entity info (drives SEO and schema). Keep identical everywhere.
export const site = {
  name: 'Arcadium',
  legalName: 'Arcadium Agency',
  tagline: 'Fast, premium websites on Webflow and Astro.',
  defaultDescription:
    'Arcadium designs and builds fast, SEO-ready websites on Webflow and Astro for SaaS, AI and service brands. Most sites go live in under two weeks.',
  defaultOgImage: '/og-default.jpg', // TODO: add 1200x630 image to public/
  logo: '/logo.png', // TODO: add square logo PNG to public/
  locale: 'en_US',
  lang: 'en',
  phone: '',
  email: 'hello@arcadium.agency', // TODO: confirm
  bookingUrl: 'https://calendly.com/aranda-media/free-1-1-exclusive-call', // TODO: confirm booking link
  videoUrl: 'https://www.youtube.com/playlist?list=PLM824-bbU94XsBG92Z8tNsJxcCSZVZ2nw', // TODO: confirm
  newsletterAction: '', // TODO: form endpoint (e.g. ConvertKit / Beehiiv / Formspree)
  foundingDate: '',
  areaServed: [] as string[],
  address: {
    street: '',
    city: '',
    region: '',
    postalCode: '',
    country: '',
  },
  sameAs: ['https://www.linkedin.com/in/jayaranda/'] as string[], // TODO: company profiles
  social: {
    linkedin: 'https://www.linkedin.com/in/jayaranda/',
    x: '', // TODO
    dribbble: '', // TODO
  },
  person: {
    name: '',
    jobTitle: '',
    url: '/',
    image: '',
    sameAs: [] as string[],
  },
  nav: [
    { label: 'Work', href: '/#work' },
    { label: 'Services', href: '/#services' },
    { label: 'Process', href: '/#process' },
    { label: 'About', href: '/#about' },
    { label: 'FAQ', href: '/#faq' },
  ],
};
