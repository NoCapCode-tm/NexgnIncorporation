import React, { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildSaaSOffer, SOFTWARE_APP_ID } from '../../utils/productSchema';

const BASE_URL = 'https://nexgn.cloud';
const DEFAULT_IMAGE = `${BASE_URL}/brand/og-image.png`;
const SUPPORTED_LANGS = ['en', 'es', 'hi'];
const OG_LOCALES = {
  en: 'en_US',
  es: 'es_ES',
  hi: 'hi_IN',
};

export const getDynamicOgImageUrl = (pathname = '/') => {
  const clean = String(pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/en') return DEFAULT_IMAGE;
  return `${BASE_URL}/og${clean}.png`;
};

export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export { SOFTWARE_APP_ID };

export const buildSpeakableNode = (cssSelector = ['h1', 'header p']) => ({
  '@type': 'SpeakableSpecification',
  cssSelector,
});

export const buildOrganizationNode = () => ({
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Nexgn',
  alternateName: 'Nexgn Agreement Platform',
  legalName: 'NoCapCode Inc.',
  slogan: 'Create. Sign. Automate. Trust.',
  url: BASE_URL,
  publishingPrinciples: `${BASE_URL}/en/trust`,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/android-chrome-512x512.png`,
    width: 512,
    height: 512,
  },
  image: DEFAULT_IMAGE,
  description:
    'Global electronic signature and Contract Lifecycle Management (CLM) platform engineered with AES-256 encryption, external SHA-256 hash verification, and Bring Your Own Storage (BYOS) for teams in India, the US, UK, EU, South Korea, Brazil, Israel, and worldwide.',
  foundingDate: '2026',
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'AdministrativeArea', name: 'European Union' },
    { '@type': 'Country', name: 'South Korea' },
    { '@type': 'Country', name: 'Brazil' },
    { '@type': 'Country', name: 'Israel' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
  address: [
    {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      postalCode: '302021',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'Santa Fe',
      addressRegion: 'NM',
      postalCode: '87501',
      addressCountry: 'US',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'help@nexgn.cloud',
      availableLanguage: ['English', 'Spanish', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      contactType: 'security',
      email: 'security@nexgn.cloud',
      url: `${BASE_URL}/en/trust/vulnerability-disclosure`,
    },
    {
      '@type': 'ContactPoint',
      contactType: 'privacy',
      email: 'privacy@nexgn.cloud',
      url: `${BASE_URL}/en/trust/privacy`,
    },
  ],
  sameAs: [
    'https://www.linkedin.com/company/nexgncloud',
    'https://x.com/nexgncloud',
    'https://www.instagram.com/nexgn.cloud',
    'https://www.facebook.com/nexgncloud',
    'https://github.com/NoCapCode-tm',
    'https://www.postman.com/nexgn-public',
    'https://www.g2.com/products/nexgn/reviews',
    'https://www.capterra.com/p/10271618/Nexgn/reviews',
    'https://www.saashub.com/nexgn-cloud',
    'https://www.f6s.com/software/nexgn',
    'https://devhunt.org/tool/nexgn',
    'https://fazier.com/launches/nexgn',
    'https://startupfa.me/s/nexgn',
  ],
  knowsAbout: [
    'Electronic Signatures',
    'Contract Lifecycle Management',
    'Information Technology Act 2000',
    'Indian Evidence Act Section 65B',
    'Bharatiya Sakshya Adhiniyam 2023 Section 63',
    'India DPDP Act 2023',
    'US ESIGN Act',
    'UETA',
    'CCPA Privacy Framework',
    'EU eIDAS Regulation',
    'UK eIDAS and Electronic Communications Act 2000',
    'UK GDPR',
    'South Korea Electronic Signature Act',
    'South Korea PIPA',
    'Brazil Law 14.063/2020 and MP 2.200-2',
    'ICP-Brasil and LGPD',
    'Israel Electronic Signature Law 5761-2001',
    'Israel Privacy Protection Law',
    'AES-256 Encryption',
    'SHA-256 Cryptographic Hashing',
    'Bring Your Own Storage (BYOS)',
  ],
});

export const buildSoftwareApplicationNode = (lng = 'en') => ({
  '@type': ['WebApplication', 'SoftwareApplication'],
  '@id': SOFTWARE_APP_ID,
  name: 'Nexgn eSignature & Agreement Platform',
  alternateName: 'Nexgn',
  url: 'https://sign.nexgn.cloud/',
  installUrl: 'https://sign.nexgn.cloud/signup/',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Electronic Signature & Contract Lifecycle Management',
  operatingSystem: 'Web, Windows, macOS, Linux, iOS, Android',
  browserRequirements: 'Requires a modern Chromium, Firefox, Safari, or Edge browser with JavaScript enabled',
  availableOnDevice: ['Desktop', 'Laptop', 'Tablet', 'Mobile'],
  isAccessibleForFree: true,
  screenshot: DEFAULT_IMAGE,
  countriesSupported: ['IN', 'US', 'GB', 'EU', 'KR', 'BR', 'IL'],
  availableLanguage: SUPPORTED_LANGS,
  featureList: [
    'Legally binding electronic signatures (India IT Act 2000 & BSA 2023, US ESIGN, UETA, UK & EU eIDAS, Korea ESA, Brazil Law 14.063, Israel Law 5761-2001)',
    'Bring Your Own Storage (BYOS) auto-sync to Google Drive',
    'AES-256-GCM encryption at rest and TLS 1.3 transport security',
    'External SHA-256 document hash verification and UTC Audit Certificates',
    'Resolution-independent 0.0-1.0 normalized PDF field editor',
    'Sequential and parallel multi-signer workflows with smart reminders',
    'Zero-retention opt-in AI Agreement Summary and AI Template Builder',
    'OpenAPI 3.1 REST API v2 and HMAC-SHA256 webhooks',
  ],
  softwareHelp: {
    '@type': 'WebPage',
    url: `${BASE_URL}/${lng}/help`,
  },
  releaseNotes: `${BASE_URL}/${lng}/changelog`,
  publisher: { '@id': ORGANIZATION_ID },
  provider: { '@id': ORGANIZATION_ID },
  offers: buildSaaSOffer({
    name: 'Nexgn Free',
    description: '19 monthly envelopes, 1 seat, AES-256-GCM encryption, external SHA-256 verification, and Google Drive BYOS.',
    price: '0',
    currency: 'USD',
    url: `${BASE_URL}/${lng}/pricing`,
    lng,
  }),
});

export const buildWebSiteNode = (lng = 'en') => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: BASE_URL,
  name: 'Nexgn',
  inLanguage: lng,
  publisher: { '@id': ORGANIZATION_ID },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/${lng}/help?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
});

export const buildBreadcrumbs = (lng = 'en', items = []) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: item.url.startsWith('http')
      ? item.url
      : `${BASE_URL}/${lng}${item.url === '/' ? '' : item.url}`,
  })),
});

export const buildArticleNode = ({
  type = 'Article',
  url,
  headline,
  description,
  image,
  inLanguage = 'en',
  datePublished = '2026-06-01',
  dateModified = '2026-12-12',
  section,
}) => {
  const resolvedImg =
    image ||
    (url.startsWith(BASE_URL)
      ? getDynamicOgImageUrl(url.slice(BASE_URL.length))
      : DEFAULT_IMAGE);
  const node = {
    '@type': type,
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${url}#webpage` },
    headline,
    description,
    image: [resolvedImg],
    inLanguage,
    datePublished,
    dateModified,
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
  if (section) node.articleSection = section;
  return node;
};

export const buildArticleSchema = ({
  type = 'Article',
  url,
  name,
  headline,
  description,
  image,
  inLanguage = 'en',
  datePublished = '2026-06-01',
  dateModified = '2026-12-12',
  section,
  breadcrumbs = null,
}) => {
  const nodes = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: name || headline,
      description,
      inLanguage,
      datePublished,
      dateModified,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORGANIZATION_ID },
      mainEntity: { '@id': `${url}#article` },
    },
    buildArticleNode({
      type,
      url,
      headline: headline || name,
      description,
      image,
      inLanguage,
      datePublished,
      dateModified,
      section,
    }),
  ];
  if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
    nodes.push(buildBreadcrumbs(inLanguage, breadcrumbs));
  }
  return { '@graph': nodes };
};

