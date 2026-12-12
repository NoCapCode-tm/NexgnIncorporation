import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiBell, FiCheck, FiDownload, FiTerminal } from 'react-icons/fi';
import ProductLayout, {
  ProductNote,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import CodeWorkbench from '../../components/developers/CodeWorkbench';
import {
  DevActionRow,
  DevCopyRow,
  DevInfoCards,
} from '../../components/developers/DevDocsBlocks';
import {
  GITHUB_DISCUSSIONS_URL,
  POSTMAN_WORKSPACE_URL,
} from '../../data/developersData';
import styles from './SDKs.module.css';

const LANGS = ['en', 'es', 'hi'];
const NOTIFY_STORAGE_KEY = 'nexgn_sdk_notify_v1';

const NODE_SNIPPET = `import { Nexgn } from '@nexgn/node';

const nexgn = new Nexgn(process.env.NEXGN_API_KEY);
const res = await nexgn.agreements.createFromTemplate('tpl_offer_2026', {
  roles: [{ roleName: 'Candidate', name: 'Ananya Sen', email: 'ananya@mail.in' }],
});`;

const REACT_SNIPPET = `import { NexgnSigner } from '@nexgn/react';

export function SignModal({ signingToken }: { signingToken: string }) {
  return (
    <NexgnSigner
      token={signingToken}
      theme="light"
      onSigned={(e) => console.log('SHA-256:', e.sha256Hash)}
    />
  );
}`;

const UPCOMING_SDKS = [
  { id: 'python', title: 'Python (nexgn-python)', desc: 'Python 3.10+ async client with Pydantic types.' },
  { id: 'go', title: 'Go (nexgn-go)', desc: 'Go 1.22+ idiomatic context-aware SDK.' },
  { id: 'php', title: 'PHP (nexgn-php)', desc: 'PHP 8.2+ Composer package with PSR-18 support.' },
];

const SDKs = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.sdks.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const [pkgMgr, setPkgMgr] = useState('npm');
  const [notifiedIds, setNotifiedIds] = useState(() => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(NOTIFY_STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const toggleNotify = (id) => {
    setNotifiedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(NOTIFY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const installCmd = (pkg) =>
    pkgMgr === 'npm' ? `npm install ${pkg}` : pkgMgr === 'pnpm' ? `pnpm add ${pkg}` : `yarn add ${pkg}`;

  const sections = useMemo(
    () => [
      {
        id: 'official-sdks',
        navLabel: '@nexgn/node & @nexgn/react',
        title: 'Official JavaScript SDKs',
        subtitle: 'TypeScript-first libraries with built-in retries and HMAC verification.',
        body: (
          <>
            <div className={styles.pmRow}>
              {['npm', 'pnpm', 'yarn'].map((mgr) => (
                <button
                  key={mgr}
                  type="button"
                  onClick={() => setPkgMgr(mgr)}
                  className={`${styles.pmBtn} ${pkgMgr === mgr ? styles.pmActive : ''}`}
                >
                  {mgr}
                </button>
              ))}
            </div>

            <ProductSubSection title="@nexgn/node (Backend · ESM/CJS · Node 18+)">
              <div className={styles.stackGap}>
                <DevCopyRow value={installCmd('@nexgn/node')} />
                <CodeWorkbench title="@nexgn/node Quickstart" language="javascript" code={NODE_SNIPPET} compact />
              </div>
              <DevActionRow
                actions={[
                  { label: 'Explore Sandbox', to: withLng('/developers/sandbox') },
                  { label: 'GitHub Docs', href: GITHUB_DISCUSSIONS_URL },
                  { label: 'API Reference', to: withLng('/developers/api-reference'), primary: true },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection title="@nexgn/react (Frontend · <18 KB gzip · React 18/19)">
              <div className={styles.stackGap}>
                <DevCopyRow value={installCmd('@nexgn/react')} />
                <CodeWorkbench title="@nexgn/react Quickstart" language="tsx" code={REACT_SNIPPET} compact />
              </div>
              <DevActionRow
                actions={[
                  { label: 'Embedded Guide', to: withLng('/developers/embedded'), primary: true },
                  { label: 'Live Demo', to: withLng('/developers/embedded#interactive-demo') },
                ]}
              />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'postman-openapi',
        navLabel: 'Postman & OpenAPI',
        title: 'Public Postman Workspace',
        subtitle: 'Fork our pre-configured REST v2 collection with Sandbox variables.',
        body: (
          <>
            <ProductText>
              Skip manual header setup. Import our public Postman collection or generate strongly typed clients in any language using OpenAPI 3.1.
            </ProductText>
            <DevActionRow
              actions={[
                { label: 'Open Postman Workspace', href: POSTMAN_WORKSPACE_URL, primary: true },
                {
                  label: 'Download OpenAPI 3.1 Spec (JSON)',
                  href: '/openapi.json',
                  download: 'nexgn-openapi-v2.json',
                  icon: <FiDownload aria-hidden="true" />,
                },
              ]}
            />
          </>
        ),
      },
      {
        id: 'upcoming',
        navLabel: 'Python, Go & PHP',
        title: 'Upcoming Language SDKs',
        subtitle: 'Vote on which official runtime SDK we ship next.',
        body: (
          <>
            <DevInfoCards
              columns={3}
              cards={UPCOMING_SDKS.map((sdk) => {
                const requested = notifiedIds.includes(sdk.id);
                return {
                  badges: ['Planned'],
                  title: sdk.title,
                  desc: sdk.desc,
                  actionTop: (
                    <button
                      type="button"
                      onClick={() => toggleNotify(sdk.id)}
                      className={`${styles.notifyBtn} ${requested ? styles.notifyDone : ''}`}
                    >
                      {requested ? <FiCheck aria-hidden="true" /> : <FiBell aria-hidden="true" />}
                      <span>{requested ? 'Notified ✓' : 'Notify Me'}</span>
                    </button>
                  ),
                };
              })}
            />
            <ProductNote icon={<FiTerminal />}>
              Need another language today? Generate a typed client directly from our openapi.json spec.
            </ProductNote>
          </>
        ),
      },
    ],
    [pkgMgr, notifiedIds, currentLng]
  );

  return (
    <ProductLayout
      eyebrow="SDKS & TOOLS"
      title={tr('hero.title', 'Official SDKs & API collections.')}
      lead="Type-safe libraries for Node.js and React, plus our maintained Postman workspace and OpenAPI spec."
      align="center"
      navHeader="LIBRARIES"
      sections={sections}
      seoTitle={tr('seo.title', 'SDKs, Postman Collection & OpenAPI Spec | Nexgn Docs')}
      seoDescription={tr(
        'seo.description',
        'Official eSignature SDK architecture, Postman Public Workspace collections, and downloadable OpenAPI 3.1 JSON specs for modern engineering teams.'
      )}
      seoKeywords="@nexgn/node, @nexgn/react, Postman eSignature collection, OpenAPI 3.1 SDK"
      seoUrl="/developers/sdks"
    />
  );
};

export default SDKs;
