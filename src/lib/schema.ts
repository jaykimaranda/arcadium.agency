// Typed JSON-LD builders. Only mark up what is visible on the page.
import type {
  BlogPosting,
  BreadcrumbList,
  FAQPage,
  Organization,
  Person,
  Service,
  WebSite,
  WithContext,
} from 'schema-dts';
import { site } from './site';

const abs = (path: string, base: URL | undefined) => (base ? new URL(path, base).href : path);

export function organizationSchema(base?: URL): WithContext<Organization> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': abs('/#organization', base),
    name: site.name,
    ...(site.legalName && { legalName: site.legalName }),
    url: abs('/', base),
    logo: abs(site.logo, base),
    description: site.defaultDescription,
    ...(site.email && { email: site.email }),
    ...(site.phone && { telephone: site.phone }),
    ...(site.foundingDate && { foundingDate: site.foundingDate }),
    ...(site.areaServed.length && { areaServed: site.areaServed }),
    ...(site.sameAs.length && { sameAs: site.sameAs }),
    ...(site.person.name && { founder: { '@id': abs('/#person', base) } }),
  };
}

export function websiteSchema(base?: URL): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('/#website', base),
    url: abs('/', base),
    name: site.name,
    inLanguage: site.lang,
    publisher: { '@id': abs('/#organization', base) },
  };
}

export function personSchema(base?: URL): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': abs('/#person', base),
    name: site.person.name,
    ...(site.person.jobTitle && { jobTitle: site.person.jobTitle }),
    url: abs(site.person.url, base),
    ...(site.person.image && { image: abs(site.person.image, base) }),
    ...(site.person.sameAs.length && { sameAs: site.person.sameAs }),
    worksFor: { '@id': abs('/#organization', base) },
  };
}

export function serviceSchema(
  input: { name: string; description: string; path: string },
  base?: URL,
): WithContext<Service> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: abs(input.path, base),
    provider: { '@id': abs('/#organization', base) },
    ...(site.areaServed.length && { areaServed: site.areaServed }),
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
  base?: URL,
): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path, base),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): WithContext<FAQPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function blogPostingSchema(
  input: {
    title: string;
    description: string;
    path: string;
    published: Date;
    updated?: Date;
    image?: string;
  },
  base?: URL,
): WithContext<BlogPosting> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    url: abs(input.path, base),
    mainEntityOfPage: abs(input.path, base),
    datePublished: input.published.toISOString(),
    dateModified: (input.updated ?? input.published).toISOString(),
    ...(input.image && { image: abs(input.image, base) }),
    ...(site.person.name && { author: { '@id': abs('/#person', base) } }),
    publisher: { '@id': abs('/#organization', base) },
  };
}
