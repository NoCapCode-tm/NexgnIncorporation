import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiAlertTriangle, FiArrowRight, FiClock, FiLock, FiShield } from 'react-icons/fi';
import ProductLayout, {
  ProductCheckList,
  ProductCta,
  ProductNote,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import CodeWorkbench from '../../components/developers/CodeWorkbench';
import { DevCompactTable } from '../../components/developers/DevDocsBlocks';
import { WEBHOOK_EVENTS } from '../../data/developersData';
import styles from './Webhooks.module.css';

const LANGS = ['en', 'es', 'hi'];

const PAYLOAD_SAMPLE = `{
  "event": "agreement.completed",
  "deliveryId": "dlv_01JH82N9X4Q7M2",
  "data": {
    "agreementId": "agr_01JH7K9X2P8M4Q",
    "status": "completed",
    "sha256Hash": "8a44c19f02b9c7e4a8f10d5e67c9b311...",
    "auditCertificateUrl": "https://vault.nexgn.cloud/dl/cert.pdf?sig=...",
    "vaultLinkPath": "google_drive:/Executed MSAs/MSA_2027.pdf"
  }
}`;

const VERIFY_TABS = [
  {
    id: 'node',
    label: 'Node.js',
    language: 'javascript',
    code: `import crypto from 'crypto';

export function verifyNexgnWebhook(rawBody, signatureHeader, secret) {
  const parts = Object.fromEntries(signatureHeader.split(',').map((p) => p.split('=')));
  const timestamp = Number(parts.t);
  if (Math.abs(Date.now() / 1000 - timestamp) > 300) return false; // 5-min replay check

  const expected = crypto.createHmac('sha256', secret).update(\`\${timestamp}.\${rawBody}\`).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
}`,
  },
  {
    id: 'python',
    label: 'Python',
    language: 'python',
    code: `import hmac, hashlib, time

def verify_nexgn_webhook(raw_body: bytes, sig_header: str, secret: str) -> bool:
    parts = dict(item.split("=", 1) for item in sig_header.split(",") if "=" in item)
    ts = int(parts.get("t", "0"))
    if abs(time.time() - ts) > 300:
        return False
    expected = hmac.new(secret.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, parts.get("v1", ""))`,
  },
  {
    id: 'go',
    label: 'Go',
    language: 'go',
    code: `mac := hmac.New(sha256.New, []byte(secret))
mac.Write([]byte(fmt.Sprintf("%d.%s", ts, rawBody)))
expected := hex.EncodeToString(mac.Sum(nil))
return hmac.Equal([]byte(expected), []byte(kv["v1"]))`,
  },
];

const Webhooks = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.webhooks.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const [category, setCategory] = useState('ALL');
  const filteredEvents = useMemo(
    () =>
      category === 'ALL'
        ? WEBHOOK_EVENTS
        : WEBHOOK_EVENTS.filter((e) => e.category === category),
    [category]
  );

  const sections = useMemo(
    () => [
      {
        id: 'events',
        navLabel: 'Event Catalog',
        title: 'Webhook Events',
        subtitle: 'Signed HTTP POST notifications on every lifecycle state.',
        body: (
          <>
            <ProductNote icon={<FiAlertTriangle />}>
              Legacy <code>v1/hooks</code> endpoints retire on December 31, 2026. Upgrade listeners to{' '}
              <code>v2/webhooks</code> below.
            </ProductNote>

            <div className={styles.filterPills}>
              {['ALL', 'Agreement Lifecycle', 'VaultLink Storage'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`${styles.filterPill} ${
                    category === cat ? styles.filterPillActive : ''
                  }`}
                >
                  {cat === 'ALL' ? 'All Events' : cat}
                </button>
              ))}
            </div>

            <DevCompactTable
              headers={['Event', 'Trigger', 'Typical Action']}
              rows={filteredEvents.map((e) => [
                <code key="n" className={styles.eventCode}>
                  {e.name}
                </code>,
                e.trigger,
                e.automation,
              ])}
            />
          </>
        ),
      },
      {
        id: 'verification',
        navLabel: 'Payload & HMAC',
        title: 'Payload Schema & Verification',
        subtitle: 'Always verify X-Nexgn-Signature with constant-time HMAC-SHA256.',
        body: (
          <>
            <ProductText>
              Headers sent on every delivery: <code className={styles.mono}>X-Nexgn-Signature</code>{' '}
              (<code>t=unix,v1=hex</code>), <code className={styles.mono}>X-Nexgn-Event</code>, and{' '}
              <code className={styles.mono}>X-Nexgn-Delivery-Id</code>. Reject timestamps older than 5 minutes.
            </ProductText>

            <ProductSubSection title="Verify Signature">
              <CodeWorkbench tabs={VERIFY_TABS} compact />
            </ProductSubSection>

            <ProductSubSection title="Sample Payload (agreement.completed)">
              <CodeWorkbench title="JSON" language="json" code={PAYLOAD_SAMPLE} compact />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'retries',
        navLabel: 'Retries & Security',
        title: 'Delivery Guarantees',
        subtitle: 'Exponential backoff, idempotency, and SSRF hardening.',
        body: (
          <>
            <ProductCheckList
              items={[
                { icon: <FiClock />, text: 'Return HTTP 2xx within 5 seconds; failures retry 6 times (1m -> 5m -> 30m -> 2h -> 6h -> 18h).' },
                { icon: <FiLock />, text: 'Deduplicate deliveries cleanly using X-Nexgn-Delivery-Id.' },
                { icon: <FiShield />, text: 'Public HTTPS (TLS 1.2+) only; private/loopback IP ranges are blocked against SSRF.' },
              ]}
            />
            <ProductCta to={withLng('/developers/sandbox')} icon={<FiArrowRight />}>
              Simulate Webhook Failures in Sandbox
            </ProductCta>
          </>
        ),
      },
    ],
    [category, filteredEvents, currentLng]
  );

  return (
    <ProductLayout
      eyebrow="WEBHOOKS · v2"
      title={tr('hero.title', 'Real-time agreement webhooks.')}
      lead="Signed HTTP POST events for sent, viewed, signed, completed, declined, and VaultLink storage milestones."
      align="center"
      navHeader="WEBHOOKS"
      sections={sections}
      seoTitle={tr('seo.title', 'Real-Time Agreement Webhooks & HMAC Security | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Receive HMAC-SHA256 signed HTTP POST webhook notifications for document sent, viewed, signed, completed, and VaultLink storage milestones.'
      )}
      seoKeywords="Nexgn webhooks v2, HMAC-SHA256 verification, agreement.completed webhook, v1 hooks deprecation"
      seoUrl="/developers/webhooks"
    />
  );
};

export default Webhooks;
