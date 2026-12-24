import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCheckCircle, FiKey, FiShield } from 'react-icons/fi';
import ProductLayout, {
  ProductCta,
  ProductStepList,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import CodeWorkbench from '../../components/developers/CodeWorkbench';
import {
  DevActionRow,
  DevCompactTable,
  DevCopyRow,
} from '../../components/developers/DevDocsBlocks';
import {
  SANDBOX_MAGIC_VALUES,
  SANDBOX_MATRIX_ROWS,
  SANDBOX_SETTINGS_URL,
} from '../../data/developersData';
import styles from './Sandbox.module.css';

const LANGS = ['en', 'es', 'hi'];

const ENV_PROMOTE_SNIPPET = `# .env.staging (Unlimited, watermarked, OTP = "123456")
NEXGN_API_KEY="nxg_test_94f2a8c1e7b0"

# .env.production (Same https://api.nexgn.cloud/v2 base URL)
NEXGN_API_KEY="nxg_live_82d9c4f1a0e3"`;

const Sandbox = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.sandbox.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const sections = useMemo(
    () => [
      {
        id: 'matrix',
        navLabel: tr('s1.nav', 'Sandbox vs Live'),
        title: tr('s1.title', 'Sandbox vs. Live Production'),
        subtitle: tr('s1.subtitle', 'Isolated test traffic at ₹0 with zero envelope quota used.'),
        body: (
          <>
            <ProductText>
              {tr('s1.p1', 'Every Nexgn workspace—including the Free plan—comes with unlimited Sandbox testing. Key prefixes isolate watermarked PDFs and test OTPs automatically.')}
            </ProductText>
            <DevCompactTable
              headers={[tr('s1.th1', 'Capability'), tr('s1.th2', 'Sandbox (nxg_test_)'), tr('s1.th3', 'Live (nxg_live_)')]}
              rows={SANDBOX_MATRIX_ROWS.map((r) => [
                <strong key="c">{r.capability}</strong>,
                r.sandbox,
                r.live,
              ])}
            />
            <DevActionRow
              actions={[
                { label: tr('s1.btnKey', 'Generate Free Sandbox Key'), href: SANDBOX_SETTINGS_URL, primary: true },
                { label: tr('s1.btnTry', 'Try Endpoints in Docs'), to: withLng('/developers/api-reference') },
              ]}
            />
          </>
        ),
      },
      {
        id: 'magic-values',
        navLabel: tr('s2.nav', 'Test Magic Values'),
        title: tr('s2.title', 'Deterministic QA & CI Values'),
        subtitle: tr('s2.subtitle', 'Simulate OTPs, declines, and expiry webhooks automatically.'),
        body: (
          <>
            <ProductSubSection title={tr('s2.checkTitle', 'Quickstart Checklist')}>
              <ProductStepList
                steps={[
                  { step: 'STEP 01', title: tr('s2.step1', 'Generate an nxg_test_ key in Settings → API & Integrations.'), icon: <FiKey /> },
                  { step: 'STEP 02', title: tr('s2.step2', 'Pass deterministic inputs below in your Playwright or Jest suites.'), icon: <FiCheckCircle /> },
                  { step: 'STEP 03', title: tr('s2.step3', 'Swap to nxg_live_ to promote directly to production.'), icon: <FiShield /> },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection title={tr('s2.magicTitle', 'Copyable Magic Inputs')}>
              <div className={styles.magicList}>
                {SANDBOX_MAGIC_VALUES.map((mv) => (
                  <DevCopyRow key={mv.input} value={mv.input} desc={mv.behavior} />
                ))}
              </div>
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'go-live',
        navLabel: tr('s3.nav', 'Promote to Live'),
        title: tr('s3.title', 'Go Live Without Code Changes'),
        subtitle: tr('s3.subtitle', 'One environment variable swap transitions from test to production.'),
        body: (
          <>
            <ProductText>
              {tr('s3.p1Before', 'Sandbox and Production share')}{' '}
              <code className={styles.inlineCode}>https://api.nexgn.cloud/v2</code>.{' '}
              {tr('s3.p1Mid', 'Replace')} <code className={styles.inlineCode}>nxg_test_</code>{' '}
              {tr('s3.p1After', 'with your Business or Enterprise')}{' '}
              <code className={styles.inlineCode}>nxg_live_</code> {tr('s3.p1End', 'key.')}
            </ProductText>
            <div className={styles.codeSpacer}>
              <CodeWorkbench title=".env Swap" language="bash" code={ENV_PROMOTE_SNIPPET} compact />
            </div>
            <ProductCta to={withLng('/developers/api-reference')} icon={<FiArrowRight />}>
              {tr('s3.cta', 'Open API v2 Reference')}
            </ProductCta>
          </>
        ),
      },
    ],
    [currentLng, t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'SANDBOX ENVIRONMENT')}
      title={tr('hero.title', 'Test without spending an envelope.')}
      lead={tr('hero.subtitle', 'Unlimited watermarked agreements, magic test OTP 123456, and synthetic webhook retries—free on every workspace.')}
      align="center"
      navHeader={tr('nav.header', 'SANDBOX')}
      sections={sections}
      seoTitle={tr('seo.title', 'Free Unlimited Developer Sandbox | Nexgn Developers')}
      seoDescription={tr(
        'seo.description',
        'Build and test unlimited watermarked eSignature flows with nxg_test_ keys, magic OTP 123456, and synthetic webhook simulation.'
      )}
      seoKeywords={tr('seo.keywords', 'free eSignature sandbox, nxg_test API key, webhook failure simulator, eSignature CI/CD test OTP')}
      seoUrl="/developers/sandbox"
    />
  );
};

export default Sandbox;