export const SEOHead = ({
  title,
  description = '',
  keywords = '',
  url = '/',
  image = null,
  preloadImage = null,
  type = 'website',
  noindex = false,
  articleMeta = null,
  schema = null,
}) => {
  const { i18n } = useTranslation();
  const params = useParams();
  const location = useLocation();
  const rawLang = params?.lng || i18n.resolvedLanguage || i18n.language || 'en';
  const currentLang = SUPPORTED_LANGS.includes(rawLang) ? rawLang : 'en';

  const cleanUrl = !url || url === '/' ? '' : url.startsWith('/') ? url : `/${url}`;
  const routePath = noindex ? location.pathname || `/${currentLang}` : `/${currentLang}${cleanUrl}`;
  const canonicalUrl = `${BASE_URL}${routePath}`;
  const resolvedImage = image || (noindex ? DEFAULT_IMAGE : getDynamicOgImageUrl(routePath));

  const SITE_NAME = 'Nexgn';
  const fullTitle = !title
    ? 'Nexgn | Global eSignature & Agreement Platform'
    : title.trim().toLowerCase().includes(SITE_NAME.toLowerCase())
      ? title.trim()
      : `${title.trim()} | ${SITE_NAME}`;

  const generateFinalSchema = () => {
    const baseNodes = [buildOrganizationNode(), buildWebSiteNode(currentLang)];

    if (!schema) {
      return {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: fullTitle,
            description,
            inLanguage: currentLang,
            isPartOf: { '@id': WEBSITE_ID },
            publisher: { '@id': ORGANIZATION_ID },
            speakable: buildSpeakableNode(),
          },
        ],
      };
    }

    const rawNodes = schema['@graph'] ? schema['@graph'] : [schema];
    const filteredPageNodes = rawNodes
      .filter((n) => n && n['@type'] !== 'Organization' && n['@type'] !== 'WebSite')
      .map((n) => {
        const copy = { ...n };
        delete copy['@context'];
        return copy;
      });

    return {
      '@context': 'https://schema.org',
      '@graph': [...baseNodes, ...filteredPageNodes],
    };
  };

  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const markdownAlternateUrl = `${BASE_URL}${routePath}.md`;
  const isDeveloperRoute = cleanUrl === '/developers' || cleanUrl.startsWith('/developers/');

  // Remove any static or prerendered JSON-LD script once React runtime schema mounts,
  // preventing Googlebot's rendered DOM from merging duplicate @id / Brand / Offer fields.
  useLayoutEffect(() => {
    if (typeof document === 'undefined') return;
    document
      .querySelectorAll('script[type="application/ld+json"]:not([data-nexgn-ld="runtime"])')
      .forEach((el) => el.remove());
  }, [canonicalUrl, currentLang, noindex]);

  return (
    <Helmet>
      <html lang={currentLang} />
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robotsContent} />
      {!noindex && <link rel="canonical" href={canonicalUrl} />}
      {!noindex && <link rel="ai-catalog" href={`${BASE_URL}/.well-known/ai-catalog.json`} />}
      {!noindex && <link rel="alternate" type="text/markdown" href={markdownAlternateUrl} />}
      {!noindex && isDeveloperRoute && (
        <link rel="alternate" type="application/openapi+json" href={`${BASE_URL}/openapi.json`} />
      )}
      {preloadImage && (
        <link rel="preload" as="image" href={preloadImage} type="image/webp" fetchpriority="high" />
      )}

      {!noindex && <link rel="alternate" hrefLang="en" href={`${BASE_URL}/en${cleanUrl}`} />}
      {!noindex && <link rel="alternate" hrefLang="es" href={`${BASE_URL}/es${cleanUrl}`} />}
      {!noindex && <link rel="alternate" hrefLang="hi" href={`${BASE_URL}/hi${cleanUrl}`} />}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/en${cleanUrl}`} />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Nexgn" />
      <meta property="og:locale" content={OG_LOCALES[currentLang] || 'en_US'} />
      {Object.entries(OG_LOCALES)
        .filter(([code]) => code !== currentLang)
        .map(([, loc]) => (
          <meta key={loc} property="og:locale:alternate" content={loc} />
        ))}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {type === 'article' && articleMeta?.publishedTime && (
        <meta property="article:published_time" content={articleMeta.publishedTime} />
      )}
      {type === 'article' && articleMeta?.modifiedTime && (
        <meta property="article:modified_time" content={articleMeta.modifiedTime} />
      )}
      {type === 'article' && articleMeta?.section && (
        <meta property="article:section" content={articleMeta.section} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@nexgncloud" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:image:alt" content={fullTitle} />

      <script type="application/ld+json" data-nexgn-ld="runtime">
        {JSON.stringify(generateFinalSchema())}
      </script>
    </Helmet>
  );
};