import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SEOHead, buildArticleSchema } from '../../components/seo/SEOHead';
import LegalLayout, { LegalText, LegalCallout } from '../../components/legal/LegalLayout';

const LANGS = ['en', 'es', 'hi'];

const Terms = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`legal.terms.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Terms of Service | Nexgn Legal Hub');
  const seoDescription = tr(
    'seo.description',
    'Read the Nexgn Terms of Service: acceptance of terms, our Bring Your Own Storage model, API usage and rate limits, and limitation of liability.'
  );

  const pageUrl = `https://nexgn.cloud/${currentLng}/legal/terms`;
  const schema = buildArticleSchema({
    url: pageUrl,
    name: seoTitle,
    headline: seoTitle,
    description: seoDescription,
    inLanguage: currentLng,
    section: 'Legal Policy',
  });

  const sections = [
    {
      id: 'acceptance',
      navLabel: tr('section.acceptance.navLabel', '1. Acceptance of Terms'),
      title: tr('acceptance.title', '1. Acceptance of Terms'),
      body: (
        <LegalText>
          {tr(
            'acceptance.desc',
            'By accessing or using the Nexgn platform, APIs, or associated services (collectively, the "Service"), you agree to be bound by these Terms of Service. If you are accepting these terms on behalf of a company or other legal entity, you represent that you have the authority to bind that entity to these terms.'
          )}
        </LegalText>
      ),
    },
    {
      id: 'service',
      navLabel: tr('section.service.navLabel', '2. Service Description & Cloud Storage'),
      title: tr('service.title', '2. Service Description & Cloud Storage'),
      body: (
        <>
          <LegalText>
            {tr('service.desc', 'Nexgn provides an electronic signature and agreement workflow routing platform.')}
          </LegalText>
          <LegalCallout eyebrow={tr('service.clause.eyebrow', 'THE "BYOS" CLAUSE')}>
            {tr(
              'service.clause.text',
              'Nexgn operates on a "Bring Your Own Storage" model. By connecting your Google Workspace/Drive, you acknowledge that Nexgn is merely a routing conduit. Nexgn is not a permanent document repository. We are not liable for data loss, unauthorized access, or misconfiguration occurring within your connected third-party storage environment.'
            )}
          </LegalCallout>
        </>
      ),
    },
    {
      id: 'api',
      navLabel: tr('section.api.navLabel', '3. API Usage and Rate Limiting'),
      title: tr('api.title', '3. API Usage and Rate Limiting'),
      body: (
        <LegalText>
          {tr(
            'api.desc',
            'For users on Sandbox, Business, or Enterprise plans utilizing the Nexgn REST API v2: You agree to access endpoints strictly in accordance with published OpenAPI 3.1 limits (60 req/min on Free Sandbox, 300 req/min on Business, and custom Enterprise quotas) using valid nxg_test_ or nxg_live_ Bearer keys. Attempting to bypass quotas, probe unauthorized tenants, or abuse webhook delivery queues may result in immediate key revocation or workspace suspension.'
          )}
        </LegalText>
      ),
    },
    {
      id: 'liability',
      navLabel: tr('section.liability.navLabel', '4. Limitation of Liability & Statutory Exclusions'),
      title: tr('liability.title', '4. Limitation of Liability & Statutory Exclusions'),
      body: (
        <LegalText>
          {tr(
            'liability.desc',
            'Nexgn provides software and cryptographic audit tooling to execute electronic agreements. We do not provide legal advice. It is the User’s responsibility to confirm that standard or advanced electronic signatures satisfy local statutory exclusions—such as wills, negotiable instruments, or immovable property deeds requiring specialized notarization, EU Qualified Trust Service Providers (QES), ICP-Brasil Qualified certificates, or Indian Aadhaar eSign / hardware DSC tokens.'
          )}
        </LegalText>
      ),
    },
    {
      id: 'contact',
      navLabel: tr('section.contact.navLabel', '5. Operator & Legal Notices'),
      title: tr('contact.title', '5. Operator & Legal Notices'),
      body: (
        <LegalText>
          {tr(
            'contact.desc',
            'The Nexgn platform is operated by NoCapCode Inc. (Jaipur, Rajasthan, India and Santa Fe, NM, USA). Legal notices, privacy inquiries, and security reports may be directed to privacy@nexgn.cloud, security@nexgn.cloud, or help@nexgn.cloud.'
          )}
        </LegalText>
      ),
    },
  ];

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        url="/legal/terms"
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Legal Policy' }}
        schema={schema}
      />
      <LegalLayout
        eyebrow={tr('hero.eyebrow', 'LEGAL HUB')}
        title={tr('hero.title', 'Terms of Service')}
        navHeader={tr('nav.header', 'ON THIS PAGE')}
        sections={sections}
      />
    </>
  );
};

export default Terms;