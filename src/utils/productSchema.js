const SITE = 'https://nexgn.cloud';
const LANG_PREFIX = /^\/(en|es|hi)(?=\/|$)/;

/* Plan offers shown on /pricing (Free, Starter, Business). Keep in sync with Pricing.jsx. */
export const buildProductOffers = (pricingUrl) => [
  {
    '@type': 'Offer',
    name: 'Nexgn Free',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/OnlineOnly',
    url: `${pricingUrl}`,
  },
  {
    '@type': 'Offer',
    name: 'Nexgn Starter',
    price: '9',
    priceCurrency: 'USD',
    availability: 'https://schema.org/OnlineOnly',
    url: `${pricingUrl}`,
  },
  {
    '@type': 'Offer',
    name: 'Nexgn Business',
    price: '19',
    priceCurrency: 'USD',
    availability: 'https://schema.org/OnlineOnly',
    url: `${pricingUrl}`,
  },
];

/**
 * Shared schema.org Product node builder compliant with Google Product Rich Results
 * (uses valid Offer objects with price, priceCurrency, availability, and url rather than
 * SoftwareApplication, which requires user-submitted aggregateRating or review in Google).
 */
export const buildProductNode = ({
  url,
  name = 'Nexgn',
  description = '',
  offers = null,
  pricingUrl = `${SITE}/en/pricing`,
}) => ({
  '@type': 'Product',
  '@id': `${url}#product`,
  name: /^nexgn\b/i.test(name) ? name : `Nexgn ${name}`,
  description,
  url,
  image: `${SITE}/android-chrome-512x512.png`,
  brand: { '@type': 'Brand', name: 'Nexgn' },
  category: 'Business software > Electronic signature',
  offers: offers || buildProductOffers(pricingUrl),
});

/**
 * schema.org Product for a single /products/<slug> URL (clears Ahrefs "Product page missing Product schema").
 * Returns null for anything that is not a product detail URL (/products itself, /solutions/..., etc.).
 *
 * `sections` are the hub's sections; the one whose id / routeSlug / alias matches the URL slug supplies the
 * name and description. Retired URLs that no longer have their own section (e.g. /products/ai-clause-assistant)
 * fall back to the hub's own title and lead.
 */
export const buildProductSchema = ({ pathname, lng = 'en', sections = [], hubTitle = '', hubLead = '' }) => {
  const path = (pathname || '').replace(LANG_PREFIX, '').replace(/\/+$/, '');
  const m = path.match(/^\/products\/([^/]+)$/);
  if (!m) return null;
  const slug = m[1].toLowerCase();

  const section = sections.find(
    (s) =>
      s.id?.toLowerCase() === slug ||
      s.routeSlug?.toLowerCase() === slug ||
      (Array.isArray(s.aliases) && s.aliases.some((a) => a.toLowerCase() === slug))
  );

  const str = (v) => (typeof v === 'string' ? v.trim() : '');
  const name = str(section?.title) || str(hubTitle) || 'Nexgn';
  const description =
    str(section?.subtitle) || str(hubLead) || `${name}: part of the Nexgn agreement platform.`;
  const url = `${SITE}/${lng}${path}`;

  return {
    '@context': 'https://schema.org',
    ...buildProductNode({
      url,
      name: `Nexgn ${name}`.replace(/^Nexgn Nexgn/i, 'Nexgn'),
      description,
      pricingUrl: `${SITE}/${lng}/pricing`,
    }),
  };
};