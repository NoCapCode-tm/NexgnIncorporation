const SITE = 'https://nexgn.cloud';
const LANG_PREFIX = /^\/(en|es|hi)(?=\/|$)/;

export const ORGANIZATION_ID = `${SITE}/#organization`;
export const SOFTWARE_APP_ID = `${SITE}/#software`;
export const BRAND_ID = `${SITE}/#brand`;
export const SUPPORTED_COUNTRIES = ['IN', 'US', 'GB', 'DE', 'KR', 'BR', 'IL'];

/* Reusable UnitPriceSpecification helper (Schema.org v30.1). */
export const buildPricingUnitSpec = ({
  price,
  currency = 'USD',
  billing = 'monthly',
}) => ({
  '@type': 'UnitPriceSpecification',
  price: String(price),
  priceCurrency: currency,
  billingDuration: 1,
  unitCode: billing === 'yearly' ? 'ANN' : 'MON',
  unitText: billing === 'yearly' ? 'year' : 'month',
});

/* Honest non-return policy for cloud SaaS subscriptions (cancel anytime, zero prorated refunds; billing errors corrected within 14 days). */
export const buildMerchantReturnPolicy = (lng = 'en') => ({
  '@type': 'MerchantReturnPolicy',
  applicableCountry: SUPPORTED_COUNTRIES,
  returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
  merchantReturnLink: `${SITE}/${lng}/legal/refunds`,
});

/* Shared SaaS Offer builder used across Product schema and Pricing.jsx. */
export const buildSaaSOffer = ({
  name,
  description,
  sku,
  price,
  currency = 'USD',
  billing = 'monthly',
  url,
  lng = 'en',
}) => ({
  '@type': 'Offer',
  name,
  description,
  ...(sku ? { sku } : {}),
  price: String(price),
  priceCurrency: currency,
  availability: 'https://schema.org/OnlineOnly',
  priceSpecification: buildPricingUnitSpec({ price, currency, billing }),
  hasMerchantReturnPolicy: buildMerchantReturnPolicy(lng),
  url,
});

/* Converts UI spec pairs ({ label, value } or { name, value }) into PropertyValue triples. */
export const buildPropertyValueList = (specs = []) =>
  (Array.isArray(specs) ? specs : [])
    .map((item) => {
      const name = String(item?.name ?? item?.label ?? '').trim();
      const value = String(item?.value ?? '').trim();
      if (!name || !value) return null;
      return {
        '@type': 'PropertyValue',
        name,
        value,
      };
    })
    .filter(Boolean);

/* Plan offers shown on /pricing (Free, Starter, Business). Keep in sync with Pricing.jsx. */
export const buildProductOffers = (pricingUrl = `${SITE}/en/pricing`, currency = 'USD', lng = 'en') => {
  const pricing = {
    free: '0',
    starter: currency === 'INR' ? '900' : '9',
    business: currency === 'INR' ? '1900' : '19',
  };
  return [
    buildSaaSOffer({
      name: 'Nexgn Free',
      description: '19 monthly envelopes, 1 seat, AES-256-GCM encryption, external SHA-256 hash verification, and Google Drive BYOS.',
      sku: `nexgn-free-${currency.toLowerCase()}`,
      price: pricing.free,
      currency,
      url: pricingUrl,
      lng,
    }),
    buildSaaSOffer({
      name: 'Nexgn Starter',
      description: '49 monthly envelopes, 5 team seats, 10GB Dedicated Vault (Beta) or Google Drive BYOS, templates, and auto-reminders.',
      sku: `nexgn-starter-${currency.toLowerCase()}`,
      price: pricing.starter,
      currency,
      url: pricingUrl,
      lng,
    }),
    buildSaaSOffer({
      name: 'Nexgn Business',
      description: 'Unlimited monthly envelopes, 15 team seats, 50GB Dedicated Vault (Beta) or Google Drive BYOS, Nexgn AI, RBAC, and REST API v2 webhooks.',
      sku: `nexgn-business-${currency.toLowerCase()}`,
      price: pricing.business,
      currency,
      url: pricingUrl,
      lng,
    }),
  ];
};

export const buildOfferCatalogNode = ({
  url = `${SITE}/en/pricing`,
  name = 'Nexgn eSignature Plans',
  offers = null,
  lng = 'en',
}) => ({
  '@type': 'OfferCatalog',
  '@id': `${url}#offercatalog`,
  name,
  itemListElement: offers || buildProductOffers(url, 'USD', lng),
});

/**
 * Shared schema.org Product node builder compliant with Google Product Rich Results
 * (uses valid Offer objects with price, priceCurrency, availability, UnitPriceSpecification, and url).
 */
export const buildProductNode = ({
  url,
  name = 'Nexgn',
  description = '',
  offers = null,
  pricingUrl = `${SITE}/en/pricing`,
  specs = null,
  category = 'Business software > Electronic signature',
  lng = 'en',
}) => {
  const properties = buildPropertyValueList(specs);
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: /^nexgn\b/i.test(name) ? name : `Nexgn ${name}`,
    description,
    url,
    image: `${SITE}/android-chrome-512x512.png`,
    brand: { '@type': 'Brand', '@id': BRAND_ID, name: 'Nexgn' },
    manufacturer: { '@id': ORGANIZATION_ID },
    category,
    offers: offers || buildProductOffers(pricingUrl, 'USD', lng),
    ...(properties.length ? { additionalProperty: properties } : {}),
  };
};

export const buildWebApiNode = ({
  url,
  name = 'Nexgn REST API v2',
  description = 'OpenAPI 3.1 REST API for programmatic eSignatures, embedded signing sessions, VaultLink BYOS storage, and HMAC-SHA256 webhooks.',
  documentation = `${SITE}/en/developers/api-reference`,
  termsOfService = `${SITE}/en/legal/terms`,
  specs = null,
}) => {
  const properties = buildPropertyValueList(specs);
  return {
    '@type': 'WebAPI',
    '@id': `${url}#webapi`,
    name,
    description,
    url,
    documentation,
    termsOfService,
    provider: { '@id': ORGANIZATION_ID },
    sameAs: `${SITE}/openapi.json`,
    ...(properties.length ? { additionalProperty: properties } : {}),
  };
};

export const buildDefinedTermSetNode = ({
  url,
  name,
  description = '',
  terms = [],
}) => ({
  '@type': 'DefinedTermSet',
  '@id': `${url}#termset`,
  name,
  ...(description ? { description } : {}),
  hasDefinedTerm: terms
    .filter((t) => t?.name && t?.description)
    .map((t) => ({
      '@type': 'DefinedTerm',
      name: t.name,
      description: t.description,
      inDefinedTermSet: `${url}#termset`,
    })),
});

/**
 * schema.org Product for a single /products/<slug> URL (clears Ahrefs "Product page missing Product schema").
 * Returns null for anything that is not a product detail URL (/products itself, /solutions/..., etc.).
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
      specs: section?.briefing?.specs || null,
      lng,
    }),
  };
};
