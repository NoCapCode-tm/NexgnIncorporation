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
        navLabel: 'Sandbox vs Live',
        title: 'Sandbox vs. Live Production',
        subtitle: 'Isolated test traffic at ₹0 with zero envelope quota used.',
        body: (
          <>
            <ProductText>
              Every Nexgn workspace—including the Free plan—comes with unlimited Sandbox testing. Key prefixes isolate watermarked PDFs and test OTPs automatically.
            </ProductText>
            <DevCompactTable
              headers={['Capability', 'Sandbox (nxg_test_)', 'Live (nxg_live_)']}
              rows={SANDBOX_MATRIX_ROWS.map((r) => [
                <strong key="c">{r.capability}</strong>,
                r.sandbox,
                r.live,
              ])}
            />
            <DevActionRow
              actions={[
                { label: 'Generate Free Sandbox Key', href: SANDBOX_SETTINGS_URL, primary: true },
                { label: 'Try Endpoints in Docs', to: withLng('/developers/api-reference') },
              ]}
            />
          </>
        ),
      },
      {
        id: 'magic-values',
        navLabel: 'Test Magic Values',
        title: 'Deterministic QA & CI Values',
        subtitle: 'Simulate OTPs, declines, and expiry webhooks automatically.',
        body: (
          <>
            <ProductSubSection title="Quickstart Checklist">
              <ProductStepList
                steps={[
                  { step: 'STEP 01', title: 'Generate an nxg_test_ key in Settings → API & Integrations.', icon: <FiKey /> },
                  { step: 'STEP 02', title: 'Pass deterministic inputs below in your Playwright or Jest suites.', icon: <FiCheckCircle /> },
                  { step: 'STEP 03', title: 'Swap to nxg_live_ to promote directly to production.', icon: <FiShield /> },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection title="Copyable Magic Inputs">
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
        navLabel: 'Promote to Live',
        title: 'Go Live Without Code Changes',
        subtitle: 'One environment variable swap transitions from test to production.',
        body: (
          <>
            <ProductText>
              Sandbox and Production share <code className={styles.inlineCode}>https://api.nexgn.cloud/v2</code>. Replace <code className={styles.inlineCode}>nxg_test_</code> with your Business or Enterprise <code className={styles.inlineCode}>nxg_live_</code> key.
            </ProductText>
            <div className={styles.codeSpacer}>
              <CodeWorkbench title=".env Swap" language="bash" code={ENV_PROMOTE_SNIPPET} compact />
            </div>
            <ProductCta to={withLng('/developers/api-reference')} icon={<FiArrowRight />}>
              Open API v2 Reference
            </ProductCta>
          </>
        ),
      },
    ],
    [currentLng]
  );

  return (
    <ProductLayout
      eyebrow="SANDBOX ENVIRONMENT"
      title={tr('hero.title', 'Test without spending an envelope.')}
      lead="Unlimited watermarked agreements, magic test OTP 123456, and synthetic webhook retries—free on every workspace."
      align="center"
      navHeader="SANDBOX"
      sections={sections}
      seoTitle={tr('seo.title', 'Free Unlimited Developer Sandbox | Nexgn Developers')}
      seoDescription={tr(
        'seo.description',
        'Build and test unlimited watermarked eSignature flows with nxg_test_ keys, magic OTP 123456, and synthetic webhook simulation.'
      )}
      seoKeywords="free eSignature sandbox, nxg_test API key, webhook failure simulator, eSignature CI/CD test OTP"
      seoUrl="/developers/sandbox"
    />
  );
};

export default Sandbox;
