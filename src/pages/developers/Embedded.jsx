import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiCode,
  FiKey,
  FiLayout,
  FiLock,
  FiShield,
} from 'react-icons/fi';
import ProductLayout, {
  FeatureCardsGrid,
  FlowSteps,
  ProductCta,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import CodeWorkbench from '../../components/developers/CodeWorkbench';
import InteractiveEmbeddedDemo from '../../components/developers/InteractiveEmbeddedDemo';
import { DevActionRow } from '../../components/developers/DevDocsBlocks';

const LANGS = ['en', 'es', 'hi'];

const EMBEDDED_TABS = [
  {
    id: 'react',
    label: 'React',
    language: 'tsx',
    code: `import { NexgnSigner } from '@nexgn/react';

export function OnboardingContract({ signingToken }: { signingToken: string }) {
  return (
    <NexgnSigner
      token={signingToken}
      theme="light"
      accentColor="#2563EB"
      onSigned={(e) => console.log('Signed:', e.agreementId)}
      onDeclined={(e) => console.warn('Declined:', e.reason)}
    />
  );
}`,
  },
  {
    id: 'vanilla',
    label: 'Vanilla JS / iframe',
    language: 'javascript',
    code: `const iframe = document.createElement('iframe');
iframe.src = \`https://sign.nexgn.cloud/embed/\${signingToken}\`;
iframe.style.cssText = 'width:100%;height:700px;border:0;border-radius:12px;';

window.addEventListener('message', (e) => {
  if (e.origin === 'https://sign.nexgn.cloud' && e.data?.type === 'nexgn:signed') {
    window.location.href = \`/onboarding/complete?doc=\${e.data.agreementId}\`;
  }
});
document.getElementById('contract-slot').appendChild(iframe);`,
  },
  {
    id: 'backend',
    label: 'Backend Token Mint',
    language: 'javascript',
    code: `import { Nexgn } from '@nexgn/node';

const nexgn = new Nexgn(process.env.NEXGN_API_KEY);
const session = await nexgn.embedded.createSession({
  agreementId: 'agr_01JH7K9X2P8M4Q',
  signerEmail: 'priya@acme.io',
  allowedOrigin: 'https://app.acme.io',
});
// -> { signingToken, expiresInSeconds: 900 }`,
  },
];

const Embedded = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.embedded.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const sections = useMemo(
    () => [
      {
        id: 'flow',
        navLabel: tr('s1.nav', 'Signing Flow'),
        title: tr('s1.title', '4-Step Sequence'),
        subtitle: tr('s1.subtitle', 'Keep users inside your app from onboarding to signature.'),
        body: (
          <>
            <ProductText>
              {tr('s1.p1Before', 'Set')} <code>deliveryMode: &quot;embedded&quot;</code>{' '}
              {tr('s1.p1After', 'on agreement creation so Nexgn suppresses outbound emails and yields UX control to your application.')}
            </ProductText>
            <FlowSteps
              steps={[
                { label: 'POST /v2/agreements', icon: <FiCode /> },
                { label: tr('s1.step2', 'Mint 15m Token'), icon: <FiKey /> },
                { label: tr('s1.step3', 'Mount <NexgnSigner />'), icon: <FiLayout /> },
                { label: tr('s1.step4', 'Webhook + VaultLink'), icon: <FiCheckCircle /> },
              ]}
            />
            <DevActionRow
              actions={[
                {
                  label: tr('s1.btnSpec', 'Read Embedded API Spec'),
                  to: withLng('/developers/api-reference#embedded'),
                  primary: true,
                },
                { label: tr('s1.btnWebhooks', 'Configure Webhooks'), to: withLng('/developers/webhooks') },
              ]}
            />
          </>
        ),
      },
      {
        id: 'interactive-demo',
        navLabel: tr('s2.nav', 'Live Sandbox & Code'),
        title: tr('s2.title', 'Interactive Demo & Snippets'),
        subtitle: tr('s2.subtitle', 'Test themes, accent colors, Consent Overlays, and DOM callbacks.'),
        body: (
          <>
            <ProductSubSection noBorder>
              <InteractiveEmbeddedDemo />
            </ProductSubSection>

            <ProductSubSection title={tr('s2.codeTitle', 'Integration Code')}>
              <CodeWorkbench tabs={EMBEDDED_TABS} compact />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'security',
        navLabel: tr('s3.nav', 'Security & White-Label'),
        title: tr('s3.title', 'Origin Locking & Audit Parity'),
        subtitle: tr('s3.subtitle', 'Identical ESIGN, eIDAS, and India IT Act compliance inside your iframe.'),
        body: (
          <>
            <FeatureCardsGrid
              columns={3}
              items={[
                { label: tr('s3.f1', 'Strict Origin frame-ancestors Allowlist'), icon: <FiLock /> },
                { label: tr('s3.f2', '15-Minute Single-Use Session Tokens'), icon: <FiClock /> },
                { label: tr('s3.f3', 'SHA-256 Audit Certificate Parity'), icon: <FiShield /> },
              ]}
            />
            <ProductCta to={withLng('/developers/webhooks')} icon={<FiArrowRight />}>
              {tr('s3.cta', 'Verify Completion via Webhooks')}
            </ProductCta>
          </>
        ),
      },
    ],
    [currentLng, t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'EMBEDDED SIGNING')}
      title={tr('hero.title', 'Keep signers inside your product.')}
      lead={tr(
        'hero.subtitle',
        'Embed white-label signing flows via @nexgn/react or iframe using single-use 15-minute session tokens.'
      )}
      align="center"
      navHeader={tr('nav.header', 'EMBEDDED')}
      sections={sections}
      seoTitle={tr('seo.title', 'Embedded Signing — White-Label Signatures | Nexgn Docs')}
      seoDescription={tr(
        'seo.description',
        'Embed ESIGN, eIDAS, and India IT Act compliant electronic signatures directly inside your React or web app with single-use session tokens.'
      )}
      seoKeywords={tr('seo.keywords', 'embedded eSignature React SDK, iframe electronic signature, white label eSignature API, NexgnSigner')}
      seoUrl="/developers/embedded"
    />
  );
};

export default Embedded;
