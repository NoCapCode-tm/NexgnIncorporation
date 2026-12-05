import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiArrowRight,
  FiCode,
  FiHardDrive,
  FiLayout,
  FiSend,
  FiShield,
  FiZap,
} from 'react-icons/fi';
import ProductLayout, {
  FlowSteps,
  ProductCta,
  ProductDarkBanner,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import CodeWorkbench from '../../components/developers/CodeWorkbench';
import LiveStatusPill from '../../components/developers/LiveStatusPill';
import {
  DevActionRow,
  DevCompactTable,
  DevInfoCards,
} from '../../components/developers/DevDocsBlocks';
import {
  HUB_HERO_WORKBENCH,
  PLAN_ACCESS_ROWS,
  POSTMAN_WORKSPACE_URL,
  SANDBOX_SETTINGS_URL,
} from '../../data/developersData';
import styles from './DevPortal.module.css';

const LANGS = ['en', 'es', 'hi'];

const DevPortal = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.hub.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const [testMode, setTestMode] = useState(true);
  const workbench = useMemo(() => HUB_HERO_WORKBENCH(testMode), [testMode]);

  const sections = useMemo(
    () => [
      {
        id: 'quickstart',
        navLabel: 'Quickstart',
        title: 'REST API v2 Quickstart',
        subtitle: 'From zero to a sealed agreement in 3 calls.',
        body: (
          <>
            <ProductText>
              Authenticate over TLS 1.3 using <code className={styles.monoCode}>nxg_test_</code>{' '}
              for free unlimited Sandbox testing or <code className={styles.monoCode}>nxg_live_</code>{' '}
              for production workspaces.
            </ProductText>

            <ProductSubSection noBorder>
              <CodeWorkbench
                tabs={workbench.tabs}
                showTestToggle
                testMode={testMode}
                onTestToggle={setTestMode}
                responseJson={workbench.responseJson}
                responseLabel={`201 Created · ${testMode ? 'Sandbox' : 'Production'}`}
                defaultResponseOpen={false}
                compact
              />
            </ProductSubSection>

            <ProductSubSection title="3-Step Integration Flow">
              <FlowSteps
                steps={[
                  { label: 'POST /v2/agreements', icon: <FiCode /> },
                  { label: 'Embed or Dispatch', icon: <FiSend /> },
                  { label: 'Webhook: agreement.completed', icon: <FiZap /> },
                ]}
              />
              <DevActionRow
                actions={[
                  { label: 'Read API Reference', to: withLng('/developers/api-reference'), primary: true },
                  { label: 'Launch Free Sandbox', to: withLng('/developers/sandbox') },
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'capabilities',
        navLabel: 'Core Platform',
        title: 'Core Developer Capabilities',
        subtitle: 'Built-in primitives with zero enterprise API gatekeeping.',
        body: (
          <>
            <DevInfoCards
              columns={2}
              cards={[
                {
                  badges: ['OPENAPI 3.1'],
                  title: 'REST API v2',
                  desc: 'Clean JSON endpoints, Idempotency-Key retries, and resolution-independent PDF coordinates.',
                  linkLabel: 'API Reference',
                  to: withLng('/developers/api-reference'),
                },
                {
                  badges: ['@nexgn/react'],
                  title: 'Embedded Signing',
                  desc: 'Keep signers inside your own portal with 15-minute origin-locked tokens.',
                  linkLabel: 'Interactive Demo',
                  to: withLng('/developers/embedded'),
                },
                {
                  badges: ['HMAC-SHA256'],
                  title: 'Real-Time Webhooks',
                  desc: 'Signed HTTP notifications for view, sign, completion, and VaultLink archival events.',
                  linkLabel: 'Webhook Guide',
                  to: withLng('/developers/webhooks'),
                },
                {
                  badges: ['BYOS'],
                  title: 'VaultLink Storage',
                  desc: 'Archive executed PDFs and SHA-256 Audit Certificates straight to customer Google Drive.',
                  linkLabel: 'Storage Docs',
                  to: withLng('/products/cloud-storage'),
                },
              ]}
            />
            <ProductDarkBanner icon={<FiShield />}>
              All completed envelopes carry AES-256-GCM encryption at rest and immutable SHA-256 Audit Certificates.
            </ProductDarkBanner>
          </>
        ),
      },
      {
        id: 'rate-limits',
        navLabel: 'Rate Limits & Plans',
        title: 'Rate Limits & Access',
        subtitle: 'Predictable limits from free Sandbox up to high-volume Enterprise.',
        body: (
          <>
            <ProductText>
              Sandbox mode is completely free and unlimited on every workspace tier. Production keys are unlocked natively on Business without sales minimums.
            </ProductText>
            <DevCompactTable
              headers={['Capability', 'Free Sandbox (₹0)', 'Business (₹1,900/mo)', 'Enterprise']}
              rows={PLAN_ACCESS_ROWS.map((r) => [
                <strong key="c">{r.capability}</strong>,
                r.free,
                <strong key="b">{r.business}</strong>,
                r.custom,
              ])}
            />
          </>
        ),
      },
      {
        id: 'ecosystem',
        navLabel: 'SDKs, Sandbox & Status',
        title: 'Ecosystem & Developer Support',
        subtitle: 'SDKs, Postman collections, and direct engineering help.',
        body: (
          <>
            <div className={styles.statusRow}>
              <LiveStatusPill />
            </div>

            <DevInfoCards
              columns={3}
              cards={[
                {
                  badges: ['NPM'],
                  title: 'Official SDKs',
                  desc: 'TypeScript-native @nexgn/node and @nexgn/react packages.',
                  linkLabel: 'Explore SDKs',
                  to: withLng('/developers/sdks'),
                },
                {
                  badges: ['POSTMAN'],
                  title: 'Public Workspace',
                  desc: 'Fork pre-configured v2 requests and Sandbox variables.',
                  linkLabel: 'Open Postman',
                  href: POSTMAN_WORKSPACE_URL,
                },
                {
                  badges: ['SANDBOX'],
                  title: 'Generate Test Key',
                  desc: 'Mint an nxg_test_ token in Settings → API & Integrations.',
                  linkLabel: 'Open Settings',
                  href: SANDBOX_SETTINGS_URL,
                },
              ]}
            />

            <ProductCta to={withLng('/developers/community')} icon={<FiArrowRight />}>
              Explore Starter Kits &amp; Developer Community
            </ProductCta>
          </>
        ),
      },
    ],
    [workbench, testMode, currentLng]
  );

  return (
    <ProductLayout
      eyebrow="DEVELOPERS · API v2"
      title={tr('hero.title', 'Agreement infrastructure for developers.')}
      lead={tr(
        'hero.subtitle',
        'Embed legally binding eSignatures, Audit Certificates, and VaultLink storage into your app in minutes.'
      )}
      align="center"
      navHeader="DEVELOPERS"
      sections={sections}
      seoTitle={tr('seo.title', 'Developers Hub — eSignature REST API v2 & SDKs | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Embed legally binding eSignatures, multi-PDF routing, SHA-256 Audit Certificates, and VaultLink cloud storage into your app.'
      )}
      seoKeywords="Nexgn API v2, OpenAPI 3.1 eSignature, Node.js SDK, React embedded signing, free eSignature sandbox"
      seoUrl="/developers"
    />
  );
};

export default DevPortal;
