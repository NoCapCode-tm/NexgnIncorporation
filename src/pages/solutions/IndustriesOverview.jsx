import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { FiCode, FiUser, FiEye, FiEdit3 } from 'react-icons/fi';
import useCurrentPath from '../../hooks/useCurrentPath';
import ProductLayout, {
  ProductText,
  ProductSubSection,
  ProductNote,
  FlowSteps,
  ProductBulletList,
} from '../../components/products/ProductLayout';

/**
 * Solutions > By Industry hub. One page, three sections:
 *   /solutions/startups   /solutions/real-estate   /solutions/agencies
 */
const IndustriesOverview = () => {
  const { t } = useTranslation();
  const pagePath = useCurrentPath('/solutions/startups');
  const k = 'solutions.industries';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Nexgn by Industry: SaaS, Real Estate, Agencies');
  const seoDescription = tr(
    'seo.description',
    'E-signature workflows tailored to SaaS startups, real estate and property management teams, and agencies or consulting firms.'
  );

  const sections = useMemo(
    () => [
      {
        id: 'startups',
        routeSlug: 'startups',
        aliases: ['saas', 'technology'],
        navLabel: t(`${k}.startups.navLabel`, 'Startups & Technology (SaaS)'),
        title: t(`${k}.startups.title`, 'Startups & Technology (SaaS)'),
        subtitle: t(`${k}.startups.subtitle`, 'Enterprise-grade agreements. Startup-friendly pricing.'),
        seoTitle: t(`${k}.startups.seoTitle`, 'eSignature Platform for SaaS Startups | Nexgn'),
        seoDescription: t(
          `${k}.startups.seoDescription`,
          'Scale startup customer MSAs, investor safes, and REST API workflows at transparent flat pricing ($0 / $9 / $19) without per-envelope gouging.'
        ),
        briefing: {
          summary: t(
            `${k}.startups.briefing.summary`,
            'SaaS startups start free with 19 monthly envelopes and free nxg_test_ Sandbox APIs, scaling cleanly into unlimited Business sending ($19/₹1,900/mo for 15 seats) with embedded React signing as customer volume grows.'
          ),
          specs: [
            { label: t(`${k}.startups.spec.entry`, 'Startup Free Tier'), value: '19 Envelopes/mo + Unlimited Sandbox' },
            { label: t(`${k}.startups.spec.api`, 'Developer Stack'), value: 'OpenAPI 3.1 · @nexgn/node · @nexgn/react' },
            { label: t(`${k}.startups.spec.billing`, 'Global Payments'), value: 'USD & INR (GST Invoice via Razorpay)' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.startups.pricing.title`, 'The Pricing Differentiator')}>
              <ProductText>
                {t(
                  `${k}.startups.pricing.desc`,
                  'No per-envelope tax. Nexgn’s Starter and Business tiers let startups scale their hiring and sales without restrictive limits, so you are never penalized for growing.'
                )}
              </ProductText>
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.startups.api.title`, 'API & Developer Teaser')}>
              <ProductNote icon={<FiCode />}>
                {t(
                  `${k}.startups.api.desc`,
                  'Building your own app? Embed our signing flows directly into your SaaS using the Nexgn API.'
                )}
              </ProductNote>
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'real-estate',
        routeSlug: 'real-estate',
        aliases: ['realestate', 'property'],
        navLabel: t(`${k}.realEstate.navLabel`, 'Real Estate & Property Management'),
        title: t(`${k}.realEstate.title`, 'Real Estate & Property Management'),
        subtitle: t(`${k}.realEstate.subtitle`, 'Close leases from the property, not the printer.'),
        seoTitle: t(`${k}.realEstate.seoTitle`, 'Real Estate & Lease eSignature Software | Nexgn'),
        seoDescription: t(
          `${k}.realEstate.seoDescription`,
          'Route residential leases, broker disclosures, and multi-party property contracts on mobile devices with instant SHA-256 audit certificates.'
        ),
        briefing: {
          summary: t(
            `${k}.realEstate.briefing.summary`,
            'Real estate brokers and property managers execute residential leases, renewal addenda, and inspection disclosures sequentially across tenants, agents, and landlords on mobile browsers right from the property site.'
          ),
          specs: [
            { label: t(`${k}.realEstate.spec.routing`, 'Lease Order'), value: 'Tenant -> Broker Review -> Landlord Countersign' },
            { label: t(`${k}.realEstate.spec.fields`, 'Long Lease Support'), value: 'Virtualized 100+ Page PDF Canvas' },
            { label: t(`${k}.realEstate.spec.storage`, 'Property Archives'), value: 'Per-Property Google Drive BYOS Sync' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.realEstate.multi.title`, 'Multi-Signer Workflows')}>
              <ProductText>
                {t(
                  `${k}.realEstate.multi.desc`,
                  'Landlords, tenants and brokers each sign in the right order. Nexgn routes the lease from one party to the next automatically.'
                )}
              </ProductText>
              <FlowSteps
                steps={[
                  { label: t(`${k}.realEstate.multi.s1`, 'Tenant Signs'), icon: <FiUser /> },
                  { label: t(`${k}.realEstate.multi.s2`, 'Broker Reviews'), icon: <FiEye /> },
                  { label: t(`${k}.realEstate.multi.s3`, 'Landlord Countersigns'), icon: <FiEdit3 /> },
                ]}
              />
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.realEstate.editor.title`, 'Document Editor Showcase')}>
              <ProductText>
                {t(
                  `${k}.realEstate.editor.desc`,
                  'Real estate contracts have dozens of initial fields. Drag Signature and Date widgets onto every page, even on a 40-page lease.'
                )}
              </ProductText>
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'agencies',
        routeSlug: 'agencies',
        aliases: ['consulting'],
        navLabel: t(`${k}.agencies.navLabel`, 'Agencies & Consulting'),
        title: t(`${k}.agencies.title`, 'Agencies & Consulting'),
        subtitle: t(`${k}.agencies.subtitle`, 'Professional agreements for professional services.'),
        seoTitle: t(`${k}.agencies.seoTitle`, 'eSignatures for Agencies & Consulting Firms | Nexgn'),
        seoDescription: t(
          `${k}.agencies.seoDescription`,
          'Send branded SOWs, retainers, and client NDAs cleanly from one multi-seat workspace without per-envelope fees holding your agency back.'
        ),
        briefing: {
          summary: t(
            `${k}.agencies.briefing.summary`,
            'Consulting firms and digital agencies consolidate MSAs, Statements of Work, and contractor NDAs in one multi-seat workspace—removing Nexgn branding on Business and syncing signed PDFs directly into client Drive folders.'
          ),
          specs: [
            { label: t(`${k}.agencies.spec.brand`, 'Custom Branding'), value: 'Workspace White-Label on Business' },
            { label: t(`${k}.agencies.spec.docs`, 'Agency Workflows'), value: 'MSAs · SOWs · Retainers · Vendor NDAs' },
            { label: t(`${k}.agencies.spec.seats`, 'Team Pricing'), value: 'Up to 15 Seats for $19 / ₹1,900 Flat' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.agencies.use.title`, 'Use Cases')}>
              <ProductText>
                {t(
                  `${k}.agencies.use.desc`,
                  'Clean, branded agreement workflows help agencies look professional to every client.'
                )}
              </ProductText>
              <ProductBulletList
                items={[
                  t(`${k}.agencies.use.i1`, 'Master Services Agreements (MSAs)'),
                  t(`${k}.agencies.use.i2`, 'Statements of Work (SOWs)'),
                  t(`${k}.agencies.use.i3`, 'Freelancer NDAs'),
                ]}
              />
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.agencies.sync.title`, 'Cloud Sync')}>
              <ProductText>
                {t(
                  `${k}.agencies.sync.desc`,
                  'Keep client contracts exactly where client files live. Signed SOWs drop straight into each client’s Google Drive folder.'
                )}
              </ProductText>
            </ProductSubSection>
          </>
        ),
      },
    ],
    [t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'SOLUTIONS')}
      title={tr('hero.title', 'By Industry')}
      titleAccent={tr('hero.accent', '(Vertical Markets)')}
      lead={tr(
        'hero.lead',
        'Vertical-ready eSignature and contract workflows tailored for high-growth SaaS startups, real estate teams, and client service agencies.'
      )}
      align="center"
      navHeader={tr('nav.header', 'CATEGORIES')}
      sections={sections}
      seoTitle={seoTitle}
      seoDescription={seoDescription}
      seoUrl={pagePath}
    />
  );
};

export default IndustriesOverview;