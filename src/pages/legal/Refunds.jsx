import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SEOHead, buildArticleSchema } from '../../components/seo/SEOHead';
import LegalLayout, { LegalText } from '../../components/legal/LegalLayout';

const POLICIES = [
  {
    id: 'billing',
    navLabel: '1. Subscription Billing (Razorpay & Cards)',
    title: '1. Billing Cycles & Tax Invoices',
    content:
      'Nexgn subscriptions are billed in advance on a monthly or annual cycle (20% annual discount) in INR via Razorpay (generating automated CGST/SGST or IGST tax invoices where GSTIN is provided) or in USD via supported payment cards. By upgrading to Starter or Business, you authorize recurring cycle renewals until canceled.',
  },
  {
    id: 'cancellation',
    navLabel: '2. Cancellations & Workspace Access',
    title: '2. Canceling Your Workspace',
    content:
      'You may cancel your paid subscription at any time from Workspace Billing Settings without cancellation penalties or lock-in contracts. Upon cancellation, your workspace retains all paid features, API access, and seats until the end of the current paid period, then transitions cleanly to the Free tier while agreements synced to your Google Drive (BYOS) remain yours permanently.',
  },
  {
    id: 'overage',
    navLabel: '3. Envelope Limits & Zero Surprise Overages',
    title: '3. Plan Limits & In-Flight Deal Safety',
    content:
      'Nexgn charges $0 in surprise per-envelope overage fees. If your workspace reaches the monthly threshold on Free (19 envelopes) or Starter (49 envelopes), in-flight active signing links continue uninterrupted so pending signers can finish signing, while new outgoing dispatches pause until the 1st of the billing cycle or an immediate upgrade to the Business Unlimited tier.',
  },
  {
    id: 'exceptions',
    navLabel: '4. Duplicate Charges & Billing Disputes',
    title: '4. Exceptional Billing Corrections',
    content:
      'While Nexgn does not provide partial-month prorated refunds after voluntary cancellation, verified duplicate charges or verified billing system errors are refunded promptly after review. Contact gateway@nexgn.cloud or help@nexgn.cloud with your invoice reference ID within 14 days of the charge.',
  },
];

const LANGS = ['en', 'es', 'hi'];

const Refunds = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`legal.refunds.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Refund & Cancellation Policy | Nexgn Legal Hub');
  const seoDescription = tr(
    'seo.description',
    'Read the Nexgn refund, subscription cancellation, envelope limits, and proration policies across all Razorpay electronic signature plans.'
  );
  const pageUrl = `https://nexgn.cloud/${currentLng}/legal/refunds`;
  const schema = buildArticleSchema({
    url: pageUrl,
    name: seoTitle,
    headline: seoTitle,
    description: seoDescription,
    inLanguage: currentLng,
    section: 'Legal Policy',
  });

  const sections = POLICIES.map((p) => ({
    id: p.id,
    navLabel: tr(`policy.${p.id}.navLabel`, p.navLabel),
    title: tr(`policy.${p.id}.title`, p.title),
    body: <LegalText>{tr(`policy.${p.id}.content`, p.content)}</LegalText>,
  }));

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        url="/legal/refunds"
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Legal Policy' }}
        schema={schema}
      />
      <LegalLayout
        align="center"
        eyebrow={tr('hero.eyebrow', 'LEGAL HUB')}
        title={tr('hero.title', 'Refund & Cancellation\nPolicy')}
        navHeader={tr('nav.header', 'ON THIS PAGE')}
        sections={sections}
      />
    </>
  );
};

export default Refunds;