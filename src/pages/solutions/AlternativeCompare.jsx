import React, { useMemo, useRef, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiActivity,
  FiAlertTriangle,
  FiArrowRight,
  FiAward,
  FiCheck,
  FiSearch,
  FiShield,
  FiSliders,
  FiX,
} from 'react-icons/fi';
import {
  SEOHead,
  buildBreadcrumbs,
  buildArticleNode,
  buildSoftwareApplicationNode,
  buildSpeakableNode,
} from '../../components/seo/SEOHead';
import { buildProductNode } from '../../utils/productSchema';
import CtaBanner from '../../components/common/CtaBanner';
import useSecurityAnimations from '../../hooks/useSecurityAnimations';
import {
  COMPETITORS,
  COMPETITORS_MAP,
  COMPETITOR_CATEGORIES,
  NEXGN_BASELINE,
  NEXGN_HONEST_TRADEOFFS,
  SUSTAINABILITY_PILLARS,
} from './competitorsData';
import styles from './AlternativeCompare.module.css';

const LANGS = ['en', 'es', 'hi'];
const SIGNUP_URL = 'https://sign.nexgn.cloud/signup/';
const LOGIN_URL = 'https://sign.nexgn.cloud/login/';

const clipSeoText = (str, max) => {
  const s = String(str || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  return (sp > Math.floor(max * 0.55) ? cut.slice(0, sp) : cut).replace(/[\s.,;:—–&-]+$/u, '');
};

const localizeCompetitor = (t, c) => {
  if (!c) return c;
  const ck = `alternatives.competitors.${c.slug}`;
  return {
    ...c,
    categoryLabel: t(`alternatives.categories.${c.category}`, c.category),
    tagline: t(`${ck}.tagline`, c.tagline),
    startingPrice: t(`${ck}.startingPrice`, c.startingPrice),
    envelopeCap: t(`${ck}.envelopeCap`, c.envelopeCap),
    overageTrap: t(`${ck}.overageTrap`, c.overageTrap),
    apiBarrier: t(`${ck}.apiBarrier`, c.apiBarrier),
    hiddenTraps: (c.hiddenTraps || []).map((trap, i) => t(`${ck}.hiddenTraps.h${i + 1}`, trap)),
    whereCompetitorWins: t(`${ck}.whereCompetitorWins`, c.whereCompetitorWins),
    bestForCompetitor: t(`${ck}.bestForCompetitor`, c.bestForCompetitor),
    sustainabilityNote: t(`${ck}.sustainabilityNote`, c.sustainabilityNote),
    techStack: t(`${ck}.techStack`, c.techStack),
    faqs: (c.faqs || []).map((f, i) => ({
      q: t(`${ck}.faqs.f${i + 1}.q`, f.q),
      a: t(`${ck}.faqs.f${i + 1}.a`, f.a),
    })),
  };
};

const getLocalizedBaseline = (t) => ({
  name: t('alternatives.baseline.name', NEXGN_BASELINE.name),
  pricingTransparency: t('alternatives.baseline.pricingTransparency', NEXGN_BASELINE.pricingTransparency),
  envelopeModel: t('alternatives.baseline.envelopeModel', NEXGN_BASELINE.envelopeModel),
  overageFees: t('alternatives.baseline.overageFees', NEXGN_BASELINE.overageFees),
  signerFriction: t('alternatives.baseline.signerFriction', NEXGN_BASELINE.signerFriction),
  apiAccess: t('alternatives.baseline.apiAccess', NEXGN_BASELINE.apiAccess),
  storageOwnership: t('alternatives.baseline.storageOwnership', NEXGN_BASELINE.storageOwnership),
  aiPrivacy: t('alternatives.baseline.aiPrivacy', NEXGN_BASELINE.aiPrivacy),
  securityStack: t('alternatives.baseline.securityStack', NEXGN_BASELINE.securityStack),
  sustainabilityPractice: t('alternatives.baseline.sustainabilityPractice', NEXGN_BASELINE.sustainabilityPractice),
});

const getLocalizedTradeoffs = (t) =>
  NEXGN_HONEST_TRADEOFFS.map((item, i) => ({
    title: t(`alternatives.tradeoffs.t${i + 1}.title`, item.title),
    detail: t(`alternatives.tradeoffs.t${i + 1}.detail`, item.detail),
  }));

const getLocalizedSustain = (t) =>
  SUSTAINABILITY_PILLARS.map((p, i) => ({
    metric: t(`alternatives.sustainPillars.p${i + 1}.metric`, p.metric),
    legacyProblem: t(`alternatives.sustainPillars.p${i + 1}.legacyProblem`, p.legacyProblem),
    nexgnApproach: t(`alternatives.sustainPillars.p${i + 1}.nexgnApproach`, p.nexgnApproach),
  }));

/* Reuse core/trust hero backdrop if present; falls back cleanly to dark architectural gradient */
const coreContext = require.context('../../assets/core', false, /\.(png|jpe?g|webp|avif|svg)$/i);
const findCoreImage = (name) => {
  const key = coreContext
    .keys()
    .find((k) => k.replace(/^\.\//, '').replace(/\.[^.]+$/, '').toLowerCase() === name);
  if (!key) return null;
  const mod = coreContext(key);
  return (mod && mod.default) || mod;
};
const HERO_IMAGE = findCoreImage('pricing-hero') || findCoreImage('workflow');

/* Masked headline words (animated by useSecurityAnimations) */
const Words = ({ text }) =>
  String(text)
    .split(' ')
    .filter(Boolean)
    .map((w, i, all) => (
      <React.Fragment key={`${w}-${i}`}>
        <span className={styles.wMask}>
          <span className={styles.wIn} data-s="w">
            {w}
          </span>
        </span>
        {i < all.length - 1 ? ' ' : null}
      </React.Fragment>
    ));

/* =====================================================================
   PART 1: HUB VIEW (/en/alternatives) — All 24 Platforms Directory & Matrix
   ===================================================================== */
const AlternativesHub = ({ currentLng }) => {
  const { t } = useTranslation();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const rootRef = useRef(null);
  const withLng = (p) => `/${currentLng}${p}`;

  useSecurityAnimations(rootRef, { lng: `${currentLng}-hub` });

  const localizedCompetitors = useMemo(
    () => COMPETITORS.map((c) => localizeCompetitor(t, c)),
    [t]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return localizedCompetitors.filter((c) => {
      const catMatch = category === 'all' || c.category === category;
      const textMatch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.bestForCompetitor.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, search, localizedCompetitors]);

  const tradeoffs = useMemo(() => getLocalizedTradeoffs(t), [t]);
  const sustainPillars = useMemo(() => getLocalizedSustain(t), [t]);

  const seoTitle = t('alternatives.seo.title', 'Compare vs 24 eSignature Platforms (2026) | Nexgn');
  const seoDescription = t(
    'alternatives.seo.description',
    'Honest side-by-side comparison against DocuSign, Adobe Sign, PandaDoc, Zoho Sign & 20 more tools: API caps, hidden fees, BYOS privacy & trade-offs.'
  );
  const hubUrl = `https://nexgn.cloud/${currentLng}/alternatives`;

  const hubFaqs = [
    {
      q: t('alternatives.hubFaqs.q1', 'What is the best transparent alternative to DocuSign and Adobe Sign?'),
      a: t(
        'alternatives.hubFaqs.a1',
        'Nexgn offers flat-rate pricing ($0 Free, $9 Starter, $19/mo Business with 15 seats and unlimited envelopes), zero overage penalties, Google Drive BYOS storage ownership, and AES-256 encryption + external SHA-256 hash verification.'
      ),
    },
    {
      q: t('alternatives.hubFaqs.q2', 'What hidden fees do legacy e-signature providers charge?'),
      a: t(
        'alternatives.hubFaqs.a2',
        'Most legacy providers enforce strict annual caps (like 100 envelopes/user/year), charge $1.50+ per invite overage, bill per sender seat ($15–$49/user/mo), and gate API access behind $1,500–$2,500+/year minimums.'
      ),
    },
    {
      q: t('alternatives.hubFaqs.q3', 'When should you NOT choose Nexgn over a competitor?'),
      a: t(
        'alternatives.hubFaqs.a3',
        'Choose a regional QTSP (like Yousign) if your EU workflow legally requires QES certificates, or an open-source tool (like Documenso/OpenSign) if you require self-hosting on air-gapped private infrastructure. Nexgn transparently documents these boundaries upfront.'
      ),
    },
  ];

  const hubSchema = {
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: seoTitle,
        description: seoDescription,
        inLanguage: currentLng,
        datePublished: '2026-06-01',
        dateModified: '2026-12-12',
        isPartOf: { '@id': 'https://nexgn.cloud/#website' },
        mainEntity: { '@id': `${hubUrl}#article` },
      },
      buildArticleNode({
        url: hubUrl,
        headline: seoTitle,
        description: seoDescription,
        inLanguage: currentLng,
        datePublished: '2026-06-01',
        dateModified: '2026-12-12',
        section: 'Alternatives',
      }),
      buildBreadcrumbs(currentLng, [
        { name: t('nav.home', 'Home'), url: '/' },
        { name: t('nav.alternatives', 'Alternatives'), url: '/alternatives' },
      ]),
      {
        '@type': 'ItemList',
        name: seoTitle,
        numberOfItems: COMPETITORS.length,
        itemListElement: COMPETITORS.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${t('alternatives.hero.title1', 'Nexgn vs')} ${c.name}`,
          url: `https://nexgn.cloud/${currentLng}/alternatives/${c.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: hubFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const colPlatform = t('alternatives.matrix.colPlatform', 'Platform');
  const colPrice = t('alternatives.matrix.colPrice', 'Starting Price');
  const colCap = t('alternatives.matrix.colCap', 'Envelope / Volume Cap');
  const colApi = t('alternatives.matrix.colApi', 'API Access Reality');
  const colDive = t('alternatives.matrix.colDive', 'Deep Dive');

  return (
    <div className={styles.page} ref={rootRef}>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        url="/alternatives"
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Alternatives' }}
        schema={hubSchema}
      />

      {/* ============ 1. HERO (Frosted Dark Card) ============ */}
      <section className={styles.hero} data-s="hero">
        <div
          className={styles.heroPhoto}
          style={HERO_IMAGE ? { '--img': `url("${HERO_IMAGE}")` } : undefined}
          data-s="photo"
          aria-hidden="true"
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroCard} data-s="card">
            <span className={styles.cardLine} data-s="cardline" aria-hidden="true" />
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`} data-s="hr">
              {t('alternatives.hero.eyebrow', 'Radical Transparency Benchmark')}
            </p>
            <h1 className={styles.heroTitle}>
              <Words text={t('alternatives.hero.title1', 'Nexgn vs')} />{' '}
              <span className={styles.red}>
                <Words text={t('alternatives.hero.title2', '24 eSignature Platforms.')} />
              </span>
            </h1>
            <p className={`${styles.lead} ${styles.leadLight}`} data-s="hr">
              {t(
                'alternatives.hero.lead',
                'No cherry-picked tables. Inspect hidden envelope caps, API paywalls, storage lock-in, sustainability practices, where competitors shine, and Nexgn’s own honest boundaries.'
              )}
            </p>
            <div className={styles.actions} data-s="hr">
              <a href={SIGNUP_URL} className={styles.btnPrimary} data-s="magnet" data-hv="primary">
                {t('alternatives.hero.ctaPrimary', 'Start Free (19 Envelopes/mo)')}
              </a>
              <Link to={withLng('/pricing')} className={styles.btnOutline} data-s="magnet" data-hv="outline">
                {t('alternatives.hero.ctaSecondary', 'View Open Pricing')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. FILTERABLE 24-COMPETITOR DIRECTORY ============ */}
      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.matrix.eyebrow', 'Complete Market Matrix')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.matrix.title', 'Every major e-signature vendor side by side.')} />
            </h2>
            <p className={styles.lead} data-s="r">
              {t(
                'alternatives.matrix.lead',
                'Filter by category or search any platform to view full commercial terms, hidden traps, and honest fit comparisons.'
              )}
            </p>
          </header>

          <div className={styles.filterBar} data-s="r">
            <div className={styles.filterTabs} role="tablist" aria-label={t('alternatives.matrix.searchLabel', 'Search competitors')}>
              {COMPETITOR_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.key}
                  className={`${styles.filterTab} ${category === cat.key ? styles.filterTabActive : ''}`}
                  onClick={() => setCategory(cat.key)}
                >
                  {t(`alternatives.categories.${cat.key}`, cat.label)}
                </button>
              ))}
            </div>

            <div className={styles.searchWrap}>
              <FiSearch className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('alternatives.matrix.searchPh', 'Search 24 platforms (DocuSign, API, QES...)')}
                aria-label={t('alternatives.matrix.searchLabel', 'Search competitors')}
                className={styles.searchBox}
              />
            </div>
          </div>

          <div className={styles.tableCard}>
            <div className={styles.tableToolbar}>
              <span className={styles.countMeta}>
                {t('alternatives.matrix.showing', {
                  count: filtered.length,
                  total: COMPETITORS.length,
                  defaultValue: 'Showing {{count}} of {{total}} platforms + Nexgn baseline',
                })}
              </span>
            </div>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">{colPlatform}</th>
                    <th scope="col">{colPrice}</th>
                    <th scope="col">{colCap}</th>
                    <th scope="col">{colApi}</th>
                    <th scope="col">{colDive}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={styles.nexgnRow}>
                    <th scope="row" className={styles.rowLabel}>
                      <span className={styles.vendor}>
                        {t('alternatives.matrix.baselineName', 'Nexgn (Our Baseline)')}
                      </span>
                      <span className={styles.nexgnPill}>NoCapCode Inc.</span>
                    </th>
                    <td data-label={colPrice}>
                      <strong>{t('alternatives.matrix.baselinePrice', '$0 / $9 / $19 mo (flat, 15 seats)')}</strong>
                    </td>
                    <td data-label={colCap}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true">
                        <FiCheck />
                      </span>
                      {t('alternatives.matrix.baselineCap', 'Unlimited on Business ($0 overages)')}
                    </td>
                    <td data-label={colApi}>
                      {t('alternatives.matrix.baselineApi', 'REST + Webhooks + SDKs included')}
                    </td>
                    <td data-label={colDive}>
                      <Link to={withLng('/pricing')} className={styles.inlineLink}>
                        {t('alternatives.matrix.seePlans', 'See Plans')} <FiArrowRight aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>

                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className={styles.emptyRow}>
                        {t('alternatives.matrix.empty', 'No matching platforms found. Try clearing your filter.')}
                      </td>
                    </tr>
                  ) : (
                    filtered.map((c) => (
                      <tr key={c.slug}>
                        <th scope="row" className={styles.rowLabel}>
                          <span className={styles.vendor}>{c.name}</span>
                          <span className={styles.catBadge}>{c.categoryLabel}</span>
                        </th>
                        <td data-label={colPrice}>{c.startingPrice}</td>
                        <td data-label={colCap}>{c.envelopeCap}</td>
                        <td data-label={colApi}>{c.apiBarrier}</td>
                        <td data-label={colDive}>
                          <Link to={withLng(`/alternatives/${c.slug}`)} className={styles.inlineLink}>
                            {t('alternatives.matrix.compare', 'Compare')} <FiArrowRight aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 3. RADICAL TRANSPARENCY LEDGER ============ */}
      <section className={`${styles.section} ${styles.tint}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.ledger.eyebrow', 'Open Ledger · No Hidden Gotchas')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.ledger.title', 'Where Nexgn is upfront about its own limits.')} />
            </h2>
            <p className={styles.lead} data-s="r">
              {t(
                'alternatives.ledger.lead',
                'Enterprise trust comes from publishing exact scope boundaries alongside strengths.'
              )}
            </p>
          </header>

          <ul className={styles.threeCol}>
            {tradeoffs.map((item, idx) => (
              <li key={item.title} className={styles.card} data-s="item spot">
                <span className={styles.cardTopLine} data-s="line" aria-hidden="true" />
                <span className={styles.index}>0{idx + 1}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.body}>{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 4. SUSTAINABILITY DONE WISELY ============ */}
      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.green.eyebrow', 'Green Web Engineering')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.green.title', 'Digital sustainability measured in code, not slogans.')} />
            </h2>
            <p className={styles.lead} data-s="r">
              {t(
                'alternatives.green.lead',
                'How architectural choices reduce storage duplication, client energy, and server polling.'
              )}
            </p>
          </header>

          <ul className={styles.twoCol}>
            {sustainPillars.map((p) => (
              <li key={p.metric} className={styles.cardTint} data-s="item spot">
                <span className={styles.iconBox} data-s="pop" aria-hidden="true">
                  <FiActivity />
                </span>
                <h3 className={styles.cardTitle}>{p.metric}</h3>
                <p className={styles.bodyMuted}>
                  <strong>{t('alternatives.green.legacyNorm', 'Legacy norm:')}</strong> {p.legacyProblem}
                </p>
                <p className={styles.body}>
                  <strong>{t('alternatives.green.nexgnEng', 'Nexgn engineering:')}</strong> {p.nexgnApproach}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 5. VISIBLE FAQS (DARK BAND) ============ */}
      <section className={`${styles.section} ${styles.dark}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`} data-s="r">
              {t('alternatives.faq.eyebrow', 'Common Switching Questions')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.faq.title', 'Frequently Asked Questions.')} />
            </h2>
          </header>

          <div className={styles.faqList}>
            {hubFaqs.map((item) => (
              <article key={item.q} className={styles.faqCard} data-s="item">
                <h3 className={styles.faqQ}>{item.q}</h3>
                <p className={styles.faqA}>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 6. GLOBAL CTA BANNER ============ */}
      <CtaBanner
        title={t('cta.title', 'Start signing documents')}
        highlight={t('cta.highlight', 'signing')}
        text={t(
          'cta.text',
          'Start signing documents the simpler way. Join modern businesses sending and signing documents securely with Nexgn.'
        )}
        primary={{ label: t('cta.primary', 'Create your free account'), href: SIGNUP_URL }}
        secondary={{ label: t('cta.secondary', 'Login'), href: LOGIN_URL }}
      />
    </div>
  );
};

/* =====================================================================
   PART 2: INDIVIDUAL COMPETITOR COMPARISON (/en/alternatives/:competitor)
   ===================================================================== */
export const AlternativeCompare = () => {
  const { competitor } = useParams();
  const { t, i18n } = useTranslation();
  const rawLang = i18n.resolvedLanguage || i18n.language || 'en';
  const currentLang = LANGS.includes(rawLang) ? rawLang : 'en';
  const withLng = (p) => `/${currentLang}${p}`;

  const [teamSeats, setTeamSeats] = useState(10);
  const rootRef = useRef(null);

  useSecurityAnimations(rootRef, { lng: `${currentLang}-${competitor || 'hub'}` });

  if (!competitor) {
    return <AlternativesHub currentLng={currentLang} />;
  }

  const rawCompData = COMPETITORS_MAP[competitor.toLowerCase()];
  if (!rawCompData) {
    return <Navigate to={`/${currentLang}/alternatives`} replace />;
  }

  const compData = localizeCompetitor(t, rawCompData);
  const baseline = getLocalizedBaseline(t);
  const tradeoffs = getLocalizedTradeoffs(t);
  const sustainPillars = getLocalizedSustain(t);

  const perSeatEst = Math.max(8, Math.round((compData.estimatedMonthlyFor10Team || 200) / 10));
  const compMonthlyEst =
    compData.slug === 'ironclad'
      ? 2000
      : compData.slug === 'juro'
        ? 600
        : perSeatEst * teamSeats;
  const nexgnMonthlyCost =
    teamSeats <= 5 ? 9 : teamSeats <= 15 ? 19 : 19 * Math.ceil(teamSeats / 15);
  const annualSavings = Math.max(0, (compMonthlyEst - nexgnMonthlyCost) * 12);

  const seoTitle = clipSeoText(
    currentLang === 'es'
      ? `Nexgn vs ${compData.name} (2026): Comparativa`
      : currentLang === 'hi'
        ? `Nexgn बनाम ${compData.name} (2026): पारदर्शी तुलना`
        : `Nexgn vs ${compData.name} (2026): Honest Compare`,
    60
  );
  const rawDesc =
    currentLang === 'es'
      ? `Nexgn vs ${compData.name} (2026): tarifas planas ($0–$19/mes, 15 usuarios) vs límites por sobre, acceso API REST, Google Drive BYOS y concesiones reales.`
      : currentLang === 'hi'
        ? `Nexgn बनाम ${compData.name} (2026): फ्लैट $19/माह असीमित प्लान बनाम प्रति-दस्तावेज़ शुल्क, REST API, Google Drive BYOS गोपनीयता और निष्पक्ष तुलना।`
        : `Compare Nexgn vs ${compData.name} (2026): flat $19/mo unlimited vs per-seat caps, REST API access, Google Drive BYOS privacy, and honest trade-offs.`;
  const seoDescription = clipSeoText(rawDesc, 158);

  const pagePath = `/alternatives/${compData.slug}`;
  const pageUrl = `https://nexgn.cloud/${currentLang}${pagePath}`;

  const visibleFaqs = [
    ...(compData.faqs || []),
    {
      q: t('alternatives.detail.faqBetterQ', {
        name: compData.name,
        defaultValue: 'What does {{name}} do better than Nexgn?',
      }),
      a: t('alternatives.detail.faqBetterA', {
        wins: compData.whereCompetitorWins,
        defaultValue:
          '{{wins}} Meanwhile, Nexgn wins on flat unlimited pricing ($19/mo for 15 seats), Google Drive BYOS ownership, zero-retention AI summaries, and developer-friendly REST webhooks.',
      }),
    },
    {
      q: t('alternatives.detail.faqLeaveQ', 'What happens to my signed documents if I leave Nexgn?'),
      a: t(
        'alternatives.detail.faqLeaveA',
        'With Nexgn’s Bring Your Own Storage (BYOS) model, completed PDFs and SHA-256 audit certificates sync directly to your own Google Drive automatically—so you never face vendor lock-in.'
      ),
    },
  ];

  const dynamicSchema = {
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seoTitle,
        description: seoDescription,
        inLanguage: currentLang,
        datePublished: '2026-06-01',
        dateModified: '2026-12-12',
        isPartOf: { '@id': 'https://nexgn.cloud/#website' },
        mainEntity: { '@id': `${pageUrl}#article` },
        speakable: buildSpeakableNode(['h1', 'header p']),
      },
      {
        ...buildArticleNode({
          url: pageUrl,
          headline: seoTitle,
          description: seoDescription,
          inLanguage: currentLang,
          datePublished: '2026-06-01',
          dateModified: '2026-12-12',
          section: 'Platform Comparisons',
        }),
        about: {
          '@type': 'SoftwareApplication',
          name: compData.name,
          applicationCategory: 'BusinessApplication',
        },
      },
      buildBreadcrumbs(currentLang, [
        { name: t('nav.home', 'Home'), url: '/' },
        { name: t('nav.alternatives', 'Alternatives'), url: '/alternatives' },
        { name: `${t('alternatives.hero.title1', 'Nexgn vs')} ${compData.name}`, url: pagePath },
      ]),
      buildSoftwareApplicationNode(currentLang),
      buildProductNode({
        url: pageUrl,
        name: 'Nexgn eSignature',
        description: seoDescription,
        pricingUrl: `https://nexgn.cloud/${currentLang}/pricing`,
        specs: [
          { label: 'Nexgn Pricing', value: '$0 Free · $9/mo Starter · $19/mo Business (15 seats)' },
          { label: 'Business Envelope Quota', value: 'Unlimited Envelopes (No overage fees)' },
          { label: `${compData.name} Starting Tier`, value: compData.startingPrice },
          { label: `${compData.name} Envelope Limit`, value: compData.envelopeCap },
          { label: 'Nexgn Storage', value: 'Google Drive BYOS + Dedicated Vault Beta (10GB/50GB)' },
        ],
      }),
      {
        '@type': 'FAQPage',
        mainEntity: visibleFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const seatUnit =
    teamSeats === 1
      ? t('alternatives.detail.seatSingular', 'seat')
      : t('alternatives.detail.seatPlural', 'seats');

  return (
    <div className={styles.page} ref={rootRef}>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        url={pagePath}
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Platform Comparisons' }}
        schema={dynamicSchema}
      />

      {/* ============ 1. HERO (Frosted Glass Card) ============ */}
      <section className={styles.hero} data-s="hero">
        <div
          className={styles.heroPhoto}
          style={HERO_IMAGE ? { '--img': `url("${HERO_IMAGE}")` } : undefined}
          data-s="photo"
          aria-hidden="true"
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroCard} data-s="card">
            <span className={styles.cardLine} data-s="cardline" aria-hidden="true" />
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`} data-s="hr">
              {t('alternatives.detail.eyebrow', {
                category: compData.categoryLabel,
                defaultValue: 'Transparent Comparison · {{category}}',
              })}
            </p>
            <h1 className={styles.heroTitle}>
              <Words text={t('alternatives.hero.title1', 'Nexgn vs')} />{' '}
              <span className={styles.red}>
                <Words text={`${compData.name}.`} />
              </span>
            </h1>
            <p className={`${styles.lead} ${styles.leadLight}`} data-s="hr">
              {compData.tagline}
            </p>
            <div className={styles.actions} data-s="hr">
              <a href={SIGNUP_URL} className={styles.btnPrimary} data-s="magnet" data-hv="primary">
                {t('alternatives.detail.ctaPrimary', 'Start Free (No Card Required)')}
              </a>
              <Link to={withLng('/pricing')} className={styles.btnOutline} data-s="magnet" data-hv="outline">
                {t('alternatives.detail.ctaSecondary', 'Compare Plans')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. HIDDEN TRAPS VS HONEST CREDIT ============ */}
      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.detail.briefingEyebrow', 'Unfiltered Buyer Briefing')}
            </p>
            <h2 className={styles.title}>
              <Words
                text={t('alternatives.detail.briefingTitle', {
                  name: compData.name,
                  defaultValue: 'What {{name}} hides—and where they genuinely win.',
                })}
              />
            </h2>
          </header>

          <ul className={styles.twoCol}>
            <li className={styles.cardTint} data-s="item spot">
              <span className={styles.cardTopLine} data-s="line" aria-hidden="true" />
              <span className={`${styles.iconBox} ${styles.iconBoxWarn}`} data-s="pop" aria-hidden="true">
                <FiAlertTriangle />
              </span>
              <h3 className={styles.cardTitle}>
                {t('alternatives.detail.hidesTitle', {
                  name: compData.name,
                  defaultValue: 'What {{name}} Doesn’t Highlight Upfront',
                })}
              </h3>
              <ul className={styles.bulletList}>
                <li>
                  <strong>{t('alternatives.detail.quotaLabel', 'Envelope / Quota Reality:')}</strong>{' '}
                  {compData.envelopeCap}
                </li>
                <li>
                  <strong>{t('alternatives.detail.overageLabel', 'Overage & Upgrade Trap:')}</strong>{' '}
                  {compData.overageTrap}
                </li>
                <li>
                  <strong>{t('alternatives.detail.apiLabel', 'API Gatekeeping:')}</strong>{' '}
                  {compData.apiBarrier}
                </li>
                {compData.hiddenTraps.map((trap) => (
                  <li key={trap}>{trap}</li>
                ))}
              </ul>
            </li>

            <li className={styles.cardTint} data-s="item spot">
              <span className={styles.cardTopLine} data-s="line" aria-hidden="true" />
              <span className={`${styles.iconBox} ${styles.iconBoxGreen}`} data-s="pop" aria-hidden="true">
                <FiAward />
              </span>
              <h3 className={styles.cardTitle}>
                {t('alternatives.detail.winsTitle', {
                  name: compData.name,
                  defaultValue: 'Where {{name}} Genuinely Wins',
                })}
              </h3>
              <p className={styles.body}>{compData.whereCompetitorWins}</p>
              <div className={styles.fitNote}>
                <p className={styles.fitLabel}>
                  {t('alternatives.detail.chooseComp', {
                    name: compData.name,
                    defaultValue: 'Choose {{name}} if:',
                  })}
                </p>
                <p className={styles.bodySmall}>{compData.bestForCompetitor}</p>
              </div>
              <div className={`${styles.fitNote} ${styles.fitNoteNexgn}`}>
                <p className={styles.fitLabel}>{t('alternatives.detail.chooseNexgn', 'Choose Nexgn if:')}</p>
                <p className={styles.bodySmall}>
                  {t(
                    'alternatives.detail.chooseNexgnBody',
                    'You want predictable flat pricing ($0–$19/mo), unlimited Business envelopes, Google Drive BYOS ownership, SHA-256 non-repudiation, and zero-retention AI summaries.'
                  )}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ============ 3. INTERACTIVE TEAM COST ESTIMATOR (DARK BAND) ============ */}
      <section className={`${styles.section} ${styles.dark}`}>
        <div className={styles.container}>
          <div className={styles.tcoCard} data-s="item">
            <div className={styles.tcoHead}>
              <span className={styles.iconBoxDark} aria-hidden="true">
                <FiSliders />
              </span>
              <div>
                <p className={`${styles.eyebrow} ${styles.eyebrowLight} ${styles.eyebrowLeft}`}>
                  {t('alternatives.detail.tcoEyebrow', 'Total Cost of Ownership Estimator')}
                </p>
                <h2 className={styles.tcoTitle}>
                  {t('alternatives.detail.tcoTitle', {
                    count: teamSeats,
                    unit: seatUnit,
                    defaultValue: 'Instant cost comparison for {{count}} active {{unit}}',
                  })}
                </h2>
              </div>
            </div>

            <div className={styles.sliderWrap}>
              <input
                type="range"
                min="1"
                max="30"
                value={teamSeats}
                onChange={(e) => setTeamSeats(Number(e.target.value))}
                aria-label={t('alternatives.detail.tcoEyebrow', 'Team seat count')}
                className={styles.tcoSlider}
              />
              <div className={styles.sliderScale}>
                <span>{t('alternatives.detail.userOne', '1 user')}</span>
                <span>{t('alternatives.detail.user15', '15 users')}</span>
                <span>{t('alternatives.detail.user30', '30 users')}</span>
              </div>
            </div>

            <div className={styles.tcoGrid}>
              <div className={styles.tcoMetric}>
                <span className={styles.tcoMetricLabel}>
                  {t('alternatives.detail.tcoEstComp', {
                    name: compData.name,
                    count: teamSeats,
                    defaultValue: 'Estimated {{name}} ({{count}} seats)',
                  })}
                </span>
                <strong className={styles.tcoValue}>~${compMonthlyEst.toLocaleString()}/mo</strong>
              </div>
              <div className={`${styles.tcoMetric} ${styles.tcoMetricNexgn}`}>
                <span className={styles.tcoMetricLabel}>
                  {t('alternatives.detail.tcoEstNexgn', {
                    tier:
                      teamSeats <= 5
                        ? t('alternatives.detail.tierStarter', 'Starter')
                        : t('alternatives.detail.tierBusiness', 'Business · Unlimited Envelopes'),
                    defaultValue: 'Nexgn ({{tier}})',
                  })}
                </span>
                <strong className={styles.tcoValue}>${nexgnMonthlyCost}/mo</strong>
              </div>
              <div className={styles.tcoMetric}>
                <span className={styles.tcoMetricLabel}>
                  {t('alternatives.detail.tcoSavings', 'Estimated Annual Savings')}
                </span>
                <strong className={`${styles.tcoValue} ${styles.greenValue}`}>
                  ~${annualSavings.toLocaleString()}/yr
                </strong>
              </div>
            </div>

            <div className={styles.tcoFooter}>
              <p className={styles.tcoNote}>
                {t(
                  'alternatives.detail.tcoNote',
                  '* Estimates based on typical published business tiers as of 2026; negotiated enterprise rates vary.'
                )}
              </p>
              <Link
                to={`/${currentLang}/contact?subject=sales#contact-form`}
                state={{ subject: 'sales' }}
                className={styles.tcoSalesLink}
              >
                {t('alternatives.detail.tcoSalesLink', 'Need a custom plan for 15+ seats? Contact Sales & Pricing')}{' '}
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. HEAD-TO-HEAD TECHNICAL MATRIX ============ */}
      <section className={`${styles.section} ${styles.tint}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.detail.archEyebrow', 'Side-by-Side Architecture')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.detail.archTitle', 'Technical, commercial & sustainability breakdown.')} />
            </h2>
          </header>

          <div className={styles.tableCard} data-s="item">
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">{t('alternatives.detail.colCriteria', 'Evaluation Criteria')}</th>
                    <th scope="col" className={styles.nexgnHead}>{baseline.name}</th>
                    <th scope="col">{compData.name}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowPricing', 'Pricing Transparency')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiCheck /></span>
                      {baseline.pricingTransparency}
                    </td>
                    <td data-label={compData.name}>{compData.startingPrice}</td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowCap', 'Envelope / Volume Cap')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiCheck /></span>
                      {baseline.envelopeModel}
                    </td>
                    <td data-label={compData.name}>{compData.envelopeCap}</td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowOverage', 'Overage Penalties')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiCheck /></span>
                      {baseline.overageFees}
                    </td>
                    <td data-label={compData.name}>
                      <span className={`${styles.mark} ${styles.markNo}`} aria-hidden="true"><FiX /></span>
                      {compData.overageTrap}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowApi', 'REST API & Webhooks')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiCheck /></span>
                      {baseline.apiAccess}
                    </td>
                    <td data-label={compData.name}>{compData.apiBarrier}</td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowByos', 'Storage Ownership (BYOS)')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiCheck /></span>
                      {baseline.storageOwnership}
                    </td>
                    <td data-label={compData.name}>
                      {t('alternatives.detail.rowByosComp', 'Vendor cloud default (manual export or enterprise add-on)')}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowAi', 'AI Privacy & Summaries')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiCheck /></span>
                      {baseline.aiPrivacy}
                    </td>
                    <td data-label={compData.name}>
                      {t('alternatives.detail.rowAiComp', 'Often paid add-on or omitted on entry plans')}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowSec', 'Cryptographic Audit Security')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiShield /></span>
                      {baseline.securityStack}
                    </td>
                    <td data-label={compData.name}>{compData.techStack}</td>
                  </tr>
                  <tr>
                    <th scope="row" className={styles.rowLabel}>{t('alternatives.detail.rowGreen', 'Sustainability & Efficiency')}</th>
                    <td data-label={baseline.name} className={styles.nexgnCell}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true"><FiActivity /></span>
                      {baseline.sustainabilityPractice}
                    </td>
                    <td data-label={compData.name}>{compData.sustainabilityNote}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 5. HONEST TRADE-OFFS & SUSTAINABILITY ============ */}
      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.detail.limitsEyebrow', 'Open Transparency Ledger')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.detail.limitsTitle', 'Where Nexgn is honest about its current limits.')} />
            </h2>
          </header>

          <ul className={styles.threeCol}>
            {tradeoffs.map((item, idx) => (
              <li key={item.title} className={styles.cardTint} data-s="item spot">
                <span className={styles.cardTopLine} data-s="line" aria-hidden="true" />
                <span className={styles.index}>0{idx + 1}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.body}>{item.detail}</p>
              </li>
            ))}
          </ul>

          <hr className={styles.rule} data-s="rule" />

          <header className={styles.head} data-s="head">
            <p className={styles.eyebrow} data-s="r">
              {t('alternatives.green.eyebrow', 'Green Web Engineering')}
            </p>
            <h2 className={styles.title}>
              <Words text={t('alternatives.detail.greenTitle', 'Responsible sustainability practices without greenwashing.')} />
            </h2>
          </header>

          <ul className={styles.twoCol}>
            {sustainPillars.map((p) => (
              <li key={p.metric} className={styles.cardTint} data-s="item spot">
                <span className={styles.iconBox} data-s="pop" aria-hidden="true">
                  <FiActivity />
                </span>
                <h3 className={styles.cardTitle}>{p.metric}</h3>
                <p className={styles.bodyMuted}>
                  <strong>{t('alternatives.green.legacyGap', 'Legacy gap:')}</strong> {p.legacyProblem}
                </p>
                <p className={styles.body}>
                  <strong>{t('alternatives.green.nexgnEng', 'Nexgn engineering:')}</strong> {p.nexgnApproach}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 6. VISIBLE FAQS & ALL-24 DIRECTORY (DARK BAND) ============ */}
      <section className={`${styles.section} ${styles.dark}`}>
        <div className={styles.container}>
          <header className={styles.head} data-s="head">
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`} data-s="r">
              {t('alternatives.detail.faqEyebrow', 'Switching FAQ')}
            </p>
            <h2 className={styles.title}>
              <Words
                text={t('alternatives.detail.faqTitle', {
                  name: compData.name,
                  defaultValue: 'Common questions: Nexgn vs {{name}}.',
                })}
              />
            </h2>
          </header>

          <div className={styles.faqList}>
            {visibleFaqs.map((item) => (
              <article key={item.q} className={styles.faqCard} data-s="item">
                <h3 className={styles.faqQ}>{item.q}</h3>
                <p className={styles.faqA}>{item.a}</p>
              </article>
            ))}
          </div>

          <hr className={`${styles.rule} ${styles.ruleDark}`} data-s="rule" />

          <nav className={styles.directoryNav} aria-label={t('alternatives.detail.dirHeading', 'Explore All 24 Platform Comparisons')} data-s="item">
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
              {t('alternatives.detail.dirHeading', 'Explore All 24 Platform Comparisons')}
            </p>
            <div className={styles.directoryPills}>
              <Link to={withLng('/alternatives')} className={styles.dirPill}>
                {t('alternatives.detail.dirAll', 'All 24 Overview')}
              </Link>
              {COMPETITORS.map((c) => (
                <Link
                  key={c.slug}
                  to={withLng(`/alternatives/${c.slug}`)}
                  className={`${styles.dirPill} ${c.slug === compData.slug ? styles.dirPillActive : ''}`}
                >
                  {t('alternatives.detail.vsPrefix', 'vs')} {c.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* ============ 7. GLOBAL CTA BANNER ============ */}
      <CtaBanner
        title={t('cta.title', 'Start signing documents')}
        highlight={t('cta.highlight', 'signing')}
        text={t(
          'cta.text',
          'Start signing documents the simpler way. Join modern businesses sending and signing documents securely with Nexgn.'
        )}
        primary={{ label: t('cta.primary', 'Create your free account'), href: SIGNUP_URL }}
        secondary={{ label: t('cta.secondary', 'Login'), href: LOGIN_URL }}
      />
    </div>
  );
};

export default AlternativeCompare;