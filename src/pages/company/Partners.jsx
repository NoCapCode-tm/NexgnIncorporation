import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiBriefcase, FiCode, FiGlobe, FiKey } from 'react-icons/fi';
import ProductLayout, {
  FeatureCardsGrid,
  ProductCta,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

const Partners = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'partnersPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const sections = useMemo(
    () => [
      {
        id: 'programs',
        navLabel: tr('programs.navLabel', 'Partner Tracks'),
        title: tr('programs.title', 'Technology, Agency & Regional Partners'),
        subtitle: tr(
          'programs.subtitle',
          'Embed Nexgn REST APIs or onboard clients globally with transparent partner redeem codes.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('programs.tracks.title', 'Ways to Partner with Nexgn')}>
              <ProductText>
                {tr(
                  'programs.tracks.desc',
                  'From SaaS platforms integrating embedded signing via our REST API to consulting agencies managing client workspaces with Google Drive BYOS and 2-step Redeem Code activation, Nexgn partners keep pricing simple worldwide.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={3}
                items={[
                  { label: tr('programs.tracks.t1', 'SaaS & ISV API Partners'), icon: <FiCode /> },
                  { label: tr('programs.tracks.t2', 'Consulting & Legal Agencies'), icon: <FiBriefcase /> },
                  { label: tr('programs.tracks.t3', 'Redeem Code Channel'), icon: <FiKey /> },
                ]}
              />
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/contact`} icon={<FiArrowRight />}>
              {tr('programs.cta', 'Apply as a Nexgn Partner')}
            </ProductCta>
          </>
        ),
      },
      {
        id: 'regions',
        navLabel: tr('regions.navLabel', 'Global Reach'),
        title: tr('regions.title', 'Cross-Border Agreement Coverage'),
        subtitle: tr(
          'regions.subtitle',
          'Built for regional partner rollouts across India, US, UK, EU, South Korea, Brazil, and Israel.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('regions.support.title', 'Multi-Region Readiness')}>
              <ProductText>
                {tr(
                  'regions.support.desc',
                  'Partners can deploy Nexgn in INR (with GST invoicing) or USD across international teams, leveraging multilingual interfaces in English, Español, and हिन्दी.'
                )}
              </ProductText>
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/developers`} icon={<FiGlobe />}>
              {tr('regions.cta', 'Explore Developer Hub')}
            </ProductCta>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'PARTNERS')}
      title={tr('hero.title', 'Nexgn Partner Program')}
      lead={tr(
        'hero.lead',
        'Partner with Nexgn across SaaS integrations, legal and agency implementations, and global BYOS deployments.'
      )}
      align="center"
      navHeader={tr('nav.header', 'PARTNERSHIPS')}
      sections={sections}
      hubBriefing={{
        summary: tr(
          'briefing.summary',
          'The Nexgn Partner Program enables SaaS ISVs, legal consultants, and digital agencies to embed white-label eSignatures via REST API v2 or provision client workspaces with transparent INR and USD billing.'
        ),
        specs: [
          { label: tr('briefing.s1Label', 'Partner Tracks'), value: tr('briefing.s1Value', 'ISV Embedded API · Agency · Redeem Channel') },
          { label: tr('briefing.s2Label', 'Billing Support'), value: tr('briefing.s2Value', 'USD Cards · INR Razorpay GST Invoices') },
          { label: tr('briefing.s3Label', 'Sandbox Tier'), value: tr('briefing.s3Value', 'Unlimited Free nxg_test_ Keys') },
        ],
      }}
      seoTitle={tr('seo.title', 'Nexgn Partner Program | SaaS API, Agency & Global Alliances')}
      seoDescription={tr(
        'seo.description',
        'Partner with Nexgn to embed eSignature workflows, offer BYOS document signing to clients, and scale across India, US, UK, South Korea, Brazil, and Israel.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn partners, eSignature affiliate program, embedded signing ISV partner, SaaS reseller')}
      seoUrl="/partners"
    />
  );
};

export default Partners;
