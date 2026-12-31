import React, { useMemo, useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiCheck, FiCheckSquare, FiEdit3, FiLock, FiUser, FiX } from 'react-icons/fi';
import DottedMap from 'dotted-map';
import { SEOHead, buildArticleSchema, buildSpeakableNode } from '../../components/seo/SEOHead';
import { buildDefinedTermSetNode } from '../../utils/productSchema';
import useLegalityAnimations from '../../hooks/useLegalityAnimations';
import styles from './Legality.module.css';

const WHITEPAPER_URL = '/nexgn-legality-whitepaper.pdf';
const LANGS = ['en', 'es', 'hi'];

const imageContext = require.context('../../assets/trust', false, /\.(png|jpe?g|webp|avif|svg)$/i);

const findImage = (name) => {
  const key = imageContext
    .keys()
    .find((k) => k.replace(/^\.\//, '').replace(/\.[^.]+$/, '').toLowerCase() === name);
  if (!key) return null;
  const mod = imageContext(key);
  return (mod && mod.default) || mod;
};

const HERO_IMAGE = findImage('legality-hero');

const PILLARS = [
  {
    key: 'intent',
    Icon: FiEdit3,
    title: 'Intent to Sign',
    text: 'Signers are clearly prompted to type, draw, or upload their signature, proving deliberate intent to execute the document.',
  },
  {
    key: 'consent',
    Icon: FiCheckSquare,
    title: 'Explicit Consent',
    text: 'Mandatory “Electronic Record and Signature Consent” overlays must be accepted by the signer before the document can even be viewed.',
  },
  {
    key: 'association',
    Icon: FiUser,
    title: 'Signer Association',
    text: 'Nexgn ties the signature directly to the signer via secure email links, session tokens, and IP address (IPv4/IPv6) telemetry.',
  },
  {
    key: 'integrity',
    Icon: FiLock,
    title: 'Document Integrity',
    text: 'Upon completion, Nexgn records a SHA-256 document hash in the Certificate of Completion. Signed PDFs are verified externally against this hash (not via an embedded PDF/PKI signature).',
  },
];

/* Percentages mapped to the high-res dotted-map grid covering key global corridors */
const REGIONS = [
  {
    key: 'us',
    label: 'United States',
    flagCode: 'us',
    x: 20.4,
    y: 34.7,
    laws: 'ESIGN Act (Electronic Signatures in Global and National Commerce Act) & UETA (Uniform Electronic Transactions Act).',
    stance: 'Nexgn fully complies with the federal ESIGN Act and state-level UETA. Electronic signatures captured on Nexgn carry equal legal weight to wet-ink paper signatures across all 50 states for B2B and commercial transactions.',
  },
  {
    key: 'uk',
    label: 'United Kingdom',
    flagCode: 'gb',
    x: 46.2,
    y: 21.8,
    laws: 'UK eIDAS Regulation & Electronic Communications Act 2000 (Section 7 admissibility of electronic signatures).',
    stance: 'Electronic contracts and signatures executed via Nexgn satisfy statutory writing and signature admissibility rules across England, Wales, Scotland, and Northern Ireland alongside full UK GDPR data protections.',
  },
  {
    key: 'eu',
    label: 'European Union',
    flagCode: 'eu',
    x: 54.5,
    y: 29.8,
    laws: 'eIDAS Regulation (EU No. 910/2014 — Standard Electronic Signatures, Article 25 non-discrimination).',
    stance: 'Nexgn enforces explicit signer consent, IPv4/IPv6 identity telemetry, and external SHA-256 hash verification so Standard Electronic Signatures remain admissible across EU member states unless sector law explicitly mandates an Advanced or Qualified Trust Service Provider (QTSP).',
  },
  {
    key: 'il',
    label: 'Israel',
    flagCode: 'il',
    x: 60.5,
    y: 42.2,
    laws: 'Israel Electronic Signature Law, 5761-2001 (Electronic & Secure Electronic Signature evidentiary standards).',
    stance: 'Nexgn satisfies electronic signature intent, signer association telemetry, and external SHA-256 post-execution hash verification under Israel’s Electronic Signature Law, 5761-2001 for commercial agreements and NDAs.',
  },
  {
    key: 'in',
    label: 'India',
    flagCode: 'in',
    x: 73.3,
    y: 48.0,
    laws: 'Information Technology Act, 2000 (Sections 3A, 5 & 10A) & Bharatiya Sakshya Adhiniyam (BSA), 2023 Sec. 63 (formerly Indian Evidence Act Sec. 65B).',
    stance: 'Electronic contracts executed on Nexgn are legally valid and enforceable across India. Detailed UTC audit certificates, IP logs, and SHA-256 hashes establish admissibility of electronic records (for statutory filings mandating Aadhaar eSign/DSC tokens, use an accredited CA).',
  },
  {
    key: 'kr',
    label: 'South Korea',
    flagCode: 'kr',
    x: 87.7,
    y: 36.8,
    laws: 'Korean Electronic Signature Act (Digital Signature Act, KISA-aligned multi-technology recognition) & Framework Act on Electronic Documents.',
    stance: 'Under South Korea’s reformed Electronic Signature Act, commercial electronic contracts have full legal effect regardless of certificate issuer. Nexgn preserves consent records, OTP identity assurance, and verifiable audit trails.',
  },
  {
    key: 'br',
    label: 'Brazil',
    flagCode: 'br',
    x: 34.3,
    y: 68.6,
    laws: 'Law No. 14.063/2020 & Provisional Measure No. 2.200-2/2001 (Simple & Advanced Electronic Signatures; Art. 10 §2 private agreement validity).',
    stance: 'Nexgn supports legally binding Simple and Advanced Electronic Signatures accepted for commercial contracts between private parties under MP 2.200-2/2001 Art. 10 §2 and Law 14.063/2020 (use an ICP-Brasil certificate only where public filings strictly require Qualified signatures).',
  },
  {
    key: 'row',
    label: 'Global (UNCITRAL)',
    flagCode: 'globe',
    x: 83.0,
    y: 73.0,
    laws: 'UNCITRAL Model Law on Electronic Signatures & UNCITRAL Model Law on Electronic Commerce.',
    stance: 'Adopted across dozens of jurisdictions worldwide—including Singapore, Australia, UAE, Canada, and Japan—these principles recognize electronic contracts backed by demonstrable signer intent, audit telemetry, and verifiable SHA-256 checksums.',
  },
];

const EVIDENCE_ROWS = [
  {
    key: 'type',
    label: 'Evidence Type',
    paper: 'Traditional Paper Signature',
    digital: 'Verified Email, User-Agent, Device Fingerprint',
  },
  {
    key: 'location',
    label: 'Location Data',
    paper: 'None',
    digital: 'IPv4 and IPv6 Address logged',
  },
  {
    key: 'time',
    label: 'Exact Timestamp',
    paper: 'Handwritten Date (Easily forged)',
    digital: 'Server-Recorded UTC Timestamp',
  },
  {
    key: 'tamper',
    label: 'Integrity Verification',
    paper: 'Page replacement is difficult to detect',
    digital: 'External SHA-256 document hash mismatch reveals any file edit',
  },
];

/* ---------------------------------------------------------------------
   Dotted Map Setup
   Generates a high-density grid map SVG via the dotted-map package.
   --------------------------------------------------------------------- */
const map = new DottedMap({ height: 100, grid: 'diagonal' });
const points = map.getPoints();

// Compute precise map boundaries to perfectly bind the HTML pins to the SVG viewBox
const maxX = Math.max(...points.map((p) => p.x)) + 1;
const maxY = Math.max(...points.map((p) => p.y)) + 1;

const Words = ({ text }) =>
  text.split(' ').map((w, i, all) => (
    <React.Fragment key={`${w}-${i}`}>
      <span className={styles.wMask}>
        <span className={styles.wIn} data-l="w">
          {w}
        </span>
      </span>
      {i < all.length - 1 ? ' ' : null}
    </React.Fragment>
  ));

const Legality = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const withLng = (path) => `/${currentLng}${path}`;
  const tr = (key, fallback) => t(`legality.${key}`, fallback);

  const [activeRegion, setActiveRegion] = useState(REGIONS[0].key);
  const region = REGIONS.find((r) => r.key === activeRegion) || REGIONS[0];

  const rootRef = useRef(null);
  useLegalityAnimations(rootRef, { lng: currentLng });

  const seoTitle = tr('seo.title', 'Global eSignature Legality Guide');
  const seoDescription = tr(
    'seo.description',
    'Nexgn electronic signatures are valid and court-admissible worldwide under ESIGN, UETA, eIDAS, and India IT Act with verifiable audit trails and external SHA-256 document hashes.'
  );

  const seoKeywords = tr(
    'seo.keywords',
    'eSignature legality, India IT Act 2000 BSA Section 63, US ESIGN Act UETA, UK eIDAS ECA 2000, EU eIDAS, South Korea Electronic Signature Act, Brazil Law 14.063 ICP-Brasil, Israel Electronic Signature Law 5761-2001'
  );

  const pageUrl = `https://nexgn.cloud/${currentLng}/trust/legality`;
  const baseArticle = buildArticleSchema({
    type: 'TechArticle',
    url: pageUrl,
    name: `${seoTitle} | Nexgn`,
    headline: seoTitle,
    description: seoDescription,
    inLanguage: currentLng,
    section: 'Compliance & Legality',
    breadcrumbs: [
      { name: t('nav.home', 'Home'), url: '/' },
      { name: t('nav.trust', 'Trust Center'), url: '/trust' },
      { name: tr('seo.breadcrumb', 'eSignature Legality'), url: '/trust/legality' },
    ],
  });
  const schema = {
    '@graph': [
      ...baseArticle['@graph'].map((node) =>
        node['@type'] === 'WebPage'
          ? { ...node, speakable: buildSpeakableNode(['h1', 'header p']) }
          : node
      ),
      buildDefinedTermSetNode({
        url: pageUrl,
        name: 'Global Electronic Signature Legal Frameworks Supported by Nexgn',
        description: seoDescription,
        terms: [
          { name: 'India IT Act 2000 & BSA 2023 Sec. 63', description: 'Electronic signature recognition under Sections 3A, 5, and 10A and electronic evidence admissibility under BSA Section 63 / IEA Section 65B.' },
          { name: 'US ESIGN Act & UETA', description: 'Enforceable federal and state electronic signatures backed by explicit unchecked electronic record consent prior to signing.' },
          { name: 'UK & EU eIDAS (Article 25)', description: 'Standard and Advanced Electronic Signatures plus GDPR-aligned Google Drive BYOS workflows.' },
          { name: 'South Korea ESA, Brazil Law 14.063 & Israel Law 5761-2001', description: 'Regional statutory compatibility across East Asia, Latin America, and Israel with external SHA-256 verification and UTC audit certificates.' },
        ],
      }),
    ],
  };

  return (
    <div className={styles.page} ref={rootRef}>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        url="/trust/legality"
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Compliance & Legality' }}
        schema={schema}
      />

      {/* ============ 1. HERO ============ */}
      <section className={styles.hero} data-l="hero">
        <div
          className={styles.heroPhoto}
          style={HERO_IMAGE ? { '--img': `url("${HERO_IMAGE}")` } : undefined}
          data-l="photo"
          aria-hidden="true"
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroCard} data-l="card">
            <span className={styles.cardLine} data-l="cardline" aria-hidden="true" />
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`} data-l="hr">
              {tr('hero.eyebrow', 'Legal & Compliance')}
            </p>
            <h1 className={styles.heroTitle}>
              <Words text={tr('hero.title1', 'Valid, binding, & court-admissible')} />{' '}
              <span className={styles.muted}>
                <Words text={tr('hero.title2', 'worldwide.')} />
              </span>
            </h1>
            <p className={`${styles.lead} ${styles.leadLight}`} data-l="hr">
              {tr(
                'hero.text',
                'Nexgn is designed to meet global electronic signature laws. With detailed audit telemetry and externally verifiable SHA-256 document hashes, a Nexgn agreement provides stronger legal evidence than a traditional wet-ink signature.'
              )}
            </p>
            <div className={styles.actions} data-l="hr">
              <a
                href={WHITEPAPER_URL}
                className={styles.btnPrimary}
                download
                data-l="magnet"
                data-hv="primary"
              >
                {tr('hero.whitepaper', 'Download Legality Whitepaper (PDF)')}
              </a>
              <Link
                to={withLng('/products/audit-trail')}
                className={styles.btnGlass}
                data-l="magnet"
                data-hv="outline"
              >
                {tr('hero.audit', 'View Audit Trail Features')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. FOUR PILLARS ============ */}
      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <header className={styles.head} data-l="head">
            <p className={styles.eyebrow} data-l="r">
              {tr('pillars.eyebrow', 'The Core Elements of a Legal eSignature')}
            </p>
            <h2 className={styles.title}>
              <Words text={tr('pillars.title', 'How Nexgn Ensures Legal Enforceability')} />
            </h2>
            <p className={styles.lead} data-l="r">
              {tr(
                'pillars.text',
                'To be legally binding, an electronic signature must satisfy four core legal pillars. Nexgn’s architecture automates compliance for all of them:'
              )}
            </p>
          </header>

          <ul className={styles.fourCol}>
            {PILLARS.map(({ key, Icon, title, text }) => (
              <li key={key} className={`${styles.card} ${styles.lift}`} data-l="item spot" data-hv="spot">
                <span className={styles.iconBox} aria-hidden="true">
                  <Icon />
                </span>
                <h3 className={styles.cardTitle}>{tr(`pillars.${key}.title`, title)}</h3>
                <p className={styles.body}>{tr(`pillars.${key}.text`, text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 3. JURISDICTIONS ============ */}
      <section className={`${styles.section} ${styles.tint}`}>
        <div className={styles.container}>
          <header className={styles.head} data-l="head">
            <p className={styles.eyebrow} data-l="r">
              {tr('map.eyebrow', 'Global Compliance Directory')}
            </p>
            <h2 className={styles.title}>
              <Words text={tr('map.title', 'Electronic Signature Laws by Jurisdiction')} />
            </h2>
          </header>

          <div className={styles.mapCard} data-l="item">
            {/* 
              By setting the container aspect ratio to match the precise SVG output, 
              we ensure absolute pin coordinates (like left: 21%) perfectly align 
              with the SVG dots underneath them on every screen size.
            */}
            <div className={styles.mapBox} style={{ aspectRatio: `${maxX} / ${maxY}` }}>
              <svg
                className={styles.mapSvg}
                style={{ width: '100%', height: '100%' }}
                viewBox={`-0.5 -0.5 ${maxX} ${maxY}`}
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
              >
                {points.map((p, i) => (
                  <circle 
                    key={i} 
                    cx={p.x} 
                    cy={p.y} 
                    r={0.35} 
                    fill="#bcc5cd" 
                  />
                ))}
              </svg>

              <div className={styles.pins} role="tablist" aria-label={tr('map.eyebrow', 'Global Compliance Directory')}>
                {REGIONS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    role="tab"
                    aria-selected={activeRegion === r.key}
                    className={`${styles.pin} ${activeRegion === r.key ? styles.pinActive : ''}`}
                    style={{ left: `${r.x}%`, top: `${r.y}%` }}
                    onClick={() => setActiveRegion(r.key)}
                    onMouseEnter={() => setActiveRegion(r.key)}
                    onFocus={() => setActiveRegion(r.key)}
                  >
                    <span className={styles.pinFlag} aria-hidden="true">
                      {r.flagCode === 'globe' ? (
                        '🌐'
                      ) : (
                      <img
                        src={`https://flagcdn.com/${r.flagCode}.svg`}
                        alt=""
                        width="24"
                        height="18"
                        loading="lazy"
                        decoding="async"
                      />
                      )}
                    </span>
                    <span className={styles.pinLabel}>{tr(`map.${r.key}.label`, r.label)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.regionPanel} key={region.key} role="tabpanel" aria-live="polite">
              <h3 className={styles.regionName}>{tr(`map.${region.key}.label`, region.label)}</h3>
              <div className={styles.regionBlock}>
                <p className={styles.tagSmall}>{tr('map.lawsLabel', 'Governing Laws')}</p>
                <p className={styles.regionLaws}>{tr(`map.${region.key}.laws`, region.laws)}</p>
              </div>
              <div className={styles.regionBlock}>
                <p className={styles.tagSmall}>{tr('map.stanceLabel', 'Nexgn’s Stance')}</p>
                <p className={styles.body}>{tr(`map.${region.key}.stance`, region.stance)}</p>
              </div>
            </div>
          </div>

          <ul className={styles.fourCol} style={{ marginTop: 'clamp(1.5rem, 2.5vw, 3.5rem)' }}>
            {REGIONS.map((r) => (
              <li
                key={`card-${r.key}`}
                className={`${styles.card} ${styles.lift}`}
                data-l="item spot"
                data-hv="spot"
              >
                <button
                  type="button"
                  onClick={() => setActiveRegion(r.key)}
                  style={{
                    all: 'unset',
                    display: 'block',
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  <p className={styles.tagSmall}>
                    {tr(`map.${r.key}.label`, r.label)}
                  </p>
                  <h3 className={styles.regionLaws} style={{ marginBottom: '0.65rem' }}>
                    {tr(`map.${r.key}.laws`, r.laws)}
                  </h3>
                  <p className={styles.body}>{tr(`map.${r.key}.stance`, r.stance)}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 4. EVIDENCE TABLE ============ */}
      <section className={`${styles.section} ${styles.dark}`}>
        <div className={styles.container}>
          <header className={styles.head} data-l="head">
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`} data-l="r">
              {tr('evidence.eyebrow', 'The Evidence')}
            </p>
            <h2 className={styles.title}>
              <Words text={tr('evidence.title', 'Why Digital is More Secure Than Paper')} />
            </h2>
            <p className={`${styles.lead} ${styles.leadLight}`} data-l="r">
              {tr(
                'evidence.text',
                'A traditional “wet” signature on paper is highly susceptible to forgery and provides almost zero contextual evidence. Here is why courts increasingly prefer digital audit trails.'
              )}
            </p>
          </header>

          <div className={styles.tableCard} data-l="item">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{tr('evidence.colType', 'Evidence Type')}</th>
                  <th scope="col">{tr('evidence.colPaper', 'Traditional Paper Signature')}</th>
                  <th scope="col">{tr('evidence.colDigital', 'Nexgn Digital Agreement')}</th>
                </tr>
              </thead>
              <tbody>
                {EVIDENCE_ROWS.map((row) => (
                  <tr key={row.key}>
                    <th scope="row" className={styles.rowLabel}>
                      {tr(`evidence.${row.key}.label`, row.label)}
                    </th>
                    <td data-label={tr('evidence.colPaper', 'Traditional Paper Signature')}>
                      <span className={`${styles.mark} ${styles.markNo}`} aria-hidden="true">
                        <FiX />
                      </span>
                      <span className={styles.paperText}>{tr(`evidence.${row.key}.paper`, row.paper)}</span>
                    </td>
                    <td data-label={tr('evidence.colDigital', 'Nexgn Digital Agreement')}>
                      <span className={`${styles.mark} ${styles.markYes}`} aria-hidden="true">
                        <FiCheck />
                      </span>
                      <span>{tr(`evidence.${row.key}.digital`, row.digital)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============ 5. LEGAL DISCLAIMER ============ */}
      <section className={`${styles.section} ${styles.light} ${styles.sectionLast}`}>
        <div className={styles.container}>
          <div className={styles.disclaimer} data-l="item">
            <h2 className={styles.disclaimerTitle}>{tr('disclaimer.title', 'Legal Disclaimer')}</h2>
            <p className={styles.disclaimerText}>
              {tr(
                'disclaimer.text',
                'The information provided on this page is for general informational and educational purposes only and does not constitute legal advice. Laws regarding electronic signatures vary significantly by jurisdiction and by the specific type of document being signed (e.g., wills, property transfers, and family law documents often require specialized handling or physical notarization). We strongly recommend consulting with qualified legal counsel in your jurisdiction to ensure your specific use of electronic signatures complies with all applicable local, state, and national laws.'
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Legality;