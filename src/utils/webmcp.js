/**
 * Progressive WebMCP (W3C Web Machine Learning Community Group draft) read-only tool suite.
 * Exposes safe, read-only tools via `document.modelContext ?? navigator.modelContext` when an
 * agentic browser supports WebMCP, without replacing accessibility or altering UI behavior.
 */
import { COMPETITORS } from '../pages/solutions/competitorsData';

const JURISDICTIONS = [
  {
    region: 'India',
    statutes: ['Information Technology Act, 2000 (Sec. 3A, 5, 10A)', 'Bharatiya Sakshya Adhiniyam, 2023 (Sec. 63 / IEA Sec. 65B)', 'DPDP Act, 2023'],
    notes: 'Court-admissible electronic signatures backed by consent records, UTC timestamps, IPv4/IPv6 logs, User-Agent context, and external SHA-256 verification.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
  {
    region: 'United States',
    statutes: ['Federal ESIGN Act (15 U.S.C. § 7001)', 'Uniform Electronic Transactions Act (UETA)'],
    notes: 'Captures explicit unchecked electronic disclosure consent prior to signing.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
  {
    region: 'United Kingdom',
    statutes: ['Electronic Communications Act 2000', 'UK eIDAS', 'UK GDPR'],
    notes: 'Standard & Advanced Electronic Signature evidence bundles with Google Drive BYOS privacy isolation.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
  {
    region: 'European Union',
    statutes: ['eIDAS Regulation (EU) No 910/2014 (Article 25)', 'GDPR'],
    notes: 'Valid for SES/AES commercial workflows; regulated QES filings require an accredited EU QTSP.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
  {
    region: 'South Korea',
    statutes: ['Electronic Signature Act (KISA-aligned)', 'Framework Act on Electronic Documents', 'PIPA'],
    notes: 'Electronic signatures hold evidentiary legal effect across private commercial contracts with OTP and audit logs.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
  {
    region: 'Brazil',
    statutes: ['Law No. 14.063/2020', 'MP 2.200-2/2001', 'LGPD'],
    notes: 'Supports Simple and Advanced electronic signatures; public-sector acts mandating ICP-Brasil Qualified certificates require a registered CA.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
  {
    region: 'Israel',
    statutes: ['Electronic Signature Law, 5761-2001', 'Privacy Protection Law'],
    notes: 'Recognizes verifiable electronic signatures backed by signer intent, OTP verification, and deterministic SHA-256 integrity records.',
    url: 'https://nexgn.cloud/en/trust/legality',
  },
];

const toMcpResult = (payload) => ({
  content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
});

export const registerNexgnWebMcpTools = (lng = 'en') => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};
  const mc = document.modelContext ?? window.navigator?.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return () => {};

  const controller = new AbortController();
  const safeLng = ['en', 'es', 'hi'].includes(lng) ? lng : 'en';

  const tools = [
    {
      name: 'get_nexgn_pricing',
      title: 'Get Nexgn Pricing & Savings Estimate',
      description: 'Returns verified Free, Starter, and Business monthly/annual eSignature plan pricing in USD or INR plus an estimated comparison against legacy per-envelope tools.',
      inputSchema: {
        type: 'object',
        properties: {
          currency: { type: 'string', enum: ['USD', 'INR'], description: 'Currency code (USD or INR)' },
          billing: { type: 'string', enum: ['monthly', 'yearly'], description: 'Billing cadence (yearly applies a 20% discount)' },
          monthlyEnvelopes: { type: 'number', description: 'Optional monthly agreement volume (0 to 500+) to compute legacy comparison savings' },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ currency = 'USD', billing = 'monthly', monthlyEnvelopes = 120 } = {}) {
        const cur = String(currency).toUpperCase() === 'INR' ? 'INR' : 'USD';
        const yr = String(billing).toLowerCase() === 'yearly';
        const mult = yr ? 0.8 : 1;
        const base = cur === 'INR' ? { free: 0, starter: 900, business: 1900 } : { free: 0, starter: 9, business: 19 };
        const docs = Math.max(0, Number(monthlyEnvelopes) || 0);
        const recommendedPlan = docs <= 19 ? 'free' : docs <= 49 ? 'starter' : 'business';
        const nexgnMonthly = Math.round(base[recommendedPlan] * mult);
        const legacyMonthly = docs === 0 ? 0 : cur === 'INR' ? Math.round(2500 + Math.max(0, docs - 10) * 65) : Math.round(25 + Math.max(0, docs - 10) * 1.1);
        return toMcpResult({
          currency: cur,
          billing: yr ? 'yearly (save 20%)' : 'monthly',
          plans: [
            { plan: 'Free', monthlyPrice: base.free, envelopesPerMonth: 19, seats: 1, storage: 'Google Drive BYOS' },
            { plan: 'Starter', monthlyPrice: Math.round(base.starter * mult), envelopesPerMonth: 49, seats: 5, storage: '10GB Dedicated Vault (Beta) + Google Drive BYOS' },
            { plan: 'Business', monthlyPrice: Math.round(base.business * mult), envelopesPerMonth: 'Unlimited', seats: 15, storage: '50GB Dedicated Vault (Beta) + Google Drive BYOS + AI + REST API v2' },
          ],
          estimate: {
            monthlyEnvelopes: docs,
            recommendedPlan,
            estimatedNexgnMonthly: nexgnMonthly,
            estimatedLegacyMonthly: legacyMonthly,
            estimatedAnnualSavings: Math.max(0, (legacyMonthly - nexgnMonthly) * 12),
          },
          pricingUrl: `https://nexgn.cloud/${safeLng}/pricing`,
        });
      },
    },
    {
      name: 'check_nexgn_legality',
      title: 'Check eSignature Legality by Jurisdiction',
      description: 'Returns statutory electronic signature recognition details for supported jurisdictions including India, United States, United Kingdom, EU, South Korea, Brazil, and Israel.',
      inputSchema: {
        type: 'object',
        properties: {
          jurisdiction: { type: 'string', description: 'Country or region name (e.g. India, United States, EU, Brazil, or all)' },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ jurisdiction = 'all' } = {}) {
        const q = String(jurisdiction || 'all').trim().toLowerCase();
        const matches = q === 'all' || !q
          ? JURISDICTIONS
          : JURISDICTIONS.filter((j) => j.region.toLowerCase().includes(q) || j.statutes.some((s) => s.toLowerCase().includes(q)));
        return toMcpResult({
          query: jurisdiction,
          matches: matches.length ? matches : JURISDICTIONS,
          auditEvidence: ['UTC timestamps', 'IPv4/IPv6 logging', 'Browser User-Agent', 'Explicit unchecked electronic consent record', 'External SHA-256 document hash (two-file PDF + Audit Certificate default)'],
          legalityGuideUrl: `https://nexgn.cloud/${safeLng}/trust/legality`,
        });
      },
    },
    {
      name: 'compare_nexgn_competitor',
      title: 'Compare Nexgn Against eSignature Competitors',
      description: 'Searches Nexgn transparent comparisons across 24 competitors (such as DocuSign, Adobe Sign, Dropbox Sign, PandaDoc, Zoho Sign) returning honest trade-offs and canonical comparison URLs.',
      inputSchema: {
        type: 'object',
        properties: {
          competitor: { type: 'string', description: 'Competitor name or slug (e.g. docusign, adobe-sign, dropbox-sign)' },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ competitor = '' } = {}) {
        const q = String(competitor || '').trim().toLowerCase();
        const found = COMPETITORS.filter(
          (c) => !q || c.slug.includes(q) || c.name.toLowerCase().includes(q)
        ).slice(0, 5);
        return toMcpResult({
          matches: found.map((c) => ({
            name: c.name,
            slug: c.slug,
            startingPrice: c.startingPrice,
            envelopeCap: c.envelopeCap,
            overageTrap: c.overageTrap,
            apiBarrier: c.apiBarrier,
            whereCompetitorWins: c.whereCompetitorWins,
            comparisonUrl: `https://nexgn.cloud/${safeLng}/alternatives/${c.slug}`,
          })),
          hubUrl: `https://nexgn.cloud/${safeLng}/alternatives`,
        });
      },
    },
  ];

  Promise.allSettled(
    tools.map((tool) => Promise.resolve(mc.registerTool(tool, { signal: controller.signal })))
  ).catch(() => {});

  return () => controller.abort();
};
