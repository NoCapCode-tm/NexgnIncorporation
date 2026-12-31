import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FiUser,
  FiZap,
  FiMail,
  FiMousePointer,
  FiEdit3,
  FiCheckCircle,
  FiHash,
  FiClock,
  FiMapPin,
  FiShield,
} from 'react-icons/fi';
import useCurrentPath from '../../hooks/useCurrentPath';
import { FlagUS, FlagEU, FlagIN } from '../../components/products/Flags';
import ProductLayout, {
  ProductText,
  ProductSubSection,
  ChatExampleGrid,
  ProductBulletList,
  FlowSteps,
  FeatureCardsGrid,
  FlagList,
} from '../../components/products/ProductLayout';

/**
 * Solutions > By Team hub. One page, three sections:
 *   /solutions/hr    /solutions/sales    /solutions/legal
 */
const TeamsOverview = () => {
  const { t } = useTranslation();
  const pagePath = useCurrentPath('/solutions/hr');
  const k = 'solutions.teams';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Nexgn for Teams: HR, Sales & Legal');
  const seoDescription = tr(
    'seo.description',
    'Departmental e-signature workflows for HR, Sales and Legal teams: faster onboarding, quicker deal closes and audit-ready contracts.'
  );

  const pain = (key, text) => ({ role: tr(`${key}.painLabel`, 'PAIN'), icon: <FiZap />, text });
  const fix = (key, text) => ({ role: tr(`${key}.fixLabel`, 'NEXGN SOLUTION'), icon: <FiCheckCircle />, text });

  const sections = useMemo(
    () => [
      {
        id: 'hr',
        routeSlug: 'hr',
        aliases: ['human-resources'],
        navLabel: t(`${k}.hr.navLabel`, 'HR'),
        title: t(`${k}.hr.title`, 'HR'),
        subtitle: t(`${k}.hr.subtitle`, 'Onboard people, not paperwork.'),
        seoTitle: t(`${k}.hr.seoTitle`, 'eSignature Software for HR Onboarding Teams | Nexgn'),
        seoDescription: t(
          `${k}.hr.seoDescription`,
          'Accelerate employee onboarding with reusable HR offer letter, NDA, and policy templates stored directly in your Drive folder.'
        ),
        briefing: {
          summary: t(
            `${k}.hr.briefing.summary`,
            'HR teams use Nexgn to standardize offer letters, employee NDAs, confidentiality covenants, and policy acknowledgements—giving candidates instant zero-account mobile signing while routing signed PDFs directly to Google Drive HR folders.'
          ),
          specs: [
            { label: t(`${k}.hr.spec.useCases`, 'Core Templates'), value: 'Offer Letters · NDAs · Onboarding Packs' },
            { label: t(`${k}.hr.spec.archival`, 'Folder Sync'), value: 'Automated Google Drive BYOS Routing' },
            { label: t(`${k}.hr.spec.seats`, 'Department Cost'), value: 'Up to 15 HR/Hiring Seats at $19/mo' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.hr.problem.title`, 'The Problem & Solution')}>
              <ChatExampleGrid
                messages={[
                  pain('hr', t(`${k}.hr.problem.pain`, 'New hires wait days for offer letters, and chasing signatures buries HR in follow-ups.')),
                  fix('hr', t(`${k}.hr.problem.fix`, 'Send offer letters and onboarding packs in minutes, with automatic reminders until everyone has signed.')),
                ]}
              />
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.hr.highlight.title`, 'Template Highlight')}>
              <ProductBulletList
                items={[
                  t(`${k}.hr.highlight.i1`, 'Offer letters and employment contracts'),
                  t(`${k}.hr.highlight.i2`, 'NDAs and policy acknowledgements'),
                  t(`${k}.hr.highlight.i3`, 'Bulk send to an entire hiring cohort'),
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'sales',
        routeSlug: 'sales',
        aliases: ['sales-teams'],
        navLabel: t(`${k}.sales.navLabel`, 'Sales'),
        title: t(`${k}.sales.title`, 'Sales'),
        subtitle: t(`${k}.sales.subtitle`, 'Close deals while the customer is still excited.'),
        seoTitle: t(`${k}.sales.seoTitle`, 'eSignature Software for Sales & Deal Closing | Nexgn'),
        seoDescription: t(
          `${k}.sales.seoDescription`,
          'Send mobile-ready quotes, MSAs, and enterprise order forms in seconds with real-time signing notifications and automated reminders.'
        ),
        briefing: {
          summary: t(
            `${k}.sales.briefing.summary`,
            'Sales & Revenue teams close MSAs, order forms, and renewals faster because prospects sign from any phone without login prompts while account executives receive instant viewed and completed webhook alerts.'
          ),
          specs: [
            { label: t(`${k}.sales.spec.friction`, 'Buyer Friction'), value: 'Zero Signer Login or App Required' },
            { label: t(`${k}.sales.spec.tracking`, 'Pipeline Visibility'), value: 'Sent -> Viewed -> Signed -> Completed' },
            { label: t(`${k}.sales.spec.overages`, 'Peak Quarter Volume'), value: 'Unlimited Envelopes on Business' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.sales.problem.title`, 'The Problem & Solution')}>
              <ChatExampleGrid
                messages={[
                  pain('sales', t(`${k}.sales.problem.pain`, 'Deals stall when contracts sit in an inbox waiting for a printer or a laptop.')),
                  fix('sales', t(`${k}.sales.problem.fix`, 'Customers sign from any device in seconds, so quotes turn into revenue the same day.')),
                ]}
              />
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.sales.frictionless.title`, 'The Frictionless Signer')}>
              <ProductText>
                {t(`${k}.sales.frictionless.desc`, 'No account, no app, no download. Your customer signs in four taps.')}
              </ProductText>
              <FlowSteps
                steps={[
                  { label: t(`${k}.sales.frictionless.s1`, 'Email'), icon: <FiMail /> },
                  { label: t(`${k}.sales.frictionless.s2`, 'Tap link'), icon: <FiMousePointer /> },
                  { label: t(`${k}.sales.frictionless.s3`, 'Type signature'), icon: <FiEdit3 /> },
                  { label: t(`${k}.sales.frictionless.s4`, 'Complete'), icon: <FiCheckCircle /> },
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'legal',
        routeSlug: 'legal',
        aliases: ['legal-teams'],
        navLabel: t(`${k}.legal.navLabel`, 'Legal'),
        title: t(`${k}.legal.title`, 'Legal'),
        subtitle: t(`${k}.legal.subtitle`, 'Contracts you can defend.'),
        seoTitle: t(`${k}.legal.seoTitle`, 'Defensible eSignatures for Legal Compliance Teams | Nexgn'),
        seoDescription: t(
          `${k}.legal.seoDescription`,
          'Equip legal ops teams with SHA-256 verifiable PDFs, append-only audit logs, RBAC roles, and global eSignature enforceability.'
        ),
        briefing: {
          summary: t(
            `${k}.legal.briefing.summary`,
            'Legal & Compliance teams gain externally verifiable SHA-256 document hashes, explicit signer consent logging, pre-signed GDPR/DPDP Data Processing Addenda, and granular RBAC access controls without six-figure CLM contracts.'
          ),
          specs: [
            { label: t(`${k}.legal.spec.evidence`, 'Forensic Record'), value: 'UTC Time · IPv4/IPv6 · User-Agent · SHA-256' },
            { label: t(`${k}.legal.spec.privacy`, 'Data Governance'), value: 'Zero AI Model Training + Pre-Signed DPA' },
            { label: t(`${k}.legal.spec.laws`, 'Statutory Scope'), value: 'ESIGN · UETA · eIDAS · IT Act 2000 & BSA' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.legal.evidence.title`, 'Evidence Deep Dive')}>
              <ProductText>
                {t(`${k}.legal.evidence.desc`, 'Every electronic signature is backed by an append-only audit record and external SHA-256 document hash.')}
              </ProductText>
              <FeatureCardsGrid
                columns={4}
                items={[
                  { label: t(`${k}.legal.evidence.hash`, 'SHA-256 Cryptographic Hashing'), icon: <FiHash /> },
                  { label: t(`${k}.legal.evidence.time`, 'Timestamps'), icon: <FiClock /> },
                  { label: t(`${k}.legal.evidence.ip`, 'IP & Location'), icon: <FiMapPin /> },
                  { label: t(`${k}.legal.evidence.id`, 'Signer Identity'), icon: <FiUser /> },
                ]}
              />
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.legal.compliance.title`, 'Compliance')}>
              <ProductText>
                {t(`${k}.legal.compliance.desc`, 'Built to meet the e-signature laws where you do business.')}
              </ProductText>
              <FlagList
                items={[
                  { flag: <FlagUS />, label: 'ESIGN / UETA' },
                  { flag: <FlagEU />, label: 'eIDAS' },
                  { flag: <FlagIN />, label: 'IT Act 2000' },
                ]}
              />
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
      title={tr('hero.title', 'By Team')}
      titleAccent={tr('hero.accent', '(Departmental Workflows)')}
      lead={tr('hero.lead', 'The right workflow for every department.')}
      align="center"
      navHeader={tr('nav.header', 'CATEGORIES')}
      sections={sections}
      seoTitle={seoTitle}
      seoDescription={seoDescription}
      seoUrl={pagePath}
    />
  );
};

export default TeamsOverview;