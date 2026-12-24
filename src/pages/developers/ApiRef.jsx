import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiArrowRight,
  FiChevronDown,
  FiChevronRight,
  FiDownload,
  FiPlay,
  FiSearch,
  FiTerminal,
} from 'react-icons/fi';
import ProductLayout, {
  ProductBulletList,
  ProductCta,
  ProductNote,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import CodeWorkbench from '../../components/developers/CodeWorkbench';
import HttpMethodBadge from '../../components/developers/HttpMethodBadge';
import { DevActionRow, DevCompactTable } from '../../components/developers/DevDocsBlocks';
import {
  API_ENDPOINTS,
  DEV_BASE_URL,
  GETTING_STARTED_TOPICS,
  POSTMAN_WORKSPACE_URL,
} from '../../data/developersData';
import styles from './ApiRef.module.css';

const LANGS = ['en', 'es', 'hi'];
const SESSION_KEY_STORAGE = 'nexgn_sandbox_key';

const GROUPS = [
  { key: 'ALL', label: 'All' },
  { key: 'AGREEMENTS (/v2/agreements)', label: 'Agreements' },
  { key: 'EMBEDDED SIGNING (/v2/embedded)', label: 'Embedded' },
  { key: 'TEMPLATES (/v2/templates)', label: 'Templates' },
  { key: 'DIRECTORY (/v2/contacts)', label: 'Contacts' },
  { key: 'VAULTLINK (/v2/vaultlink)', label: 'VaultLink' },
  { key: 'WEBHOOKS (/v2/webhooks)', label: 'Webhooks' },
];

const EndpointAccordion = ({ endpoint, isOpen, onToggle, sandboxKey, onSandboxKeyChange }) => {
  const [liveRes, setLiveRes] = useState(null);
  const [running, setRunning] = useState(false);

  const codeTabs = useMemo(
    () => [
      { id: 'curl', label: 'cURL', language: 'bash', code: endpoint.snippets.curl },
      { id: 'node', label: 'Node.js', language: 'javascript', code: endpoint.snippets.node },
      { id: 'python', label: 'Python', language: 'python', code: endpoint.snippets.python },
    ],
    [endpoint]
  );

  const runSandboxTest = async () => {
    const key = sandboxKey.trim();
    if (key && !key.startsWith('nxg_test_') && !key.startsWith('nxg_live_')) {
      setLiveRes({
        ok: false,
        status: '401 Unauthorized',
        body: JSON.stringify(endpoint.responses.unauth.body, null, 2),
      });
      return;
    }

    setRunning(true);
    try {
      const targetUrl = `${DEV_BASE_URL}${endpoint.path.replace(/\{[^}]+\}/g, 'demo_01')}`;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3000);
      const res = await fetch(targetUrl, {
        method: endpoint.method,
        headers: {
          Authorization: `Bearer ${key || 'nxg_test_94f2a8c1e7b0'}`,
          'Content-Type': 'application/json',
        },
        body:
          endpoint.method !== 'GET' && endpoint.method !== 'DELETE' && endpoint.sampleBody
            ? JSON.stringify(endpoint.sampleBody)
            : undefined,
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      const text = await res.text();
      setLiveRes({
        ok: res.ok,
        status: `${res.status} ${res.statusText || ''}`.trim(),
        body: text || JSON.stringify(endpoint.responses.ok.body, null, 2),
      });
    } catch {
      setLiveRes({
        ok: true,
        status: `${endpoint.responses.ok.status} (Sandbox Preview)`,
        body: JSON.stringify(endpoint.responses.ok.body, null, 2),
      });
    } finally {
      setRunning(false);
    }
  };

  return (
    <div id={endpoint.id} className={styles.epCard}>
      <button
        type="button"
        onClick={onToggle}
        className={styles.epSummaryBtn}
        aria-expanded={isOpen}
      >
        <div className={styles.epLeft}>
          <HttpMethodBadge method={endpoint.method} />
          <code className={styles.epPath}>{endpoint.path}</code>
          <span className={styles.epTitle}>{endpoint.title}</span>
        </div>
        <span className={styles.epChevron} aria-hidden="true">
          {isOpen ? <FiChevronDown /> : <FiChevronRight />}
        </span>
      </button>

      {isOpen && (
        <div className={styles.epBody}>
          <p className={styles.epDesc}>
            {endpoint.summary} <code className={styles.scopeTag}>{endpoint.scope}</code>
          </p>

          {endpoint.params.length > 0 && (
            <DevCompactTable
              headers={['Field', 'Type', 'Notes']}
              rows={endpoint.params.map((p) => [
                <span key="f" className={styles.fieldCell}>
                  <code>{p.name}</code>
                  {p.required && <span className={styles.req}>required</span>}
                </span>,
                <code key="t">{p.type}</code>,
                p.desc,
              ])}
            />
          )}

          <div className={styles.codeWrap}>
            <CodeWorkbench
              tabs={codeTabs}
              responseJson={JSON.stringify(endpoint.responses.ok.body, null, 2)}
              responseLabel={`${endpoint.responses.ok.status} · Example Response`}
              defaultResponseOpen={false}
              compact
            />
          </div>

          <div className={styles.tryBar}>
            <div className={styles.tryKeyWrap}>
              <FiTerminal aria-hidden="true" />
              <input
                type="password"
                value={sandboxKey}
                onChange={(e) => onSandboxKeyChange(e.target.value)}
                placeholder="Paste nxg_test_... key (sessionStorage)"
                aria-label="Sandbox API Key"
              />
            </div>
            <button
              type="button"
              onClick={runSandboxTest}
              disabled={running}
              className={styles.tryBtn}
            >
              <FiPlay aria-hidden="true" />
              <span>{running ? 'Running...' : 'Test in Sandbox'}</span>
            </button>
          </div>

          {liveRes && (
            <div className={styles.tryOut}>
              <span className={liveRes.ok ? styles.okStatus : styles.errStatus}>
                {liveRes.status}
              </span>
              <pre>
                <code>{liveRes.body}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ApiRef = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.apiRef.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const [group, setGroup] = useState('ALL');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState(API_ENDPOINTS[0].id);
  const [sandboxKey, setSandboxKey] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  });

  const handleSandboxKeyChange = (val) => {
    setSandboxKey(val);
    try {
      if (val) window.sessionStorage.setItem(SESSION_KEY_STORAGE, val);
      else window.sessionStorage.removeItem(SESSION_KEY_STORAGE);
    } catch {
      /* ignore */
    }
  };

  const filteredEndpoints = useMemo(() => {
    const q = search.trim().toLowerCase();
    return API_ENDPOINTS.filter((ep) => {
      if (group !== 'ALL' && ep.group !== group) return false;
      if (!q) return true;
      return `${ep.title} ${ep.method} ${ep.path} ${ep.summary}`.toLowerCase().includes(q);
    });
  }, [group, search]);

  const errorTopic = GETTING_STARTED_TOPICS.find((x) => x.id === 'errors');
  const coordTopic = GETTING_STARTED_TOPICS.find((x) => x.id === 'coordinates');

  const sections = useMemo(
    () => [
      {
        id: 'auth-and-coords',
        navLabel: tr('s1.nav', 'Auth & Coordinates'),
        title: tr('s1.title', 'Authentication & PDF Coordinates'),
        subtitle: tr('s1.subtitle', 'Bearer tokens and resolution-independent placement.'),
        body: (
          <>
            <ProductSubSection title={tr('s1.baseTitle', 'Base URL & Bearer Header')}>
              <ProductText>
                {tr('s1.p1Before', 'Send requests to')}{' '}
                <code className={styles.inlineCode}>{DEV_BASE_URL}</code>{' '}
                {tr('s1.p1Mid1', 'with your')}{' '}
                <code className={styles.inlineCode}>nxg_test_</code>{' '}
                {tr('s1.p1Mid2', 'or')}{' '}
                <code className={styles.inlineCode}>nxg_live_</code>{' '}
                {tr('s1.p1Mid3', 'key. Add an')}{' '}
                <code className={styles.inlineCode}>Idempotency-Key</code>{' '}
                {tr('s1.p1After', 'header on POST calls for safe retries.')}
              </ProductText>
              <DevActionRow
                actions={[
                  {
                    label: tr('s1.btnOpenApi', 'Download openapi.json'),
                    href: '/openapi.json',
                    download: 'nexgn-openapi-v2.json',
                    icon: <FiDownload aria-hidden="true" />,
                    primary: true,
                  },
                  { label: tr('s1.btnPostman', 'Open Postman Workspace'), href: POSTMAN_WORKSPACE_URL },
                  { label: tr('s1.btnLlms', 'AI Agent Markdown Spec'), href: '/llms/api-and-webhooks.md' },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection title={tr('s1.coordTitle', coordTopic.title)}>
              <ProductBulletList items={coordTopic.points} />
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'endpoints',
        navLabel: tr('s2.nav', 'Core Endpoints'),
        title: tr('s2.title', 'REST API v2 Endpoints'),
        subtitle: tr('s2.subtitle', 'Inspect schemas, snippets, and test responses in Sandbox.'),
        body: (
          <>
            <div className={styles.filterToolbar}>
              <div className={styles.searchWrap}>
                <FiSearch aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={tr('s2.searchPh', 'Search endpoints (e.g. embedded, webhook, contacts)...')}
                  aria-label={tr('s2.searchAria', 'Filter endpoints')}
                />
              </div>

              <div className={styles.groupTabs}>
                {GROUPS.map((g) => {
                  const active = group === g.key;
                  return (
                    <button
                      key={g.key}
                      type="button"
                      onClick={() => setGroup(g.key)}
                      className={`${styles.groupBtn} ${active ? styles.groupBtnActive : ''}`}
                    >
                      {tr(`groups.${g.key}`, g.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.epList}>
              {filteredEndpoints.map((ep) => (
                <EndpointAccordion
                  key={ep.id}
                  endpoint={ep}
                  isOpen={openId === ep.id}
                  onToggle={() => setOpenId((prev) => (prev === ep.id ? '' : ep.id))}
                  sandboxKey={sandboxKey}
                  onSandboxKeyChange={handleSandboxKeyChange}
                />
              ))}
            </div>
          </>
        ),
      },
      {
        id: 'errors',
        navLabel: tr('s3.nav', 'Errors & Rate Limits'),
        title: tr('s3.title', 'Standard Errors'),
        subtitle: tr('s3.subtitle', 'Predictable HTTP error codes with machine-readable requestId.'),
        body: (
          <>
            <DevCompactTable
              headers={[tr('s3.th1', 'Code'), tr('s3.th2', 'Status'), tr('s3.th3', 'Handling')]}
              rows={errorTopic.errors.map((e) => [
                <code key="c">{e.code}</code>,
                <strong key="n">{e.name}</strong>,
                e.desc,
              ])}
            />
            <ProductNote icon={<FiTerminal />}>
              {tr('s3.note', 'Need synthetic 429 or 500 error tests without consuming envelopes? Use Sandbox Mode.')}
            </ProductNote>
            <ProductCta to={withLng('/developers/webhooks')} icon={<FiArrowRight />}>
              {tr('s3.cta', 'Next: Configure Real-Time Webhooks')}
            </ProductCta>
          </>
        ),
      },
    ],
    [filteredEndpoints, openId, group, search, sandboxKey, errorTopic, coordTopic, currentLng, t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'API REFERENCE · v2')}
      title={tr('hero.title', 'REST API Reference')}
      lead={tr('hero.subtitle', 'JSON endpoints for agreements, embedded sessions, templates, contacts, VaultLink, and webhooks.')}
      align="center"
      navHeader={tr('nav.header', 'API REFERENCE')}
      sections={sections}
      seoTitle={tr('seo.title', 'REST API v2 Reference — OpenAPI 3.1 | Nexgn Developers')}
      seoDescription={tr(
        'seo.description',
        'Complete REST API v2 endpoints for agreements, embedded signing tokens, templates, VaultLink BYOS, and webhooks.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn REST API v2, OpenAPI 3.1 JSON, eSignature endpoints, xPct yPct coordinates, Sandbox API tester')}
      seoUrl="/developers/api-reference"
    />
  );
};

export default ApiRef;
