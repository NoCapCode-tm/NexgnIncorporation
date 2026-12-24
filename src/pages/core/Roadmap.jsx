import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight, FiCheck, FiCheckCircle, FiX } from 'react-icons/fi';
import { SEOHead, ORGANIZATION_ID, buildBreadcrumbs } from '../../components/seo/SEOHead';
import styles from './Roadmap.module.css';

gsap.registerPlugin(ScrollTrigger);

const LANGS = ['en', 'es', 'hi'];
const FORM_URL = 'https://formspree.io/f/xjywppnd';
const STORAGE_KEY = 'nexgn_roadmap_upvotes_v1';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const AREA_FILTERS = [
  { key: 'ALL', label: 'All Areas' },
  { key: 'COMPLIANCE', label: 'Compliance & Security' },
  { key: 'VAULTLINK', label: 'VaultLink Storage' },
  { key: 'WORKFLOWS', label: 'Workflows & Templates' },
  { key: 'ENTERPRISE', label: 'Enterprise & SSO' },
  { key: 'DEVELOPERS', label: 'Developers & API' },
  { key: 'INTEGRATIONS', label: 'Integrations' },
];

const COLUMNS = [
  {
    key: 'NOW',
    badge: 'NOW',
    timeframe: 'In Active Development',
    caption: 'Actively in engineering & QA.',
    dotTone: 'green',
  },
  {
    key: 'NEXT',
    badge: 'NEXT',
    timeframe: 'Planned · 3–6 months',
    caption: 'Scoped and queued for upcoming sprints.',
    dotTone: 'teal',
  },
  {
    key: 'LATER',
    badge: 'LATER',
    timeframe: 'Exploratory · 6–12+ months',
    caption: 'Under research & customer discovery.',
    dotTone: 'slate',
  },
];

