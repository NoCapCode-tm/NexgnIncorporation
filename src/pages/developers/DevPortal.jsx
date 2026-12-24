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
        navLabel: tr('s1.nav', 'Quickstart'),
        title: tr('s1.title', 'REST API v2 Quickstart'),
        subtitle: tr('s1.subtitle', 'From zero to a sealed agreement in 3 calls.'),
        body: (
          <>
            <ProductText>
              {tr('s1.p1Before', 'Authenticate over TLS 1.3 using')}{' '}
              <code className={styles.monoCode}>nxg_test_</code>{' '}
              {tr('s1.p1Mid', 'for free unlimited Sandbox testing or')}{' '}
              <code className={styles.monoCode}>nxg_live_</code>{' '}
              {tr('s1.p1After', 'for production workspaces.')}
            </ProductText>

            <ProductSubSection noBorder>
              <CodeWorkbench
                tabs={workbench.tabs}
                showTestToggle
                testMode={testMode}
                onTestToggle={setTestMode}
                responseJson={workbench.responseJson}
                responseLabel={`201 Created · ${testMode ? tr('s1.sandboxTag', 'Sandbox') : tr('s1.prodTag', 'Production')}`}
                defaultResponseOpen={false}
                compact
              />
            </ProductSubSection>

            <ProductSubSection title={tr('s1.flowTitle', '3-Step Integration Flow')}>
              <FlowSteps
                steps={[
                  { label: 'POST /v2/agreements', icon: <FiCode /> },
                  { label: tr('s1.step2', 'Embed or Dispatch'), icon: <FiSend /> },
                  { label: 'Webhook: agreement.completed', icon: <FiZap /> },
                ]}
              />
              <DevActionRow
                actions={[
                  { label: tr('s1.btnRef', 'Read API Reference'), to: withLng('/developers/api-reference'), primary: true },
                  { label: tr('s1.btnSandbox', 'Launch Free Sandbox'), to: withLng('/developers/sandbox') },
                  { label: tr('s1.btnLlms', 'AI Agent Markdown Spec'), href: '/llms/api-and-webhooks.md' },
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'capabilities',
        navLabel: tr('s2.nav', 'Core Platform'),
        title: tr('s2.title', 'Core Developer Capabilities'),
        subtitle: tr('s2.subtitle', 'Built-in primitives with zero enterprise API gatekeeping.'),
        body: (
          <>
            <DevInfoCards
              columns={2}
              cards={[
                {
                  badges: ['OPENAPI 3.1'],
                  title: tr('s2.c1.title', 'REST API v2'),
                  desc: tr('s2.c1.desc', 'Clean JSON endpoints, Idempotency-Key retries, and resolution-independent PDF coordinates.'),
                  linkLabel: tr('s2.c1.cta', 'API Reference'),
                  to: withLng('/developers/api-reference'),
                },
                {
                  badges: ['@nexgn/react'],
                  title: tr('s2.c2.title', 'Embedded Signing'),
                  desc: tr('s2.c2.desc', 'Keep signers inside your own portal with 15-minute origin-locked tokens.'),
                  linkLabel: tr('s2.c2.cta', 'Interactive Demo'),
                  to: withLng('/developers/embedded'),
                },
                {
                  badges: ['HMAC-SHA256'],
                  title: tr('s2.c3.title', 'Real-Time Webhooks'),
                  desc: tr('s2.c3.desc', 'Signed HTTP notifications for view, sign, completion, and VaultLink archival events.'),
                  linkLabel: tr('s2.c3.cta', 'Webhook Guide'),
                  to: withLng('/developers/webhooks'),
                },
                {
                  badges: ['BYOS'],
                  title: tr('s2.c4.title', 'VaultLink Storage'),
                  desc: tr('s2.c4.desc', 'Archive executed PDFs and SHA-256 Audit Certificates straight to customer Google Drive.'),
                  linkLabel: tr('s2.c4.cta', 'Storage Docs'),
                  to: withLng('/products/cloud-storage'),
                },
              ]}
            />
            <ProductDarkBanner icon={<FiShield />}>
              {tr('s2.banner', 'All completed envelopes carry AES-256-GCM encryption at rest and immutable SHA-256 Audit Certificates.')}
            </ProductDarkBanner>
          </>
        ),
      },
      {
        id: 'rate-limits',
        navLabel: tr('s3.nav', 'Rate Limits & Plans'),
        title: tr('s3.title', 'Rate Limits & Access'),
        subtitle: tr('s3.subtitle', 'Predictable limits from free Sandbox up to high-volume Enterprise.'),
        body: (
          <>
            <ProductText>
              {tr('s3.p1', 'Sandbox mode is completely free and unlimited on every workspace tier. Production keys are unlocked natively on Business without sales minimums.')}
            </ProductText>
            <DevCompactTable
              headers={[
                tr('s3.th1', 'Capability'),
                tr('s3.th2', 'Free Sandbox (₹0)'),
                tr('s3.th3', 'Business (₹1,900/mo)'),
                tr('s3.th4', 'Enterprise'),
              ]}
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
        navLabel: tr('s4.nav', 'SDKs, Sandbox & Status'),
        title: tr('s4.title', 'Ecosystem & Developer Support'),
        subtitle: tr('s4.subtitle', 'SDKs, Postman collections, and direct engineering help.'),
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
                  title: tr('s4.c1.title', 'Official SDKs'),
                  desc: tr('s4.c1.desc', 'TypeScript-native @nexgn/node and @nexgn/react packages.'),
                  linkLabel: tr('s4.c1.cta', 'Explore SDKs'),
                  to: withLng('/developers/sdks'),
                },
                {
                  badges: ['POSTMAN'],
                  title: tr('s4.c2.title', 'Public Workspace'),
                  desc: tr('s4.c2.desc', 'Fork pre-configured v2 requests and Sandbox variables.'),
                  linkLabel: tr('s4.c2.cta', 'Open Postman'),
                  href: POSTMAN_WORKSPACE_URL,
                },
                {
                  badges: ['SANDBOX'],
                  title: tr('s4.c3.title', 'Generate Test Key'),
                  desc: tr('s4.c3.desc', 'Mint an nxg_test_ token in Settings → API & Integrations.'),
                  linkLabel: tr('s4.c3.cta', 'Open Settings'),
                  href: SANDBOX_SETTINGS_URL,
                },
              ]}
            />

            <ProductCta to={withLng('/developers/community')} icon={<FiArrowRight />}>
              {tr('s4.cta', 'Explore Starter Kits & Developer Community')}
            </ProductCta>
          </>
        ),
      },
    ],
    [workbench, testMode, currentLng, t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'DEVELOPERS · API v2')}
      title={tr('hero.title', 'Agreement infrastructure for developers.')}
      lead={tr(
        'hero.subtitle',
        'Embed legally binding eSignatures, Audit Certificates, and VaultLink storage into your app in minutes.'
      )}
      align="center"
      navHeader={tr('nav.header', 'DEVELOPERS')}
      sections={sections}
      seoTitle={tr('seo.title', 'Developers Hub — eSignature REST API v2 & SDKs | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Embed legally binding eSignatures, multi-PDF routing, SHA-256 Audit Certificates, and VaultLink cloud storage into your app.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn API v2, OpenAPI 3.1 eSignature, Node.js SDK, React embedded signing, free eSignature sandbox')}
      seoUrl="/developers"
    />
  );
};

export default DevPortal;
