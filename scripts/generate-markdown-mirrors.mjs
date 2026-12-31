/**
 * Generates clean, content-rich Markdown (.md) mirrors inside dist/<lng>/<route>.md
 * for every localized route in sitemap.xml so AI agents & crawlers requesting
 * <link rel="alternate" type="text/markdown" href="..."> receive HTTP 200 Markdown
 * with zero empty stubs.
 *
 * Can run standalone (`node scripts/generate-markdown-mirrors.mjs`) or via prerender-shells.mjs.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = (process.env.SITE_URL || 'https://nexgn.cloud').replace(/\/+$/, '');
const LOCALES = ['en', 'es', 'hi'];

const getPath = (obj, dotPath) => {
  if (!obj || !dotPath) return undefined;
  return dotPath.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
};

const readJsonSafe = async (filePath, fallback = null) => {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
};

export const loadCompetitors = async () => {
  try {
    const src = await fs.readFile(path.resolve('src/pages/solutions/competitorsData.js'), 'utf8');
    const mod = await import(`data:text/javascript;base64,${Buffer.from(src).toString('base64')}`);
    return mod;
  } catch {
    return { COMPETITORS: [], NEXGN_BASELINE: {}, NEXGN_HONEST_TRADEOFFS: [] };
  }
};

const buildCommonFooter = (lng, subPath) => {
  const htmlUrl = `${SITE}/${lng}${subPath}`;
  const alternates = LOCALES.map((l) => `- [${l.toUpperCase()}](${SITE}/${l}${subPath})`).join('\n');
  return [
    '## Canonical & Discovery Links',
    `- Canonical HTML Page: ${htmlUrl}`,
    `- Full Knowledge Base: ${SITE}/llms-full.txt`,
    `- AI Agent Catalog (ARD 1.0): ${SITE}/.well-known/ai-catalog.json`,
    `- OpenAPI 3.1 Spec: ${SITE}/openapi.json`,
    '- Alternate Languages:',
    alternates,
  ].join('\n');
};

const buildHomeSection = (tr) => {
  const faqs = Array.from({ length: 10 }, (_, i) => {
    const key = `q${i + 1}`;
    const q = getPath(tr, `home.faq.${key}.q`);
    const a = getPath(tr, `home.faq.${key}.a`);
    return q && a ? `### ${q}\n${a}` : null;
  }).filter(Boolean);

  return [
    '## Overview & Core Capabilities',
    `- Free Tier: $0 / ₹0 per month · 19 monthly envelopes · 1 seat · Google Drive BYOS`,
    `- Starter Tier: $9 / ₹900 per month · 49 monthly envelopes · 5 seats · 10 GB Dedicated Vault (Beta) + Google Drive BYOS`,
    `- Business Tier: $19 / ₹1,900 per month · Unlimited monthly envelopes · 15 seats · 50 GB Dedicated Vault (Beta) + Google Drive BYOS · Nexgn AI · REST API v2 & HMAC webhooks`,
    '- Global Legal Compliance: India (IT Act 2000 & BSA 2023 Sec. 63), US (ESIGN & UETA), UK & EU (eIDAS), South Korea (ESA & PIPA), Brazil (Law 14.063 & LGPD), Israel (Law 5761-2001).',
    faqs.length ? `## Clear Answers & FAQs\n\n${faqs.join('\n\n')}` : '',
  ].filter(Boolean).join('\n\n');
};

const buildPricingSection = (tr) => {
  const rows = [
    '| Tier | Monthly (USD / INR) | Annual (-20%) | Monthly Envelopes | Seats | Storage & Capabilities |',
    '| :--- | :--- | :--- | :--- | :--- | :--- |',
    '| Free | $0 / ₹0 | $0 / ₹0 | 19 / mo | 1 | Google Drive BYOS, AES-256-GCM, External SHA-256 Audit Certificates |',
    '| Starter | $9 / ₹900 | $7 / ₹720 per mo | 49 / mo | 5 | 10 GB Dedicated Vault (Beta) + Google Drive BYOS, Templates, Auto-Reminders |',
    '| Business | $19 / ₹1,900 | $15 / ₹1,520 per mo | Unlimited | 15 | 50 GB Dedicated Vault (Beta) + Google Drive BYOS, Nexgn AI, RBAC, REST API v2 |',
  ].join('\n');

  const faqs = Array.from({ length: 8 }, (_, i) => {
    const q = getPath(tr, `pricing.faq.q${i + 1}`);
    const a = getPath(tr, `pricing.faq.a${i + 1}`);
    return q && a ? `### ${q}\n${a}` : null;
  }).filter(Boolean);

  return [
    '## Transparent Plan Comparison',
    rows,
    faqs.length ? `## Pricing FAQs\n\n${faqs.join('\n\n')}` : '',
  ].filter(Boolean).join('\n\n');
};

const buildCompetitorSection = (slug, compData, lng) => {
  const { COMPETITORS = [], NEXGN_BASELINE = {}, NEXGN_HONEST_TRADEOFFS = [] } = compData;
  if (!slug) {
    const list = COMPETITORS.map((c) => `- [Nexgn vs ${c.name}](${SITE}/${lng}/alternatives/${c.slug}): ${c.startingPrice} · Cap: ${c.envelopeCap}`).join('\n');
    return [
      '## 24-Platform Transparent Market Comparison',
      `- Baseline Pricing: ${NEXGN_BASELINE.pricingTransparency || '$0 Free · $9 Starter · $19 Business'}`,
      `- Envelope Model: ${NEXGN_BASELINE.envelopeModel || 'Unlimited on Business'}`,
      list,
    ].join('\n\n');
  }
  const c = COMPETITORS.find((item) => item.slug === slug);
  if (!c) return '';
  return [
    `## Comparison Summary: Nexgn vs ${c.name}`,
    `- Category: ${c.categoryLabel || c.category}`,
    `- ${c.name} Typical Pricing: ${c.startingPrice}`,
    `- ${c.name} Envelope Cap: ${c.envelopeCap}`,
    `- Overage Reality: ${c.overageTrap}`,
    `- API Reality: ${c.apiBarrier}`,
    `- Where ${c.name} Wins: ${c.whereCompetitorWins}`,
    `- Best For ${c.name}: ${c.bestForCompetitor}`,
    Array.isArray(c.hiddenTraps) && c.hiddenTraps.length
      ? `### Common Friction Notes\n${c.hiddenTraps.map((x) => `- ${x}`).join('\n')}`
      : '',
    NEXGN_HONEST_TRADEOFFS.length
      ? `### Where Nexgn Is Honest About Its Own Trade-Offs\n${NEXGN_HONEST_TRADEOFFS.map((t) => `- **${t.title}**: ${t.detail}`).join('\n')}`
      : '',
  ].filter(Boolean).join('\n\n');
};

const buildDevelopersSection = (openapi) => {
  const paths = openapi?.paths || {};
  const lines = Object.entries(paths).flatMap(([ep, methods]) =>
    Object.entries(methods).map(([verb, meta]) => `| \`${verb.toUpperCase()} /v2${ep}\` | ${meta.summary || ''} | ${meta.description || ''} |`)
  );
  return [
    '## REST API v2 & AXO Developer Endpoints',
    '- Base URL: `https://api.nexgn.cloud/v2`',
    '- Sandbox Bearer Keys: `nxg_test_...` (Free unlimited Sandbox) · Live Keys: `nxg_live_...`',
    '- Coordinates: Resolution-independent PDF ratios (`xPct`, `yPct`, `widthPct`, `heightPct` in `0.0–1.0`)',
    '- Webhooks: HMAC-SHA256 via `X-Nexgn-Signature` (`t=...,v1=...`)',
    lines.length ? `| Endpoint | Summary | Description |\n| :--- | :--- | :--- |\n${lines.join('\n')}` : '',
  ].filter(Boolean).join('\n\n');
};

const buildBlogSection = (slug, tr, blogsData) => {
  const all = [...(blogsData?.articles || []), ...(blogsData?.pressReleases || [])];
  if (!slug) {
    return [
      '## Articles & Press Releases',
      all.map((p) => `- **${getPath(tr, `blog.posts.${p.slug}.title`) || p.title}** (${p.isoDate || ''}) — ${getPath(tr, `blog.posts.${p.slug}.excerpt`) || p.excerpt}`).join('\n'),
    ].join('\n\n');
  }
  const post = all.find((p) => p.slug === slug);
  if (!post) return '';
  const localizedSections = getPath(tr, `blog.posts.${slug}.sections`) || {};
  const bodyBlocks = Object.values(localizedSections).map((sec) => {
    const paragraphs = Object.keys(sec)
      .filter((k) => /^p\d+$/.test(k))
      .map((k) => sec[k])
      .filter(Boolean);
    return [sec.heading ? `### ${sec.heading}` : '', ...paragraphs].filter(Boolean).join('\n\n');
  });
  return [
    `- Author: ${post.author || 'Nexgn'}`,
    `- Published: ${post.isoDate || '2026-10-24'}`,
    `- Category: ${post.category || 'Engineering'}`,
    getPath(tr, `blog.posts.${slug}.intro.p1`) || '',
    ...bodyBlocks,
  ].filter(Boolean).join('\n\n');
};

const resolveRouteMeta = (subPath, tr, blogsData, compData) => {
  if (!subPath || subPath === '') {
    return {
      title: getPath(tr, 'home.seo.title') || 'Free eSignature Software | India, US, UK & Global | Nexgn',
      description: getPath(tr, 'home.seo.description') || 'Legally binding eSignatures, AI workflows, and Google Drive BYOS across India, US, UK, EU, South Korea, Brazil & Israel.',
    };
  }
  if (subPath === '/pricing') {
    return {
      title: getPath(tr, 'pricing.seo.title') || 'Pricing — Simple Flat Plans ($0, $9, $19/mo) | Nexgn',
      description: getPath(tr, 'pricing.seo.description') || 'Transparent eSignature pricing: $0 Free, $9 Starter, and $19/mo Business with 15 seats & unlimited envelopes.',
    };
  }
  if (subPath === '/alternatives') {
    return {
      title: getPath(tr, 'alternatives.seo.title') || 'Nexgn vs 24 eSignature Alternatives | Compare Pricing & Limits',
      description: getPath(tr, 'alternatives.seo.description') || 'Compare Nexgn against DocuSign, Adobe Sign, Dropbox Sign, PandaDoc, Zoho Sign, and 20+ eSignature platforms.',
    };
  }
  if (subPath.startsWith('/alternatives/')) {
    const slug = subPath.split('/')[2];
    const c = (compData?.COMPETITORS || []).find((x) => x.slug === slug);
    return {
      title: `Nexgn vs ${c?.name || slug} — Transparent Comparison`,
      description: c ? `${c.tagline} Starting price: ${c.startingPrice}. Compare envelope caps, API access, and Google Drive BYOS.` : 'Compare Nexgn with legacy eSignature alternatives.',
    };
  }
  if (subPath.startsWith('/blog/')) {
    const slug = subPath.split('/')[2];
    const all = [...(blogsData?.articles || []), ...(blogsData?.pressReleases || [])];
    const post = all.find((x) => x.slug === slug);
    return {
      title: getPath(tr, `blog.posts.${slug}.title`) || post?.title || `Nexgn Blog: ${slug}`,
      description: getPath(tr, `blog.posts.${slug}.excerpt`) || post?.excerpt || '',
    };
  }

  const staticKeyMap = {
    '/products': 'products.core.seo',
    '/products/esignature': 'products.core.esignature',
    '/products/document-editor': 'products.core.editor',
    '/products/templates': 'products.core.templates',
    '/products/workflows': 'products.core.workflows',
    '/products/ai-summary': 'products.intelligence.summary',
    '/products/ai-builder': 'products.intelligence.builder',
    '/products/audit-trail': 'products.trustEvidence.audit',
    '/products/identity-assurance': 'products.trustEvidence.identity',
    '/products/workspace': 'products.workspace.team',
    '/products/cloud-storage': 'products.workspace.storage',
    '/solutions/hr': 'solutions.teams.hr',
    '/solutions/sales': 'solutions.teams.sales',
    '/solutions/legal': 'solutions.teams.legal',
    '/solutions/startups': 'solutions.industries.startups',
    '/solutions/real-estate': 'solutions.industries.realEstate',
    '/solutions/agencies': 'solutions.industries.agencies',
    '/solutions/individuals': 'solutions.size.individuals',
    '/solutions/smb': 'solutions.size.smb',
    '/solutions/enterprise': 'solutions.size.enterprise',
    '/developers': 'developers.hub.seo',
    '/developers/api-reference': 'developers.apiRef.seo',
    '/developers/embedded': 'developers.embedded.seo',
    '/developers/webhooks': 'developers.webhooks.seo',
    '/developers/sdks': 'developers.sdks.seo',
    '/developers/sandbox': 'developers.sandbox.seo',
    '/developers/community': 'developers.community.seo',
    '/trust': 'trustCenter.seo',
    '/trust/security': 'security.seo',
    '/trust/legality': 'legality.seo',
    '/trust/privacy': 'privacy.seo',
    '/trust/subprocessors': 'subprocessors.seo',
    '/trust/vulnerability-disclosure': 'vuln.seo',
    '/trust/ai-ethics': 'aiEthicsPage.seo',
    '/sustainability': 'sustainability.seo',
    '/about': 'about.seo',
    '/careers': 'careersPage.seo',
    '/partners': 'partnersPage.seo',
    '/contact': 'contact.seo',
    '/blog': 'blog.seo',
    '/help': 'helpCenter.seo',
    '/changelog': 'changelog.seo',
    '/roadmap': 'roadmapPage.seo',
    '/labs': 'labsPage.seo',
    '/legal/terms': 'legal.terms.seo',
    '/legal/privacy-policy': 'legal.privacy.seo',
    '/legal/cookie-policy': 'legal.cookies.seo',
    '/legal/acceptable-use': 'legal.aup.seo',
    '/legal/dpa': 'legal.dpa.seo',
    '/legal/refunds': 'legal.refunds.seo',
  };

  const prefix = staticKeyMap[subPath];
  if (prefix) {
    const title = getPath(tr, `${prefix}.seoTitle`) || getPath(tr, `${prefix}.title`);
    const description = getPath(tr, `${prefix}.seoDescription`) || getPath(tr, `${prefix}.description`);
    if (title || description) {
      return {
        title: title || `Nexgn | ${subPath.replace(/^\//, '')}`,
        description: description || getPath(tr, 'home.seo.description') || '',
      };
    }
  }

  if (subPath.startsWith('/products/')) {
    const hubFallback = subPath.includes('ai-')
      ? 'products.intelligence.seo'
      : subPath.includes('audit') || subPath.includes('identity')
        ? 'products.trustEvidence.seo'
        : subPath.includes('workspace') || subPath.includes('cloud-storage')
          ? 'products.workspace.seo'
          : 'products.core.seo';
    const title = getPath(tr, `${hubFallback}.title`);
    const description = getPath(tr, `${hubFallback}.description`);
    if (title || description) return { title: `${subPath.split('/').pop()} — ${title}`, description: description || '' };
  }
  if (subPath.startsWith('/solutions/')) {
    const slug = subPath.split('/')[2];
    const hubKey = ['hr', 'sales', 'legal'].includes(slug)
      ? 'solutions.teams.seo'
      : ['startups', 'real-estate', 'agencies'].includes(slug)
        ? 'solutions.industries.seo'
        : 'solutions.size.seo';
    const title = getPath(tr, `${hubKey}.title`);
    const description = getPath(tr, `${hubKey}.description`);
    if (title || description) return { title: `${slug.toUpperCase()} — ${title}`, description: description || '' };
  }

  const label = subPath.split('/').filter(Boolean).map((p) => p.replace(/-/g, ' ')).join(' — ');
  return {
    title: `Nexgn | ${label || 'Agreement Platform'}`,
    description: getPath(tr, 'home.seo.description') || 'Nexgn Global eSignature & Agreement Platform.',
  };
};

export { resolveRouteMeta };

export const generateMarkdownMirrors = async (distDir = path.resolve('dist')) => {
  const sitemapPath = [path.join(distDir, 'sitemap.xml'), path.resolve('public', 'sitemap.xml')].find(Boolean);
  let xml = '';
  try {
    xml = await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
  } catch {
    xml = await fs.readFile(path.resolve('public', 'sitemap.xml'), 'utf8');
  }

  const translations = {};
  for (const l of LOCALES) {
    translations[l] = await readJsonSafe(path.resolve('public', 'locales', l, 'translation.json'), {});
  }
  const blogsData = await readJsonSafe(path.resolve('src', 'pages', 'company', 'blogsData.json'), {});
  const openapi = await readJsonSafe(path.resolve('public', 'openapi.json'), {});
  const compData = await loadCompetitors();

  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  let count = 0;

  for (const url of urls) {
    let pathname;
    try {
      pathname = new URL(url).pathname.replace(/\/+$/, '');
    } catch {
      continue;
    }
    if (!pathname || /\.(txt|md|xml)$/i.test(pathname)) continue;
    const parts = pathname.split('/').filter(Boolean);
    const lng = LOCALES.includes(parts[0]) ? parts[0] : 'en';
    const subPath = parts.length > 1 ? `/${parts.slice(1).join('/')}` : '';
    const tr = translations[lng] || translations.en || {};
    const { title, description } = resolveRouteMeta(subPath, tr, blogsData, compData);

    let bodySection = '';
    if (subPath === '') bodySection = buildHomeSection(tr);
    else if (subPath === '/pricing') bodySection = buildPricingSection(tr);
    else if (subPath === '/alternatives') bodySection = buildCompetitorSection('', compData, lng);
    else if (subPath.startsWith('/alternatives/')) bodySection = buildCompetitorSection(subPath.split('/')[2], compData, lng);
    else if (subPath.startsWith('/developers')) bodySection = buildDevelopersSection(openapi);
    else if (subPath === '/blog') bodySection = buildBlogSection('', tr, blogsData);
    else if (subPath.startsWith('/blog/')) bodySection = buildBlogSection(subPath.split('/')[2], tr, blogsData);
    else {
      bodySection = [
        '## Key Platform Facts',
        '- Built by NoCapCode Inc. (Jaipur, India & Santa Fe, NM, USA)',
        '- Encryption & Verification: TLS 1.3 · AES-256-GCM · External SHA-256 Hash · Two-File Certificate Delivery by Default',
        '- Storage: Bring Your Own Storage (Google Drive BYOS) + NexVault Dedicated Storage (10 GB Starter / 50 GB Business Beta)',
        '- Global Compliance: India IT Act 2000 & BSA 2023 · US ESIGN & UETA · UK & EU eIDAS · Korea ESA · Brazil Law 14.063 · Israel Law 5761-2001',
      ].join('\n');
    }

    const md = [
      `# ${title}`,
      description ? `> ${description}` : '',
      bodySection,
      buildCommonFooter(lng, subPath),
    ].filter(Boolean).join('\n\n') + '\n';

    const outFile = path.join(distDir, `${pathname.slice(1)}.md`);
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, md, 'utf8');
    count += 1;
  }

  console.log(`✅ Generated ${count} Markdown route mirrors (.md) in ${distDir}.`);
  return { count, sitemapPath };
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  generateMarkdownMirrors().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
