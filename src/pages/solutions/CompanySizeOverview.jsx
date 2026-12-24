import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiSend,
  FiUser,
  FiEye,
  FiEdit3,
  FiKey,
  FiCode,
  FiLock,
  FiFileText,
  FiHeadphones,
} from 'react-icons/fi';
import useCurrentPath from '../../hooks/useCurrentPath';
import ProductLayout, {
  ProductText,
  ProductSubSection,
  WidgetPillsGrid,
  FeatureCardsGrid,
  ProductCta,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

/**
 * Solutions > By Company Size hub. One page, three sections:
 *   /solutions/individuals   /solutions/smb   /solutions/enterprise
 */
const CompanySizeOverview = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const pagePath = useCurrentPath('/solutions/individuals');
  const k = 'solutions.size';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Nexgn by Company Size: Solo to Enterprise');
  const seoDescription = tr(
    'seo.description',
    'From a free tier for freelancers to team workspaces for SMBs and security controls for enterprise, find the Nexgn plan that fits your size.'
  );

  const sections = useMemo(
    () => [
      {
        id: 'individuals',
        routeSlug: 'individuals',
        aliases: ['freelancers'],
        navLabel: t(`${k}.individuals.navLabel`, 'Individuals & Freelancers'),
        title: t(`${k}.individuals.title`, 'Individuals & Freelancers'),
        subtitle: t(
          `${k}.individuals.subtitle`,
          'Look professional, stay legally protected, and never pay a dime until you scale.'
        ),
        seoTitle: t(`${k}.individuals.seoTitle`, 'Free eSignatures for Individuals & Freelancers | Nexgn'),
        seoDescription: t(
          `${k}.individuals.seoDescription`,
          'Send up to 19 monthly agreements free on Nexgn—compliant client NDAs, freelance contracts, and Google Drive storage at zero cost.'
        ),
        briefing: {
          summary: t(
            `${k}.individuals.briefing.summary`,
            'Independent consultants, creators, and freelancers use Nexgn Free ($0 / ₹0 forever) to send 19 legally binding contracts per month with full SHA-256 Audit Certificates and direct Google Drive archiving.'
          ),
          specs: [
            { label: t(`${k}.individuals.spec.cost`, 'Monthly Price'), value: '$0 / ₹0 (No Credit Card Required)' },
            { label: t(`${k}.individuals.spec.quota`, 'Included Volume'), value: '19 Envelopes / Month + Audit Certificates' },
            { label: t(`${k}.individuals.spec.storage`, 'Cloud Backup'), value: 'Google Drive BYOS Sync Included' },
          ],
        },
        body: (
          <ProductSubSection title={t(`${k}.individuals.free.title`, 'Free Tier')}>
            <ProductText>
              {t(`${k}.individuals.free.desc`, 'Speed and zero cost. Send your first agreements today on the Free Tier.')}
            </ProductText>
            <WidgetPillsGrid
              widgets={[{ label: t(`${k}.individuals.free.pill`, '19 envelopes/mo'), icon: <FiSend /> }]}
            />
          </ProductSubSection>
        ),
      },
      {
        id: 'smb',
        routeSlug: 'smb',
        aliases: ['small-business', 'smbs'],
        navLabel: t(`${k}.smb.navLabel`, 'Small & Medium Businesses (SMBs)'),
        title: t(`${k}.smb.title`, 'Small & Medium Businesses (SMBs)'),
        subtitle: t(
          `${k}.smb.subtitle`,
          'Get your entire team off local hard drives and into one unified, secure agreement workspace.'
        ),
        seoTitle: t(`${k}.smb.seoTitle`, 'eSignature Platform for Small Businesses (SMBs) | Nexgn'),
        seoDescription: t(
          `${k}.smb.seoDescription`,
          'Give growing SMB teams shared templates, 5 to 15 seats, scheduled sends, and Google Drive BYOS starting at $9/mo (₹900/mo).'
        ),
        briefing: {
          summary: t(
            `${k}.smb.briefing.summary`,
            'Small and medium businesses replace fragmented PDFs and expensive per-seat licenses with centralized templates, 5–15 seats, scheduled sends, and flat predictable Starter ($9/₹900) or Business ($19/₹1,900) plans.'
          ),
          specs: [
            { label: t(`${k}.smb.spec.starter`, 'Starter Tier'), value: '5 Seats · 49 Envelopes · 10 GB Vault ($9 / ₹900)' },
            { label: t(`${k}.smb.spec.business`, 'Business Tier'), value: '15 Seats · Unlimited · 50 GB Vault ($19 / ₹1,900)' },
            { label: t(`${k}.smb.spec.features`, 'Shared Assets'), value: 'Reusable Templates · Contact Directory · Reminders' },
          ],
        },
        body: (
          <ProductSubSection title={t(`${k}.smb.starter.title`, 'Starter Plan')}>
            <ProductText>
              {t(
                `${k}.smb.starter.desc`,
                'The Starter Plan centralizes your team’s agreements in one Team Workspace, with Sub-Admin roles to share the work and Contact Books to send faster.'
              )}
            </ProductText>
            <WidgetPillsGrid
              widgets={[
                { label: t(`${k}.smb.starter.w1`, 'Team Workspaces'), icon: <FiUser /> },
                { label: t(`${k}.smb.starter.w2`, 'Sub-Admin roles'), icon: <FiEye /> },
                { label: t(`${k}.smb.starter.w3`, 'Contact Books'), icon: <FiEdit3 /> },
              ]}
            />
          </ProductSubSection>
        ),
      },
      {
        id: 'enterprise',
        routeSlug: 'enterprise',
        aliases: [],
        navLabel: t(`${k}.enterprise.navLabel`, 'Enterprise'),
        title: t(`${k}.enterprise.title`, 'Enterprise'),
        subtitle: t(
          `${k}.enterprise.subtitle`,
          'Dedicated RBAC governance, API webhooks, and unlimited envelopes built for high-trust teams.'
        ),
        seoTitle: t(`${k}.enterprise.seoTitle`, 'Enterprise eSignature Governance & Security | Nexgn'),
        seoDescription: t(
          `${k}.enterprise.seoDescription`,
          'Scale enterprise eSignatures globally with unlimited envelopes, 15 seats, RBAC roles, HMAC webhooks, custom S3/Drive storage, and SLA options.'
        ),
        briefing: {
          summary: t(
            `${k}.enterprise.briefing.summary`,
            'High-trust organizations run unlimited signing workflows protected by RFC 6238 TOTP 2FA, granular Sub-Admin RBAC, HMAC-SHA256 webhooks, pre-signed GDPR/DPDP DPAs, and custom SLA capacity options.'
          ),
          specs: [
            { label: t(`${k}.enterprise.spec.governance`, 'Security Controls'), value: 'TOTP 2FA · RBAC · Activity Audit Logs' },
            { label: t(`${k}.enterprise.spec.ai`, 'AI Governance'), value: 'Zero Model Training + Global Admin Opt-Out' },
            { label: t(`${k}.enterprise.spec.infra`, 'Infra Compliance'), value: 'ISO 27001 & SOC 2 Type II Underlying Cloud' },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t(`${k}.enterprise.security.title`, 'Security, Identity, and Control')}>
              <ProductText>
                {t(
                  `${k}.enterprise.security.desc`,
                  'The Business Plan gives enterprise teams the controls their security reviews ask for.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={4}
                items={[
                  { label: t(`${k}.enterprise.security.totp`, 'TOTP Two-Factor Authentication'), icon: <FiKey /> },
                  { label: t(`${k}.enterprise.security.api`, 'API access'), icon: <FiCode /> },
                  { label: t(`${k}.enterprise.security.sso`, 'SSO integrations (upcoming)'), icon: <FiLock /> },
                  { label: t(`${k}.enterprise.security.logs`, 'Advanced Audit Logs'), icon: <FiFileText /> },
                ]}
              />
            </ProductSubSection>
            <ProductSubSection title={t(`${k}.enterprise.business.title`, 'Business Plan')}>
              <ProductText>
                {t(
                  `${k}.enterprise.business.desc`,
                  'Talk to our team about the Business Plan for your organization.'
                )}
              </ProductText>
              <ProductCta to={`/${currentLng}/contact`} icon={<FiHeadphones />}>
                {t(`${k}.enterprise.business.cta`, 'Talk to Sales')}
              </ProductCta>
            </ProductSubSection>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'SOLUTIONS')}
      title={tr('hero.title', 'By Company Size')}
      lead={tr(
        'hero.lead',
        'Scalable eSignature and contract automation plans built for solo freelancers, fast-moving SMBs, and global enterprises.'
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

export default CompanySizeOverview;