/**
 * Per-route search metadata. scripts/finalize-dist.mjs writes a copy of
 * index.html for each route with these tags, so crawlers see the right
 * title, description and canonical URL before any JavaScript runs.
 * The app applies the same values in the browser (applyRouteMeta).
 */
export const SITE_URL = 'https://sohagops.com';

export const ROUTE_META = {
  book: {
    title: 'Book a Call · SohagOps',
    description:
      'Book a free 15-minute discovery call or 30-minute consultation with SohagOps about the workflows your marketing agency already runs. Pick any time in your own time zone.',
  },
  founder: {
    title: 'Sohag Hosen — Founder of SohagOps · Business Systems & Automation Partner',
    description:
      'Sohag Hosen is the founder of SohagOps and a full-stack engineer specializing in integrations, automation and custom business software for growing agencies.',
  },
  support: {
    title: 'Support & Help · SohagOps',
    description: 'Get help from SohagOps: the ways to reach us and what to include when you report an issue with a workflow or automation.',
  },
  terms: {
    title: 'Terms & Conditions · SohagOps',
    description: 'The terms that apply when you use sohagops.com or work with SohagOps on integrations, automation and custom software.',
  },
  privacy: {
    title: 'Privacy Policy · SohagOps',
    description:
      'How SohagOps collects, uses, shares and retains personal information from sohagops.com: the contact form, optional Google Analytics cookies, data security, your privacy rights and how to contact us.',
  },
  'refund-policy': {
    title: 'Refund & Cancellation Policy · SohagOps',
    description: 'How refunds, cancellations and paused projects work at SohagOps.',
  },
};

export const routeUrl = (slug) => (slug ? `${SITE_URL}/${slug}` : `${SITE_URL}/`);

const setAttr = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Keeps canonical, description and Open Graph tags in step with the current route. */
export function applyRouteMeta(slug) {
  const meta = ROUTE_META[slug];
  if (!meta) return;
  const url = routeUrl(slug);
  document.title = meta.title;
  setAttr('link[rel="canonical"]', 'href', url);
  setAttr('meta[name="description"]', 'content', meta.description);
  setAttr('meta[property="og:url"]', 'content', url);
  setAttr('meta[property="og:title"]', 'content', meta.title);
  setAttr('meta[property="og:description"]', 'content', meta.description);
  setAttr('meta[name="twitter:title"]', 'content', meta.title);
  setAttr('meta[name="twitter:description"]', 'content', meta.description);
}
