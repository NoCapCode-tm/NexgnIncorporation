import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { FiClock, FiGlobe, FiHash, FiKey, FiMail, FiMonitor, FiShield } from 'react-icons/fi';
import useCurrentPath from '../../hooks/useCurrentPath';
import ProductLayout, {
  ProductText,
  ProductSubSection,
  FeatureCardsGrid,
  FlagList,
  ProductStepList,
} from '../../components/products/ProductLayout';
import { FlagUS, FlagEU, FlagIN } from '../../components/products/Flags';

/**
 * Trust & Evidence hub. One page, two sections:
 *   /products/audit-trail        -> Audit Trail & Evidence
 *   /products/identity-assurance -> Signer Identity Assurance
 * AuditTrail.jsx and Identity.jsx both re-export this; ProductLayout scrolls to the section.
 */
const TrustOverview = () => {
  const { t } = useTranslation();
  const pagePath = useCurrentPath('/products/audit-trail');
  const tr = (key, fallback) => t(`products.trustEvidence.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Trust, Audit Trail & Evidence | Nexgn');
  const seoDescription = tr(
    'seo.description',
    'Every Nexgn agreement carries an Audit Certificate with an externally verifiable SHA-256 document hash and tiered signer identity checks, built for Enterprise IT, Legal Ops and Compliance teams.'
  );

  const sections = useMemo(
    () => [
      {
        id: 'audit-trail',
        routeSlug: 'audit-trail',
        aliases: ['audit', 'evidence', 'audit-trails'],
        navLabel: t('products.trustEvidence.audit.navLabel', 'Audit Trail & Evidence'),
        title: t('products.trustEvidence.audit.title', 'Audit Trail & Evidence'),
        subtitle: t(
          'products.trustEvidence.audit.subtitle',
          'Every agreement leaves an irrefutable trail.'
        ),
        seoTitle: t('products.trustEvidence.audit.seoTitle', 'SHA-256 Hash Verifiable eSignature Audit Trail | Nexgn'),
        seoDescription: t(
          'products.trustEvidence.audit.seoDescription',
          'Capture UTC timestamps, IPv4/IPv6 logs, User-Agent history, and externally verifiable SHA-256 document hashes in electronic signature Audit Certificates.'
        ),
        briefing: {
          summary: t(
            'products.trustEvidence.audit.briefing.summary',
            'Every executed Nexgn agreement provides a Certificate of Completion capturing UTC timestamps, signer IPv4/IPv6 network telemetry, browser User-Agent context, explicit consent records, and an external SHA-256 checksum (rather than an embedded PDF PKI signature).'
          ),
          specs: [
            { label: t('products.trustEvidence.audit.spec.hash', 'Integrity Algorithm'), value: 'Deterministic SHA-256 Digest' },
            { label: t('products.trustEvidence.audit.spec.events', 'Tracked Lifecycle'), value: 'Created · Sent · Viewed · Consented · Signed · Completed' },
            { label: t('products.trustEvidence.audit.spec.plans', 'Plan Coverage'), value: 'Included on Free, Starter & Business' },
          ],
        },
        body: (
          <>
            <ProductSubSection
              title={t('products.trustEvidence.audit.certificate.title', 'The Certificate Breakdown')}
            >
              <ProductText>
                {t(
                  'products.trustEvidence.audit.certificate.desc',
                  'Every completed agreement provides a Certificate of Completion recording who signed, from where, on which device, and the PDF’s SHA-256 document hash so you can verify file integrity externally.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={4}
                items={[
                  {
                    label: t('products.trustEvidence.audit.certificate.hash', 'External SHA-256 Hash Check'),
                    icon: <FiHash />,
                  },
                  {
                    label: t('products.trustEvidence.audit.certificate.ip', 'Signer IPv4/IPv6 Telemetry'),
                    icon: <FiGlobe />,
                  },
                  {
                    label: t('products.trustEvidence.audit.certificate.time', 'Precise UTC Timestamps'),
                    icon: <FiClock />,
                  },
                  {
                    label: t('products.trustEvidence.audit.certificate.device', 'Browser/Device User-Agent'),
                    icon: <FiMonitor />,
                  },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection
              title={t('products.trustEvidence.audit.legality.title', 'Global Legality')}
            >
              <ProductText>
                {t(
                  'products.trustEvidence.audit.legality.desc',
                  'Nexgn signatures are built to align with the major e-signature laws in the US, the EU and India.'
                )}
              </ProductText>
              <FlagList
                items={[
                  { label: t('products.trustEvidence.audit.legality.us', 'ESIGN (US)'), flag: <FlagUS /> },
                  { label: t('products.trustEvidence.audit.legality.eu', 'eIDAS (EU)'), flag: <FlagEU /> },
                  {
                    label: t('products.trustEvidence.audit.legality.in', 'IT Act 2000 (India)'),
                    flag: <FlagIN />,
                  },
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'identity-assurance',
        routeSlug: 'identity-assurance',
        aliases: ['identity', 'signer-identity'],
        navLabel: t('products.trustEvidence.identity.navLabel', 'Signer Identity Assurance'),
        title: t('products.trustEvidence.identity.title', 'Signer Identity Assurance'),
        subtitle: t(
          'products.trustEvidence.identity.subtitle',
          'Match signer verification strength to contract risk.'
        ),
        seoTitle: t('products.trustEvidence.identity.seoTitle', 'Signer Identity & OTP Verification Tiers | Nexgn'),
        seoDescription: t(
          'products.trustEvidence.identity.seoDescription',
          'Verify contract signers with email links, SMS/OTP verification, and enterprise identity controls aligned with global electronic signature laws.'
        ),
        briefing: {
          summary: t(
            'products.trustEvidence.identity.briefing.summary',
            'Signer Identity Assurance scales verification strength cleanly by risk profile—combining single-use tokenized email links on every envelope with SMS OTP checks on Business and enterprise verification tokens without storing raw government IDs.'
          ),
          specs: [
            { label: t('products.trustEvidence.identity.spec.base', 'Base Assurance'), value: 'Single-Use Tokenized Email Link' },
            { label: t('products.trustEvidence.identity.spec.otp', 'Step-Up OTP'), value: 'SMS / OTP on Business Plan' },
            { label: t('products.trustEvidence.identity.spec.storage', 'PII Minimization'), value: 'Token Proof Only (No Raw ID Hoarding)' },
          ],
        },
        body: (
          <>
            <ProductSubSection
              title={t('products.trustEvidence.identity.tiers.title', 'Tiered Trust')}
            >
              <ProductText>
                {t(
                  'products.trustEvidence.identity.tiers.desc',
                  'Match the level of verification to the risk of the contract. Every signer starts with a secure email link; add OTP or SMS checks, or government ID verification for Enterprise agreements.'
                )}
              </ProductText>
              <ProductStepList
                steps={[
                  {
                    step: t('products.trustEvidence.identity.tiers.base', 'BASE'),
                    title: t(
                      'products.trustEvidence.identity.tiers.baseTitle',
                      'Secure Email Link (Standard)'
                    ),
                    icon: <FiMail />,
                  },
                  {
                    step: t('products.trustEvidence.identity.tiers.middle', 'MIDDLE'),
                    title: t('products.trustEvidence.identity.tiers.middleTitle', 'OTP / SMS Verification'),
                    icon: <FiKey />,
                  },
                  {
                    step: t('products.trustEvidence.identity.tiers.top', 'TOP'),
                    title: t(
                      'products.trustEvidence.identity.tiers.topTitle',
                      'Government ID / DigiLocker Verification (For Enterprise)'
                    ),
                    icon: <FiShield />,
                  },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection
              title={t('products.trustEvidence.identity.privacy.title', 'Privacy Commitment')}
            >
              <ProductText>
                {t(
                  'products.trustEvidence.identity.privacy.desc',
                  'Nexgn does not store sensitive government IDs in plain text—we only store the cryptographic verification token. You get proof that a signer was verified, without holding a copy of their ID.'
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
      eyebrow={tr('hero.eyebrow', 'PRODUCT')}
      title={tr('hero.title', 'Trust & Evidence')}
      lead={tr(
        'hero.lead',
        'Cryptographic SHA-256 audit trails and tiered signer verification engineered for enterprise IT, legal ops, and compliance teams.'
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

export default TrustOverview;