const ROADMAP_ITEMS = [
  // NOW (4)
  {
    id: 'dpdp-toolkit',
    column: 'NOW',
    area: 'COMPLIANCE',
    areaLabel: 'COMPLIANCE',
    planLabel: 'All Plans',
    title: 'DPDP Act 2025 Compliance Toolkit',
    description:
      "Automated consent overlays, purpose-limitation logs, and Data Principal request helpers engineered specifically for India's Digital Personal Data Protection Rules 2025.",
    metaTag: 'India & Global',
    baseUpvotes: 141,
    updatedAt: 20261204,
  },
  {
    id: 'vaultlink-onedrive-dropbox',
    column: 'NOW',
    area: 'VAULTLINK',
    areaLabel: 'VAULTLINK',
    planLabel: 'All Plans',
    title: 'VaultLink: Dropbox & Microsoft OneDrive Connectors',
    description:
      'Expanding Bring Your Own Storage beyond Google Drive so Microsoft 365 and Dropbox teams can auto-archive signed PDFs and Audit Certificates natively.',
    metaTag: '',
    baseUpvotes: 118,
    updatedAt: 20261202,
  },
  {
    id: 'dev-sandbox-mode',
    column: 'NOW',
    area: 'DEVELOPERS',
    areaLabel: 'DEVELOPERS',
    planLabel: 'All Plans',
    title: 'Advanced Developer Sandbox Mode',
    description:
      'Dedicated zero-quota testing environment with watermarked PDFs, mock signer flows, and one-click webhook failure/retry simulation (200, 429, 500).',
    metaTag: 'API v2',
    baseUpvotes: 96,
    updatedAt: 20261129,
  },
  {
    id: 'mobile-signer-polish',
    column: 'NOW',
    area: 'WORKFLOWS',
    areaLabel: 'WORKFLOWS',
    planLabel: 'All Plans',
    title: 'External Signer Mobile Experience Polish',
    description:
      'Thumb-zone guided signing stepper, instant SMS/OTP autofill, and ultra-fast mobile PDF pinch-zoom for zero-account recipients.',
    metaTag: '',
    baseUpvotes: 84,
    updatedAt: 20261125,
  },

  // NEXT (4)
  {
    id: 'enterprise-sso-saml',
    column: 'NEXT',
    area: 'ENTERPRISE',
    areaLabel: 'ENTERPRISE',
    planLabel: 'Enterprise',
    title: 'Enterprise SSO & SAML 2.0',
    description:
      'Direct single sign-on and SCIM directory provisioning for Okta, Microsoft Entra ID, and Google Workspace IT administrators.',
    metaTag: '',
    baseUpvotes: 129,
    updatedAt: 20261201,
  },
  {
    id: 'bulk-send-csv',
    column: 'NEXT',
    area: 'WORKFLOWS',
    areaLabel: 'WORKFLOWS',
    planLabel: 'Business+',
    title: 'Bulk Send via CSV Dispatch',
    description:
      'Upload a CSV of up to 500 recipients against any saved Template to generate and track 500 individualized signature requests in a single batch.',
    metaTag: 'HR & Sales',
    baseUpvotes: 108,
    updatedAt: 20261127,
  },
  {
    id: 'native-app-integrations',
    column: 'NEXT',
    area: 'INTEGRATIONS',
    areaLabel: 'INTEGRATIONS',
    planLabel: 'Starter+',
    title: 'Native App Integrations (Slack, Zapier, HubSpot & Zoho CRM)',
    description:
      'Trigger agreement creation directly from CRM deals, receive live signature alerts in Slack channels, and automate post-signature actions across 5,000+ apps.',
    metaTag: '',
    baseUpvotes: 94,
    updatedAt: 20261122,
  },
  {
    id: 'partner-reseller-portal',
    column: 'NEXT',
    area: 'ENTERPRISE',
    areaLabel: 'ENTERPRISE',
    planLabel: 'Business',
    title: 'Partner & Agency Reseller Portal',
    description:
      'Dedicated multi-workspace dashboard for consulting agencies, legal-ops integrators, and Technology ISVs managing client accounts and revenue share.',
    metaTag: '',
    baseUpvotes: 74,
    updatedAt: 20261119,
  },

  // LATER (3)
  {
    id: 'aadhaar-esign-epramaan',
    column: 'LATER',
    area: 'COMPLIANCE',
    areaLabel: 'COMPLIANCE',
    planLabel: 'India Enterprise',
    title: 'Aadhaar eSign & e-Pramaan Integration',
    description:
      'Native ASP/eSign gateway support for regulated Indian government, BFSI, and statutory instruments requiring Aadhaar-authenticated digital signatures.',
    metaTag: '',
    baseUpvotes: 112,
    updatedAt: 20261130,
  },
  {
    id: 'byob-aws-gcs-azure',
    column: 'LATER',
    area: 'VAULTLINK',
    areaLabel: 'VAULTLINK',
    planLabel: 'Custom',
    title: 'Enterprise Bring Your Own Bucket (AWS S3 / GCS / Azure Blob)',
    description:
      'Direct customer-managed cloud bucket archiving with KMS customer-managed encryption keys (CMEK) for regulated enterprises.',
    metaTag: '',
    baseUpvotes: 88,
    updatedAt: 20261121,
  },
  {
    id: 'multi-language-translation',
    column: 'LATER',
    area: 'WORKFLOWS',
    areaLabel: 'WORKFLOWS',
    planLabel: 'Business+',
    title: 'Multi-Language Auto-Translation',
    description:
      'Automatic regional and international signer UI localization across 15+ languages while preserving immutable legal contract text.',
    metaTag: '',
    baseUpvotes: 76,
    updatedAt: 20261115,
  },
];

const SHIPPED_MILESTONES = [
  {
    version: 'V2.0.0',
    title: 'VaultLink BYOS, Unified Send Studio & INR/GST Billing',
    summary: 'Google Drive OAuth storage, zero-retention AI templates, and virtualized 100+ page PDF rendering.',
    anchor: 'v2-0-0',
  },
  {
    version: 'V1.4.0',
    title: '7-Tab Lifecycle Command Center & CSV Contact Directory',
    summary: 'Slide-over SHA-256 Audit Drawer, E.164 contacts, and iOS Safari signature polish.',
    anchor: 'v1-4-0',
  },
  {
    version: 'V1.2.0',
    title: 'Automatic Google Drive Routing, TOTP 2FA & Sub-Admin RBAC',
    summary: 'Granular workspace roles, authenticator 2FA, and HMAC-SHA256 webhooks.',
    anchor: 'v1-2-0',
  },
];

const readStoredUpvotes = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : ['dpdp-toolkit'];
    return Array.isArray(parsed) ? parsed : ['dpdp-toolkit'];
  } catch {
    return ['dpdp-toolkit'];
  }
};

