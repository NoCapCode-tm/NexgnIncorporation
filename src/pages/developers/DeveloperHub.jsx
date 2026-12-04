import React, { useMemo } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiActivity,
  FiArrowRight,
  FiBookOpen,
  FiCode,
  FiCompass,
  FiKey,
  FiLayers,
  FiLock,
  FiMessageSquare,
  FiPackage,
  FiServer,
  FiShield,
  FiTerminal,
  FiZap,
} from 'react-icons/fi';
import ProductLayout, {
  FeatureCardsGrid,
  FlowSteps,
  ProductBulletList,
  ProductCta,
  ProductDarkBanner,
  ProductNote,
  ProductStepList,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

const DeveloperHub = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const location = useLocation();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const pagePath = location.pathname.replace(/^\/(en|es|hi)(?=\/|$)/, '') || '/developers';
  const k = 'developersPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Nexgn Developer Hub | eSignature REST API & Webhooks');
  const seoDescription = tr(
    'seo.description',
    'Build legally binding eSignature flows, embedded signing sessions, and HMAC-SHA256 webhooks with the Nexgn REST API and free test Sandbox.'
  );
  const seoKeywords = tr(
    'seo.keywords',
    'esignature API, Nexgn REST API, embedded signing iframe, HMAC-SHA256 webhooks, sandbox API keys, Postman collection, contract automation API'
  );

  const sections = useMemo(
    () => [
      {
        id: 'api-reference',
        routeSlug: 'api-reference',
        aliases: ['api', 'rest-api'],
        navLabel: tr('api.navLabel', 'REST API Reference'),
        title: tr('api.title', 'REST API Reference'),
        subtitle: tr(
          'api.subtitle',
          'JSON-native endpoints at api.nexgn.cloud/v1 with Bearer authentication and predictable rate headers.'
        ),
        seoTitle: tr('api.seo.title', 'eSignature REST API Reference | Nexgn Developers'),
        seoDescription: tr(
          'api.seo.description',
          'Integrate Nexgn REST API v1 endpoints for envelopes, templates, signing sessions, and SHA-256 audit certificates over TLS 1.3.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('api.auth.title', 'Production & Sandbox Authentication')}>
              <ProductText>
                {tr(
                  'api.auth.desc',
                  'Authenticate requests to https://api.nexgn.cloud/v1 using HTTP Bearer tokens over TLS 1.3 with Perfect Forward Secrecy. Production workspaces use sk_live_ keys included directly in the Business plan ($19/mo or ₹1,900/mo), while isolated test calls use sk_test_ keys.'
                )}
              </ProductText>
              <ProductBulletList
                items={[
                  tr('api.endpoints.create', 'POST /v1/envelopes — Create and send an agreement envelope from a PDF or template with placed fields and signers.'),
                  tr('api.endpoints.status', 'GET /v1/envelopes/:id — Inspect real-time envelope states (draft, sent, viewed, signed, completed, voided).'),
                  tr('api.endpoints.session', 'POST /v1/envelopes/:id/signing-session — Issue a single-use signing URL for secure embedded signing flows.'),
                  tr('api.endpoints.cert', 'GET /v1/envelopes/:id/certificate — Stream the SHA-256 sealed PDF and forensic audit certificate (UTC timestamps, IPv4/IPv6, User-Agent).'),
                  tr('api.endpoints.templates', 'GET /v1/templates & POST /v1/templates/:id/send — List and instantiate reusable NDA, HR, and MSA templates.'),
                ]}
              />
            </ProductSubSection>

            <ProductDarkBanner icon={<FiShield />}>
              {tr(
                'api.securityBanner',
                'Completed PDFs and metadata remain encrypted at rest with AES-256-GCM, while standard X-RateLimit-Remaining and Retry-After headers keep integrations resilient.'
              )}
            </ProductDarkBanner>
          </>
        ),
      },
      {
        id: 'embedded',
        routeSlug: 'embedded',
        aliases: ['embedded-signing'],
        navLabel: tr('embedded.navLabel', 'Embedded Signing'),
        title: tr('embedded.title', 'Embedded Signing Sessions'),
        subtitle: tr(
          'embedded.subtitle',
          'Collect legally binding signatures directly inside your web app without redirecting users away.'
        ),
        seoTitle: tr('embedded.seo.title', 'Embedded eSignature Sessions in Your App | Nexgn API'),
        seoDescription: tr(
          'embedded.seo.description',
          'Embed compliant electronic signing sessions inside SaaS apps via short-lived signing URLs, full audit trails, and optional Google Drive BYOS.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('embedded.flow.title', 'How Embedded Signing Works')}>
              <ProductText>
                {tr(
                  'embedded.flow.desc',
                  'Request a single-use session token via POST /v1/envelopes/:id/signing-session and render the signing ceremony inside an isolated iframe within your onboarding, SaaS billing, or portal flow.'
                )}
              </ProductText>
              <FlowSteps
                steps={[
                  { label: tr('embedded.flow.s1', 'Create Envelope'), icon: <FiCode /> },
                  { label: tr('embedded.flow.s2', 'Mint Session URL'), icon: <FiKey /> },
                  { label: tr('embedded.flow.s3', 'Sign In-App'), icon: <FiLayers /> },
                  { label: tr('embedded.flow.s4', 'Webhook Seal'), icon: <FiZap /> },
                ]}
              />
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/pricing`} icon={<FiArrowRight />}>
              {tr('embedded.cta', 'View Business Plan API Pricing')}
            </ProductCta>
          </>
        ),
      },
      {
        id: 'webhooks',
        routeSlug: 'webhooks',
        navLabel: tr('webhooks.navLabel', 'Webhooks'),
        title: tr('webhooks.title', 'HMAC-SHA256 Event Webhooks'),
        subtitle: tr(
          'webhooks.subtitle',
          'Zero-polling lifecycle notifications verified cryptographically via X-Nexgn-Signature.'
        ),
        seoTitle: tr('webhooks.seo.title', 'HMAC-SHA256 eSignature Webhooks | Nexgn Developers'),
        seoDescription: tr(
          'webhooks.seo.description',
          'Receive instant JSON notifications for sent, viewed, signed, completed, declined, and expired agreements with HMAC-SHA256 verification.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('webhooks.events.title', 'Supported Agreement Events')}>
              <ProductText>
                {tr(
                  'webhooks.events.desc',
                  'Configure HTTPS endpoints in Settings → API & Integrations (v2/webhooks). Every event payload delivers an HMAC-SHA256 digest in the X-Nexgn-Signature header for constant-time verification.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={3}
                items={[
                  { label: 'envelope.sent', icon: <FiZap /> },
                  { label: 'envelope.viewed', icon: <FiActivity /> },
                  { label: 'signer.completed', icon: <FiKey /> },
                  { label: 'envelope.completed', icon: <FiShield /> },
                  { label: 'envelope.declined', icon: <FiLock /> },
                  { label: 'envelope.expired', icon: <FiServer /> },
                ]}
              />
            </ProductSubSection>

            <ProductNote icon={<FiTerminal />}>
              {tr(
                'webhooks.migration',
                'Migration notice: legacy v1 webhook endpoints sunset on December 31, 2026. New integrations should verify X-Nexgn-Signature against raw request bodies on v2/webhooks.'
              )}
            </ProductNote>
          </>
        ),
      },
      {
        id: 'sdks',
        routeSlug: 'sdks',
        navLabel: tr('sdks.navLabel', 'SDKs & Postman'),
        title: tr('sdks.title', 'SDKs, Libraries & Postman'),
        subtitle: tr(
          'sdks.subtitle',
          'Start rapidly in Node.js, React, or any HTTP client using Nexgn’s public Postman workspace.'
        ),
        seoTitle: tr('sdks.seo.title', 'eSignature Node.js, React & Postman SDKs | Nexgn'),
        seoDescription: tr(
          'sdks.seo.description',
          'Explore Nexgn Node.js crypto webhook helpers, frontend embedded signing patterns, and the public Postman collection at postman.com/nexgn-public.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('sdks.tools.title', 'Integration Tooling')}>
              <ProductText>
                {tr(
                  'sdks.tools.desc',
                  'Nexgn’s REST endpoints accept standard multipart or JSON payloads and require no legacy XML or SOAP wrappers. Use standard Node.js crypto.createHmac and fetch clients alongside our public Postman collection.'
                )}
              </ProductText>
              <ProductStepList
                steps={[
                  { step: '01', title: tr('sdks.tools.s1', 'Open public Postman workspace at postman.com/nexgn-public'), icon: <FiCompass /> },
                  { step: '02', title: tr('sdks.tools.s2', 'Verify webhook signatures with built-in Node.js node:crypto timingSafeEqual'), icon: <FiPackage /> },
                  { step: '03', title: tr('sdks.tools.s3', 'Embed signing URLs in React or server-rendered web applications'), icon: <FiCode /> },
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'sandbox',
        routeSlug: 'sandbox',
        navLabel: tr('sandbox.navLabel', 'Sandbox Environment'),
        title: tr('sandbox.title', 'Free Developer Sandbox'),
        subtitle: tr(
          'sandbox.subtitle',
          'Test envelope creation, signing redirects, and webhooks using sk_test_ keys at zero envelope cost.'
        ),
        seoTitle: tr('sandbox.seo.title', 'Free eSignature API Sandbox Environment | Nexgn'),
        seoDescription: tr(
          'sandbox.seo.description',
          'Test agreement generation, embedded signing, and HMAC webhook delivery in Nexgn’s isolated developer sandbox using sk_test_ API keys.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('sandbox.scope.title', 'Isolated Test Keys')}>
              <ProductText>
                {tr(
                  'sandbox.scope.desc',
                  'API keys prefixed with sk_test_ execute inside the developer test environment so engineers can validate field placement, webhook signature verification, and error handling without consuming live envelope quotas.'
                )}
              </ProductText>
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/contact`} icon={<FiArrowRight />}>
              {tr('sandbox.cta', 'Contact Engineering Support')}
            </ProductCta>
          </>
        ),
      },
      {
        id: 'community',
        routeSlug: 'community',
        navLabel: tr('community.navLabel', 'Developer Community'),
        title: tr('community.title', 'Developer Community & Support'),
        subtitle: tr(
          'community.subtitle',
          'Release updates, machine-readable LLM docs, live status monitoring, and direct engineering channels.'
        ),
        seoTitle: tr('community.seo.title', 'Developer Community, Changelog & Docs | Nexgn'),
        seoDescription: tr(
          'community.seo.description',
          'Follow Nexgn API releases in the changelog, inspect machine-readable llms.txt references, monitor status, and reach engineering support.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('community.channels.title', 'Technical Resources')}>
              <FeatureCardsGrid
                columns={3}
                items={[
                  { label: tr('community.channels.c1', 'Release Changelog'), icon: <FiBookOpen /> },
                  { label: tr('community.channels.c2', 'Machine-Readable /llms.txt'), icon: <FiTerminal /> },
                  { label: tr('community.channels.c3', 'Direct Help at help@nexgn.cloud'), icon: <FiMessageSquare /> },
                ]}
              />
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/changelog`} icon={<FiArrowRight />}>
              {tr('community.cta', 'Read Release Changelog')}
            </ProductCta>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'DEVELOPERS')}
      title={tr('hero.title', 'Nexgn Developer Hub')}
      lead={tr(
        'hero.lead',
        'REST APIs, embedded signing sessions, HMAC-SHA256 webhooks, and isolated test sandboxes engineered for modern SaaS and enterprise teams.'
      )}
      align="center"
      navHeader={tr('nav.header', 'API & TOOLS')}
      sections={sections}
      seoTitle={seoTitle}
      seoDescription={seoDescription}
      seoKeywords={seoKeywords}
      seoUrl={pagePath}
    />
  );
};

export default DeveloperHub;
