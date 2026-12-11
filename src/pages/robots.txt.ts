import type { APIRoute } from 'astro';

// All crawlers — including AI search crawlers — are allowed by default.
// That's deliberate: being crawlable is the prerequisite for appearing in
// Google AI Overviews, ChatGPT search, Perplexity, Claude, etc.
//
// To opt out of AI *training* while staying in AI *search*, uncomment the
// training-only agents below (decide per client — this is a business call).
const aiTrainingOptOut = `
# User-agent: GPTBot
# Disallow: /
# User-agent: Google-Extended
# Disallow: /
# User-agent: Applebot-Extended
# Disallow: /
# User-agent: ClaudeBot
# Disallow: /
# User-agent: CCBot
# Disallow: /
`;

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site).href;
  const body = `User-agent: *
Allow: /
${aiTrainingOptOut}
Sitemap: ${sitemap}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