const Roadmap = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'roadmapPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const rootRef = useRef(null);
  const shippedRef = useRef(null);

  const [areaFilter, setAreaFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('upvotes'); // upvotes | recent
  const [showShipped, setShowShipped] = useState(false);
  const [upvotedIds, setUpvotedIds] = useState(['dpdp-toolkit']);

  // Feature Request Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [reqForm, setReqForm] = useState({
    email: '',
    area: 'Workflows & Templates',
    title: '',
    details: '',
  });
  const [reqState, setReqState] = useState('idle');

  useEffect(() => {
    setUpvotedIds(readStoredUpvotes());
  }, []);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroEls = gsap.utils.toArray(root.querySelectorAll('[data-rm="hero-item"]'));
      if (heroEls.length) {
        gsap.fromTo(
          heroEls,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'transform,opacity,visibility',
          }
        );
      }

      const cols = gsap.utils.toArray(root.querySelectorAll('[data-rm="col"]'));
      if (cols.length) {
        gsap.fromTo(
          cols,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: root.querySelector('[data-rm="board"]'),
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [currentLng]);

  const toggleUpvote = (id) => {
    setUpvotedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore quota errors */
      }
      return next;
    });
  };

  const handleToggleShipped = () => {
    setShowShipped((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          shippedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
      }
      return next;
    });
  };

  const itemsByColumn = useMemo(() => {
    const grouped = { NOW: [], NEXT: [], LATER: [] };
    ROADMAP_ITEMS.forEach((item) => {
      if (areaFilter !== 'ALL' && item.area !== areaFilter) return;
      const isUpvoted = upvotedIds.includes(item.id);
      const totalVotes = item.baseUpvotes + (isUpvoted ? 1 : 0);
      grouped[item.column].push({ ...item, isUpvoted, totalVotes });
    });

    Object.keys(grouped).forEach((colKey) => {
      grouped[colKey].sort((a, b) =>
        sortBy === 'recent' ? b.updatedAt - a.updatedAt : b.totalVotes - a.totalVotes
      );
    });

    return grouped;
  }, [areaFilter, sortBy, upvotedIds]);

  const handleFeatureSubmit = async (e) => {
    e.preventDefault();
    const email = reqForm.email.trim();
    const title = reqForm.title.trim();
    const details = reqForm.details.trim();
    if (!EMAIL_RE.test(email) || !title || !details) {
      setReqState('invalid');
      return;
    }

    setReqState('sending');
    try {
      const fd = new FormData();
      fd.set('email', email);
      fd.set('product_area', reqForm.area);
      fd.set('feature_title', title);
      fd.set('feature_details', details);
      fd.set('subject', `Nexgn Roadmap Request: ${title}`);

      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setReqState('done');
      setReqForm({
        email: '',
        area: 'Workflows & Templates',
        title: '',
        details: '',
      });
    } catch {
      setReqState('error');
    }
  };

  const seoTitle = tr('seo.title', 'Public Product Roadmap — Future of Agreements | Nexgn');
  const seoDescription = tr(
    'seo.description',
    'Track what Nexgn is building now, planning next, and exploring for future releases across DPDP compliance, VaultLink connectors, Enterprise SSO, and API v2.'
  );
  const pageUrl = `https://nexgn.cloud/${currentLng}/roadmap`;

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
        { name: tr('breadcrumb.roadmap', 'Product Roadmap'), url: '/roadmap' },
      ]),
      {
        '@type': 'ItemList',
        name: tr('seo.listName', 'Nexgn Public Roadmap Items'),
        numberOfItems: ROADMAP_ITEMS.length,
        itemListElement: ROADMAP_ITEMS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${item.column}: ${item.title}`,
          url: `${pageUrl}#${item.id}`,
        })),
      },
    ],
  };

  return (
    <div className={styles.page} ref={rootRef}>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={tr(
          'seo.keywords',
          'Nexgn roadmap, DPDP compliance eSignature, VaultLink OneDrive Dropbox, Enterprise SSO SAML, Bulk Send CSV, Aadhaar eSign'
        )}
        url="/roadmap"
        schema={schema}
      />

      {/* ============ 1. DARK HERO ============ */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow} data-rm="hero-item">
              {tr('hero.eyebrow', 'PUBLIC ROADMAP')}
            </p>
            <h1 className={styles.heroTitle} data-rm="hero-item">
              {tr('hero.title', 'Building the future of agreements.')}
            </h1>
            <p className={styles.heroLead} data-rm="hero-item">
              {tr(
                'hero.lead',
                'Track what our engineering team is building now, planning next, and exploring for the future. Upvote priorities or submit a request directly to Product.'
              )}
            </p>
            <div className={styles.heroActions} data-rm="hero-item">
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => {
                  setReqState('idle');
                  setModalOpen(true);
                }}
              >
                {tr('hero.primaryCta', 'Submit feature request')}
              </button>
              <Link to={withLng('/changelog')} className={styles.secondaryBtn}>
                <span>{tr('hero.secondaryCta', 'View shipped releases')}</span>
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. FILTER & SORT BAR ============ */}
      <section className={styles.boardSection} aria-label={tr('boardAria', 'Product roadmap board')}>
        <div className={styles.container}>
          <div className={styles.toolbar}>
            <div className={styles.areaPills} role="tablist" aria-label="Filter roadmap by product area">
              {AREA_FILTERS.map((area) => {
                const active = areaFilter === area.key;
                return (
                  <button
                    key={area.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.areaPill} ${active ? styles.areaPillActive : ''}`}
                    onClick={() => setAreaFilter(area.key)}
                  >
                    {tr(`areas.${area.key}`, area.label)}
                  </button>
                );
              })}
            </div>

            <div className={styles.sortControls}>
              <div className={styles.sortGroup} role="group" aria-label="Sort roadmap cards">
                <button
                  type="button"
                  className={`${styles.sortBtn} ${sortBy === 'upvotes' ? styles.sortBtnActive : ''}`}
                  onClick={() => setSortBy('upvotes')}
                >
                  {tr('sort.upvoted', 'Most Upvoted')}
                </button>
                <button
                  type="button"
                  className={`${styles.sortBtn} ${sortBy === 'recent' ? styles.sortBtnActive : ''}`}
                  onClick={() => setSortBy('recent')}
                >
                  {tr('sort.recent', 'Recently Updated')}
                </button>
              </div>

              <button
                type="button"
                aria-pressed={showShipped}
                className={`${styles.shippedPill} ${showShipped ? styles.shippedPillActive : ''}`}
                onClick={handleToggleShipped}
              >
                {tr('sort.shipped', 'Shipped')}
              </button>
            </div>
          </div>

          {showShipped && (
            <div ref={shippedRef} className={styles.shippedDrawer}>
              <div className={styles.shippedHead}>
                <div>
                  <span className={styles.shippedBadge}>
                    <FiCheckCircle aria-hidden="true" /> {tr('shippedUi.badge', 'Shipped Releases')}
                  </span>
                  <h2>{tr('shippedUi.heading', 'Recently delivered to production')}</h2>
                </div>
                <Link to={withLng('/changelog')} className={styles.changelogLink}>
                  <span>{tr('shippedUi.cta', 'Open full changelog')}</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.shippedGrid}>
                {SHIPPED_MILESTONES.map((rel) => (
                  <Link
                    key={rel.version}
                    to={withLng(`/changelog#${rel.anchor}`)}
                    className={styles.shippedCard}
                  >
                    <span className={styles.versionTag}>{rel.version}</span>
                    <h3>{tr(`shipped.${rel.anchor}.title`, rel.title)}</h3>
                    <p>{tr(`shipped.${rel.anchor}.summary`, rel.summary)}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ============ 3. THREE-COLUMN KANBAN BOARD ============ */}
          <div className={styles.kanbanGrid} data-rm="board">
            {COLUMNS.map((col) => {
              const items = itemsByColumn[col.key] || [];
              const colBadge = tr(`columns.${col.key}.badge`, col.badge);
              const colTimeframe = tr(`columns.${col.key}.timeframe`, col.timeframe);
              const colCaption = tr(`columns.${col.key}.caption`, col.caption);
              return (
                <section
                  key={col.key}
                  className={styles.column}
                  data-rm="col"
                  aria-label={`${colBadge} — ${colTimeframe}`}
                >
                  <header className={styles.colHeader}>
                    <div className={styles.colTitleBlock}>
                      <div className={styles.colTitleRow}>
                        <span
                          className={`${styles.colDot} ${styles[`dot_${col.dotTone}`]}`}
                          aria-hidden="true"
                        />
                        <span className={styles.colStage}>{colBadge}</span>
                        <span className={styles.colTimeframe}>{colTimeframe}</span>
                      </div>
                      <p className={styles.colCaption}>{colCaption}</p>
                    </div>
                    <span className={styles.countCircle}>{items.length}</span>
                  </header>

                  <div className={styles.cardStack}>
                    {items.length === 0 ? (
                      <div className={styles.emptyCol}>
                        <p>
                          {t(`${k}.emptyCol`, {
                            stage: colBadge,
                            defaultValue: `No items in ${colBadge} match this area filter.`,
                          })}
                        </p>
                      </div>
                    ) : (
                      items.map((item) => (
                        <article key={item.id} id={item.id} className={styles.itemCard}>
                          <div className={styles.cardTags}>
                            <span className={styles.areaTag}>{tr(`areaTags.${item.area}`, item.areaLabel)}</span>
                            <span className={styles.planTag}>{tr(`items.${item.id}.plan`, item.planLabel)}</span>
                          </div>

                          <h2 className={styles.itemTitle}>{tr(`items.${item.id}.title`, item.title)}</h2>
                          <p className={styles.itemDesc}>{tr(`items.${item.id}.desc`, item.description)}</p>

                          <div className={styles.cardFoot}>
                            <span className={styles.metaNote}>{item.metaTag ? tr(`items.${item.id}.meta`, item.metaTag) : ''}</span>
                            <button
                              type="button"
                              aria-pressed={item.isUpvoted}
                              className={`${styles.voteBtn} ${
                                item.isUpvoted ? styles.voteBtnActive : ''
                              }`}
                              onClick={() => toggleUpvote(item.id)}
                            >
                              <span className={styles.voteTri} aria-hidden="true">
                                ▲
                              </span>
                              <span>{item.totalVotes}</span>
                            </button>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </section>
              );
            })}
          </div>

          <p className={styles.disclaimer}>
            *
            {tr(
              'disclaimer',
              'Our roadmap reflects current product direction for transparency and planning purposes. Priorities and timelines may evolve based on customer feedback and regulatory updates.'
            )}
            *
          </p>
        </div>
      </section>

      {/* ============ 4. SUBMIT FEATURE REQUEST MODAL ============ */}
      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="feature-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <form
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleFeatureSubmit}
            noValidate
          >
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>{tr('modal.eyebrow', 'DIRECT TO PRODUCT')}</p>
                <h2 id="feature-modal-title">{tr('modal.title', 'Submit a Feature Request')}</h2>
              </div>
              <button
                type="button"
                className={styles.closeModalBtn}
                onClick={() => setModalOpen(false)}
                aria-label={tr('modal.closeAria', 'Close modal')}
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className={styles.fieldGroup}>
              <label>{tr('modal.areaLabel', 'Product Area')}</label>
              <div className={styles.modalAreaPills}>
                {AREA_FILTERS.filter((a) => a.key !== 'ALL').map((area) => {
                  const areaTranslated = tr(`areas.${area.key}`, area.label);
                  const selected = reqForm.area === area.label || reqForm.area === areaTranslated;
                  return (
                    <button
                      key={area.key}
                      type="button"
                      className={`${styles.modalAreaChip} ${
                        selected ? styles.modalAreaChipActive : ''
                      }`}
                      onClick={() => setReqForm((p) => ({ ...p, area: areaTranslated }))}
                    >
                      {areaTranslated}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="rm-email">{tr('modal.emailLabel', 'Work email *')}</label>
              <input
                id="rm-email"
                type="email"
                required
                placeholder="you@company.com"
                value={reqForm.email}
                onChange={(e) => {
                  setReqForm((p) => ({ ...p, email: e.target.value }));
                  if (reqState !== 'idle') setReqState('idle');
                }}
                className={styles.modalInput}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="rm-title">{tr('modal.titleLabel', 'Feature title *')}</label>
              <input
                id="rm-title"
                type="text"
                required
                placeholder={tr('modal.titlePh', 'e.g. SharePoint auto-archiving trigger on completion')}
                value={reqForm.title}
                onChange={(e) => {
                  setReqForm((p) => ({ ...p, title: e.target.value }));
                  if (reqState !== 'idle') setReqState('idle');
                }}
                className={styles.modalInput}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="rm-details">{tr('modal.detailsLabel', 'Workflow context & why it matters *')}</label>
              <textarea
                id="rm-details"
                rows={4}
                required
                placeholder={tr('modal.detailsPh', 'Describe your team workflow, compliance requirement, or expected impact...')}
                value={reqForm.details}
                onChange={(e) => {
                  setReqForm((p) => ({ ...p, details: e.target.value }));
                  if (reqState !== 'idle') setReqState('idle');
                }}
                className={styles.modalTextarea}
              />
            </div>

            {reqState === 'invalid' && (
              <p className={styles.modalError} role="alert">
                {tr('modal.invalid', 'Please provide a valid work email, feature title, and workflow details.')}
              </p>
            )}
            {reqState === 'error' && (
              <p className={styles.modalError} role="alert">
                {tr('modal.error', 'Could not submit right now. Write to help@nexgn.cloud anytime.')}
              </p>
            )}
            {reqState === 'done' && (
              <p className={styles.modalSuccess} role="status">
                <FiCheck aria-hidden="true" /> {tr('modal.done', 'Request logged directly for Nexgn Product triage!')}
              </p>
            )}

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalCancelBtn}
                onClick={() => setModalOpen(false)}
              >
                {tr('modal.cancel', 'Close')}
              </button>
              <button
                type="submit"
                className={styles.modalSubmitBtn}
                disabled={reqState === 'sending'}
              >
                {reqState === 'sending' ? tr('modal.sending', 'Submitting...') : tr('modal.submit', 'Submit request')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Roadmap;
