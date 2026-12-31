import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiArrowRight,
  FiCheck,
  FiChevronRight,
  FiCode,
  FiCopy,
  FiFileText,
  FiFolder,
  FiHash,
  FiLock,
  FiRss,
  FiSearch,
  FiShield,
  FiX,
  FiZap,
} from 'react-icons/fi';
import { SEOHead, ORGANIZATION_ID, buildBreadcrumbs } from '../../components/seo/SEOHead';
import styles from './Changelog.module.css';

gsap.registerPlugin(ScrollTrigger);

const LANGS = ['en', 'es', 'hi'];
const APP_URL = 'https://sign.nexgn.cloud/';

const FILTER_TABS = [
  { key: 'all', label: 'All updates', dot: null },
  { key: 'added', label: 'Added', dot: 'green' },
  { key: 'improved', label: 'Improved', dot: 'blue' },
  { key: 'fixed', label: 'Fixed', dot: 'slate' },
  { key: 'api', label: 'API & Webhooks', dot: 'purple' },
  { key: 'deprecated', label: 'Deprecated', dot: 'amber' },
];

const BADGE_LABELS = {
  added: 'ADDED',
  improved: 'IMPROVED',
  fixed: 'FIXED',
  deprecated: 'DEPRECATED',
};

const RELEASES = [
  {
    id: 'v2-0-0',
    version: 'V2.0.0',
    date: 'November 26, 2026',
    isoDate: '2026-11-26',
    major: true,
    hasShowcase: true,
    title: 'Introducing Nexgn V2: VaultLink, Unified Document Studio & Enterprise RBAC',
    items: [
      {
        id: 'vaultlink',
        type: 'added',
        isApi: false,
        title: 'VaultLink Storage Hub:',
        desc: 'Free workspaces now link Google Drive via single-click OAuth with zero permanent retention; Starter, Business, and Custom plans choose freely between BYOS or AES-256 Nexgn Dedicated Storage.',
      },
      {
        id: 'studio',
        type: 'added',
        isApi: false,
        title: 'Unified Send & Sign Studio:',
        desc: 'Merged Request Signature and Sign Yourself into one 2-step workflow with multi-PDF drag-rearrange, Send Scheduler, Smart Auto-Reminders, Sequential Routing, and CC recipients.',
      },
      {
        id: 'templates',
        type: 'added',
        isApi: false,
        title: 'Create Template Overlay & Pre-Made Library:',
        desc: 'Clone and edit industry-ready HR, Sales, Real Estate, and Agency templates, build from scratch, or generate drafts with zero-retention Nexgn AI.',
      },
      {
        id: 'billing',
        type: 'added',
        isApi: false,
        title: 'INR Billing, GST Invoicing & Redeem Codes:',
        desc: 'Native Razorpay subscriptions (₹0 / ₹900 / ₹1,900), automatic CGST/SGST vs. IGST tax invoices, and 2-step partner Redeem Code activation.',
      },
      {
        id: 'canvas',
        type: 'improved',
        isApi: false,
        title: 'PDF Canvas Performance:',
        desc: 'Virtualized pdf.js disc rendering cuts browser memory usage by 40% on 100+ page agreements while storing widget coordinates as resolution-independent percentages.',
      },
      {
        id: 'v1webhooks',
        type: 'deprecated',
        isApi: true,
        title: 'Legacy v1/legacy Webhooks:',
        desc: 'v1 webhook endpoints will sunset on December 31, 2026. Migrate to HMAC-SHA256 signed v2/webhooks inside Settings → API & Integrations.',
      },
    ],
    links: [
      { key: 'docs', label: 'Read Documentation', to: '/products/workspace', arrow: true },
      { key: 'app', label: 'Try in sign.nexgn.cloud', href: APP_URL, arrow: true },
      { key: 'migration', label: 'Migration Guide', to: '/developers/webhooks', arrow: true },
    ],
  },
  {
    id: 'v1-4-0',
    version: 'V1.4.0',
    date: 'October 18, 2026',
    isoDate: '2026-10-18',
    major: false,
    hasShowcase: false,
    title: '7-Tab Agreement Lifecycle, Status Safety & Mobile Signer Polish',
    items: [
      {
        id: 'tabs',
        type: 'added',
        isApi: false,
        title: 'Lifecycle Command Center:',
        desc: 'Expanded Agreements into 7 dedicated tabs (Need Your Sign, In Progress, Completed, Drafts, Declined, Expired, System) with a slide-over Audit Detail Drawer.',
      },
      {
        id: 'contacts',
        type: 'improved',
        isApi: true,
        title: 'Contact Directory:',
        desc: 'Added E.164 phone numbers, multi-tag grouping, signer history lookups, and 3-step CSV bulk import up to 2,000 rows.',
      },
      {
        id: 'safari',
        type: 'fixed',
        isApi: false,
        title: 'iOS Safari Signature Rendering:',
        desc: 'Resolved cursive font clipping across Caveat, Dancing Script, Great Vibes, and Pacifico on mobile WebKit viewports.',
      },
    ],
    links: [
      { key: 'docs', label: 'Read Documentation', to: '/products/workflows', arrow: true },
      { key: 'app', label: 'Try in sign.nexgn.cloud', href: APP_URL, arrow: false },
    ],
  },
  {
    id: 'v1-3-0',
    version: 'V1.3.0',
    date: 'September 25, 2026',
    isoDate: '2026-09-25',
    major: false,
    hasShowcase: false,
    title: 'Nexgn Public Beta Launch',
    items: [
      {
        id: 'beta',
        type: 'added',
        isApi: true,
        title: '',
        desc: 'Launched Nexgn Public Beta with core PDF signature placement, SHA-256 Audit Certificates for external verification, and multi-signer email dispatch.',
      },
    ],
    links: [{ key: 'docs', label: 'Read Documentation', to: '/products/esignature', arrow: false }],
  },
  {
    id: 'v1-2-0',
    version: 'V1.2.0',
    date: 'August 14, 2026',
    isoDate: '2026-08-14',
    major: false,
    hasShowcase: false,
    title: 'Google Drive BYOS Sync, TOTP 2FA & Sub-Admin RBAC',
    items: [
      {
        id: 'byosSync',
        type: 'added',
        isApi: false,
        title: 'Automatic Google Drive Routing:',
        desc: 'Connected workspaces deposit completed PDFs and SHA-256 Audit Certificates directly into team folders on completion without vendor lock-in.',
      },
      {
        id: 'totp',
        type: 'added',
        isApi: true,
        title: 'Workspace RBAC & TOTP Verification:',
        desc: 'Shipped granular Sub-Admin permission scopes, session token rotation, and authenticator-app 2FA across workspace roles.',
      },
    ],
    links: [{ key: 'docs', label: 'Read Security Docs', to: '/trust/security', arrow: true }],
  },
  {
    id: 'v1-1-0',
    version: 'V1.1.0',
    date: 'July 02, 2026',
    isoDate: '2026-07-02',
    major: false,
    hasShowcase: false,
    title: 'REST API v2 Sandbox, Embedded Signing & SHA-256 Hash Engine',
    items: [
      {
        id: 'rest',
        type: 'added',
        isApi: true,
        title: 'JSON REST API & Node/React SDKs:',
        desc: 'Released test-key (`nxg_test_`) sandbox environments alongside single-use embedded signing sessions for SaaS iframe integrations.',
      },
      {
        id: 'sha256',
        type: 'improved',
        isApi: false,
        title: 'External SHA-256 Document Hashing:',
        desc: 'Added deterministic SHA-256 checksum computation over finalized PDFs paired with UTC timestamps and IPv4/IPv6 telemetry for external hash checks.',
      },
    ],
    links: [{ key: 'docs', label: 'Explore API Reference', to: '/developers/api-reference', arrow: true }],
  },
];

const INITIAL_VISIBLE = 3;

const buildRssXml = (releases, lng) => {
  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  const itemsXml = releases
    .map((r) => {
      const summary = r.items
        .map((i) => `${i.badge}: ${i.titleDisplay || i.title} ${i.descDisplay || i.desc}`.trim())
        .join(' | ');
      return `  <item>
    <title>${esc(`${r.version} — ${r.titleDisplay || r.title}`)}</title>
    <link>https://nexgn.cloud/${lng}/changelog#${r.id}</link>
    <guid>https://nexgn.cloud/${lng}/changelog#${r.id}</guid>
    <pubDate>${new Date(`${r.isoDate}T00:00:00Z`).toUTCString()}</pubDate>
    <description>${esc(summary)}</description>
  </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Nexgn Product Changelog</title>
  <link>https://nexgn.cloud/${lng}/changelog</link>
  <description>Transparent platform releases, VaultLink storage upgrades, and API updates from Nexgn.</description>
  <language>${lng}</language>
${itemsXml}
</channel>
</rss>`;
};

const V2ShowcasePreview = ({ tr }) => (
  <div className={styles.showcaseFrame} data-c="showcase">
    <div className={styles.showcaseInner}>
      <div className={styles.showcaseTop}>
        <div className={styles.windowDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className={styles.showcasePill}>
          <FiZap aria-hidden="true" />
          <span>{tr('showcase.badge', 'Nexgn V2 · Studio + VaultLink')}</span>
        </span>
      </div>

      <div className={styles.showcaseGrid}>
        <div className={styles.showcaseTile}>
          <span className={styles.tileIcon} aria-hidden="true">
            <FiFolder />
          </span>
          <p className={styles.tileLabel}>{tr('showcase.c1.eyebrow', 'STORAGE HUB')}</p>
          <h3 className={styles.tileTitle}>{tr('showcase.c1.title', 'VaultLink BYOS')}</h3>
          <p className={styles.tileDesc}>
            {tr('showcase.c1.desc', '1-click Google Drive OAuth sync with zero lock-in.')}
          </p>
        </div>

        <div className={styles.showcaseTile}>
          <span className={styles.tileIcon} aria-hidden="true">
            <FiFileText />
          </span>
          <p className={styles.tileLabel}>{tr('showcase.c2.eyebrow', '2-STEP WORKFLOW')}</p>
          <h3 className={styles.tileTitle}>{tr('showcase.c2.title', 'Unified Document Studio')}</h3>
          <p className={styles.tileDesc}>
            {tr('showcase.c2.desc', 'Multi-PDF reorder, sequential routing & auto-reminders.')}
          </p>
        </div>

        <div className={styles.showcaseTile}>
          <span className={styles.tileIcon} aria-hidden="true">
            <FiShield />
          </span>
          <p className={styles.tileLabel}>{tr('showcase.c3.eyebrow', 'COMPLIANCE')}</p>
          <h3 className={styles.tileTitle}>{tr('showcase.c3.title', 'Enterprise RBAC & INR')}</h3>
          <p className={styles.tileDesc}>
            {tr('showcase.c3.desc', 'Role isolation, GST tax invoices & HMAC-SHA256 webhooks.')}
          </p>
        </div>
      </div>

      <div className={styles.showcaseFoot}>
        <span>
          <FiLock aria-hidden="true" /> {tr('showcase.footLeft', 'AES-256-GCM · Zero AI Retention')}
        </span>
        <span>
          <FiCode aria-hidden="true" /> {tr('showcase.footRight', 'v2/webhooks · 40% less canvas RAM')}
        </span>
      </div>
    </div>
  </div>
);

const Changelog = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const location = useLocation();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const withLng = (path) => `/${currentLng}${path.startsWith('/') ? path : `/${path}`}`;
  const tr = useCallback(
    (key, fallback, opts) => t(`changelog.${key}`, { defaultValue: fallback, ...opts }),
    [t]
  );

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [rssOpen, setRssOpen] = useState(false);

  const rootRef = useRef(null);

  const localizedReleases = useMemo(
    () =>
      RELEASES.map((rel) => ({
        ...rel,
        dateDisplay: tr(`releases.${rel.id}.date`, rel.date),
        majorLabel: rel.major ? tr('majorBadge', 'MAJOR RELEASE') : null,
        titleDisplay: tr(`releases.${rel.id}.title`, rel.title),
        items: rel.items.map((item) => ({
          ...item,
          badge: tr(`badges.${item.type}`, BADGE_LABELS[item.type]),
          titleDisplay: item.title ? tr(`releases.${rel.id}.items.${item.id}.title`, item.title) : '',
          descDisplay: tr(`releases.${rel.id}.items.${item.id}.desc`, item.desc),
        })),
        links: rel.links.map((lk) => ({
          ...lk,
          labelDisplay: tr(`releases.${rel.id}.links.${lk.key}`, lk.label),
        })),
      })),
    [tr]
  );

  const isFiltering = activeFilter !== 'all' || searchQuery.trim().length > 0;

  const filteredReleases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedReleases
      .map((rel) => {
        const versionHit =
          rel.version.toLowerCase().includes(q) ||
          rel.titleDisplay.toLowerCase().includes(q) ||
          rel.dateDisplay.toLowerCase().includes(q);

        const matchingItems = rel.items.filter((item) => {
          const catMatch =
            activeFilter === 'all' ||
            (activeFilter === 'api' ? item.isApi : item.type === activeFilter);
          if (!catMatch) return false;
          if (!q) return true;
          return (
            versionHit ||
            item.titleDisplay.toLowerCase().includes(q) ||
            item.descDisplay.toLowerCase().includes(q) ||
            item.badge.toLowerCase().includes(q)
          );
        });

        if (matchingItems.length === 0) return null;
        return { ...rel, items: matchingItems };
      })
      .filter(Boolean);
  }, [localizedReleases, activeFilter, searchQuery]);

  const displayedReleases = isFiltering ? filteredReleases : filteredReleases.slice(0, visibleCount);
  const hasMore = !isFiltering && visibleCount < filteredReleases.length;

  // Scroll to release anchor if hash present (#v2-0-0, #v1-4-0, etc.)
  useEffect(() => {
    const hash = location.hash?.replace(/^#/, '');
    if (!hash) return;
    const idx = RELEASES.findIndex((r) => r.id === hash);
    if (idx >= INITIAL_VISIBLE) setVisibleCount(RELEASES.length);
    const id = setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => clearTimeout(id);
  }, [location.hash]);

  // Hero & Scroll animations (GSAP, skipped automatically when reduced-motion is set)
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const bar = root.querySelector('[data-c="progress"]');
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
        });
      }

      const hero = root.querySelector('[data-c="hero"]');
      if (hero) {
        const els = gsap.utils.toArray(hero.querySelectorAll('[data-c="hr"]'));
        gsap.fromTo(
          els,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08, ease: 'expo.out', clearProps: 'transform' }
        );
      }

      const showcase = root.querySelector('[data-c="showcase"]');
      if (showcase) {
        gsap.fromTo(
          showcase,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: showcase, start: 'top 90%', once: true },
          }
        );
      }
    });

    return () => mm.revert();
  }, [currentLng]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeFilter, searchQuery, visibleCount]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleCopyPermalink = (relId) => {
    const url = `${window.location.origin}/${currentLng}/changelog#${relId}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(relId);
    setTimeout(() => setCopiedId((prev) => (prev === relId ? null : prev)), 2000);
  };

  const handleDownloadRss = () => {
    const xml = buildRssXml(localizedReleases, currentLng);
    const blob = new Blob([xml], { type: 'application/rss+xml;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = `nexgn-changelog-${currentLng}.xml`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(href);
    setRssOpen(true);
    setTimeout(() => setRssOpen(false), 4000);
  };

  const seoTitle = tr('seo.title', "Product Changelog — What's New | Nexgn");
  const seoDescription = tr(
    'seo.description',
    'Follow every Nexgn release transparently: VaultLink BYOS storage, Unified Document Studio, 7-Tab Lifecycle Command Center, INR GST billing, and API upgrades.'
  );
  const pageUrl = `https://nexgn.cloud/${currentLng}/changelog`;

  const schema = {
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seoTitle,
        description: seoDescription,
        inLanguage: currentLng,
        isPartOf: { '@id': 'https://nexgn.cloud/#website' },
        about: { '@id': ORGANIZATION_ID },
      },
      buildBreadcrumbs(currentLng, [
        { name: tr('breadcrumb.home', 'Home'), url: '/' },
        { name: tr('breadcrumb.changelog', 'Changelog'), url: '/changelog' },
      ]),
      {
        '@type': 'ItemList',
        name: tr('seo.listName', 'Nexgn Release History'),
        numberOfItems: localizedReleases.length,
        itemListElement: localizedReleases.map((r, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${r.version}: ${r.titleDisplay}`,
          url: `${pageUrl}#${r.id}`,
        })),
      },
    ],
  };

  return (
    <div className={styles.page} ref={rootRef}>
      <div className={styles.progress} data-c="progress" aria-hidden="true" />
      <SEOHead title={seoTitle} description={seoDescription} url="/changelog" schema={schema} />

      {/* ============ 1. DARK HERO ============ */}
      <section className={styles.hero} data-c="hero">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow} data-c="hr">
              {tr('hero.eyebrow', 'PRODUCT UPDATES')}
            </p>
            <h1 className={styles.heroTitle} data-c="hr">
              {tr('hero.title', "What's new in Nexgn.")}
            </h1>
            <p className={styles.heroLead} data-c="hr">
              {tr(
                'hero.lead',
                'Every platform release, VaultLink integration, API upgrade, and performance improvement shipped transparently.'
              )}
            </p>

            <div className={styles.heroActions} data-c="hr">
              <form onSubmit={handleSubscribe} className={styles.subscribeForm}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tr('hero.emailPh', 'Enter your work email')}
                  aria-label={tr('hero.emailLabel', 'Work email address')}
                  className={styles.subscribeInput}
                />
                <button type="submit" className={styles.subscribeBtn}>
                  {tr('hero.subscribe', 'Subscribe to updates')}
                </button>
              </form>

              <div className={styles.heroUtility}>
                <button type="button" onClick={handleDownloadRss} className={styles.rssBtn}>
                  <FiRss className={styles.rssIcon} aria-hidden="true" />
                  <span>{tr('hero.rss', 'RSS Feed')}</span>
                </button>
                <Link to={withLng('/developers/api-reference')} className={styles.apiLink}>
                  {tr('hero.apiLink', 'API Changelog')}
                </Link>
              </div>
            </div>

            {subscribed && (
              <p className={styles.heroStatus} role="status" aria-live="polite">
                <FiCheck aria-hidden="true" />
                <span>
                  {tr('hero.subscribed', 'Subscribed — you will receive release digests for major updates.')}
                </span>
              </p>
            )}
            {rssOpen && (
              <p className={styles.heroStatus} role="status" aria-live="polite">
                <FiRss aria-hidden="true" />
                <span>
                  {tr('hero.rssDownloaded', 'RSS feed downloaded (nexgn-changelog XML).')}
                </span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ============ 2. FILTER & SEARCH BAR ============ */}
      <div className={styles.filterBarWrap}>
        <div className={styles.container}>
          <div className={styles.filterBar}>
            <div
              className={styles.filterTabs}
              role="tablist"
              aria-label={tr('filters.ariaLabel', 'Filter changelog updates by type')}
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`${styles.filterTab} ${active ? styles.filterTabActive : ''}`}
                  >
                    {tab.dot && (
                      <span
                        className={`${styles.filterDot} ${styles[`dot_${tab.dot}`]}`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{tr(`filters.${tab.key}`, tab.label)}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.searchWrap}>
              <FiSearch className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('search.placeholder', 'Search releases...')}
                aria-label={tr('search.ariaLabel', 'Search releases')}
                className={styles.searchInput}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={styles.searchClear}
                  aria-label={tr('search.clear', 'Clear search')}
                >
                  <FiX aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ============ 3. TIMELINE FEED ============ */}
      <section className={styles.feedSection} aria-label={tr('feedAria', 'Release timeline')}>
        <div className={styles.container}>
          {displayedReleases.length === 0 ? (
            <div className={styles.emptyState}>
              <h2 className={styles.emptyTitle}>
                {tr('empty.title', 'No matching releases found')}
              </h2>
              <p className={styles.emptyDesc}>
                {tr(
                  'empty.desc',
                  'Try clearing your filter or searching another keyword like VaultLink, webhooks, or Razorpay.'
                )}
              </p>
              <button
                type="button"
                className={styles.loadMoreBtn}
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
              >
                {tr('empty.reset', 'Reset filters')}
              </button>
            </div>
          ) : (
            <div className={styles.releaseList}>
              {displayedReleases.map((rel) => (
                <article key={rel.id} id={rel.id} className={styles.releaseRow}>
                  {/* Sticky Version Sidebar */}
                  <aside className={styles.versionRail}>
                    <div className={styles.versionSticky}>
                      <div className={styles.versionTop}>
                        <span className={styles.versionBadge}>{rel.version}</span>
                        {rel.majorLabel && (
                          <span className={styles.majorBadge}>{rel.majorLabel}</span>
                        )}
                      </div>
                      <time dateTime={rel.isoDate} className={styles.releaseDate}>
                        {rel.dateDisplay}
                      </time>
                      <button
                        type="button"
                        onClick={() => handleCopyPermalink(rel.id)}
                        className={styles.permalinkBtn}
                        title={tr('copyLink', 'Copy link to release')}
                      >
                        <FiHash aria-hidden="true" />
                        <span>
                          {copiedId === rel.id
                            ? tr('copied', 'Copied!')
                            : rel.version.toLowerCase()}
                        </span>
                        <FiCopy className={styles.copyMini} aria-hidden="true" />
                      </button>
                    </div>
                  </aside>

                  {/* Right Content Column */}
                  <div className={styles.releaseBody}>
                    <h2 className={styles.releaseHeading}>{rel.titleDisplay}</h2>

                    {rel.hasShowcase && <V2ShowcasePreview tr={tr} />}

                    <ul className={styles.changeList}>
                      {rel.items.map((item) => (
                        <li key={item.id} className={styles.changeRow}>
                          <div className={styles.changeBadgeCol}>
                            <span className={`${styles.typeBadge} ${styles[`badge_${item.type}`]}`}>
                              {item.badge}
                            </span>
                          </div>
                          <p className={styles.changeText}>
                            {item.titleDisplay && (
                              <strong className={styles.changeTitle}>{item.titleDisplay} </strong>
                            )}
                            <span>{item.descDisplay}</span>
                          </p>
                        </li>
                      ))}
                    </ul>

                    {rel.links?.length > 0 && (
                      <nav className={styles.releaseLinks} aria-label={`${rel.version} links`}>
                        {rel.links.map((lk) =>
                          lk.href ? (
                            <a
                              key={lk.key}
                              href={lk.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.releaseLink}
                            >
                              <span>{lk.labelDisplay}</span>
                              {lk.arrow && <FiArrowRight aria-hidden="true" />}
                            </a>
                          ) : (
                            <Link key={lk.key} to={withLng(lk.to)} className={styles.releaseLink}>
                              <span>{lk.labelDisplay}</span>
                              {lk.arrow && <FiArrowRight aria-hidden="true" />}
                            </Link>
                          )
                        )}
                      </nav>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {hasMore && (
            <div className={styles.loadMoreWrap}>
              <button
                type="button"
                onClick={() => setVisibleCount(RELEASES.length)}
                className={styles.loadMoreBtn}
              >
                {tr('loadOlder', 'Load older versions')}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============ 4. BOTTOM DUAL CALLOUT CARD ============ */}
      <section className={styles.calloutSection}>
        <div className={styles.container}>
          <div className={styles.calloutCard}>
            <div className={styles.calloutCell}>
              <p className={styles.calloutPrompt}>
                {tr('callout.leftPrompt', "Curious what's shipping next?")}
              </p>
              <Link to={withLng('/roadmap')} className={styles.calloutLink}>
                <span>{tr('callout.leftCta', 'Explore Product Roadmap')}</span>
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.calloutCell}>
              <p className={styles.calloutPrompt}>
                {tr('callout.rightPrompt', 'Building automated workflows?')}
              </p>
              <Link to={withLng('/developers/api-reference')} className={styles.calloutLink}>
                <span>{tr('callout.rightCta', 'Explore API & Webhooks')}</span>
                <FiChevronRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Changelog;