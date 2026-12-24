import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiAlertTriangle,
  FiArrowRight,
  FiCheck,
  FiLock,
  FiMessageSquare,
  FiShield,
} from 'react-icons/fi';
import { SEOHead, ORGANIZATION_ID, buildBreadcrumbs } from '../../components/seo/SEOHead';
import styles from './Labs.module.css';

gsap.registerPlugin(ScrollTrigger);

const LANGS = ['en', 'es', 'hi'];
const WORKSPACE_LABS_URL = 'https://sign.nexgn.cloud/';
const FORM_URL = 'https://formspree.io/f/xjywppnd';
const STORAGE_KEY = 'nexgn_labs_upvotes_v1';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EXPERIMENTS = [
  {
    id: 'rag-chat',
    category: 'AI INTELLIGENCE',
    stage: 'BETA',
    stageTone: 'beta',
    title: 'Document Chat (RAG AI)',
    description:
      'An embedded conversational assistant inside the agreement viewer. Signers and reviewers ask plain-language questions about complex 50+ page contracts and get instant answers anchored to exact page and clause citations—discarded immediately when the tab closes.',
    privacyNote: 'Zero-Retention · Admin Opt-In Required',
    baseUpvotes: 142,
    previewKind: 'rag',
  },
  {
    id: 'clause-negotiator',
    category: 'AI INTELLIGENCE',
    stage: 'ALPHA',
    stageTone: 'alpha',
    title: 'AI Clause Negotiator',
    description:
      'Highlight any restrictive or ambiguous clause during preparation to generate three calibrated counter-proposals—Friendly, Moderate, or Strict—ready to inspect, edit, and insert in a single click.',
    privacyNote: 'Zero-Retention · Admin Opt-In Required',
    baseUpvotes: 385,
    previewKind: 'negotiator',
  },
  {
    id: 'whatsapp-signing',
    category: 'DISTRIBUTION',
    stage: 'BETA',
    stageTone: 'beta',
    title: 'WhatsApp Signing Links',
    description:
      'Bypass crowded email inboxes entirely. Dispatch cryptographically tokenized signature links directly to a recipient’s WhatsApp number with instant delivery receipts—accelerating turnaround on B2C, Real Estate, and hiring agreements across India.',
    privacyNote: 'Zero-Retention · Admin Opt-In Required',
    baseUpvotes: 142,
    previewKind: 'whatsapp',
  },
  {
    id: 'pii-redaction',
    category: 'PRIVACY & COMPLIANCE',
    stage: 'CONCEPT',
    stageTone: 'concept',
    title: 'Smart PII Redaction Shield',
    description:
      'Automatically detect and redact sensitive personal identifiers before routing draft agreements for internal review, helping Legal and HR teams align effortlessly with DPDP Act data-minimization standards.',
    privacyNote: 'Zero-Retention · Admin Opt-In Required',
    baseUpvotes: 385,
    previewKind: 'redaction',
  },
];

const HOW_STEPS = [
  {
    step: 'Step 01',
    title: 'Admin Opt-In Only',
    desc: 'Every Labs experiment stays OFF by default. Workspace Admins control activation per organization—and disabling Nexgn AI in Security Settings instantly overrides all AI Labs tools.',
  },
  {
    step: 'Step 02',
    title: 'Ephemeral Privacy',
    desc: 'Experiments follow the exact same zero-training, zero-retention AI contract as production Nexgn features.',
  },
  {
    step: 'Step 03',
    title: 'Graduate or Sunset',
    descBefore: 'Features that earn high reliability and CAB approval graduate to the main platform (announced in ',
    descLink: '/changelog',
    descAfter: '); experiments that fall short are retired cleanly with 30 days’ notice.',
  },
];

const ExperimentPreview = ({ kind }) => {
  if (kind === 'rag') {
    return (
      <div className={styles.previewCanvas} aria-hidden="true">
        <div className={styles.previewCardMini}>
          <div className={styles.previewChipRow}>
            <span className={styles.previewTag}>
              <FiMessageSquare /> Clause QA
            </span>
            <span className={styles.previewMetaPill}>Page 48 · §14.2</span>
          </div>
          <div className={styles.previewQuestion}>
            &ldquo;What is the termination notice window?&rdquo;
          </div>
          <div className={styles.previewAnswer}>
            30 days prior written notice · Session ephemeral
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'negotiator') {
    return (
      <div className={styles.previewCanvas} aria-hidden="true">
        <div className={styles.previewCardMini}>
          <div className={styles.previewToneRow}>
            <span className={styles.tonePill}>Friendly</span>
            <span className={`${styles.tonePill} ${styles.tonePillActive}`}>Moderate</span>
            <span className={styles.tonePill}>Strict</span>
          </div>
          <div className={styles.previewDiffLine} />
          <div className={styles.previewDiffLineShort} />
          <div className={styles.previewInsertRow}>
            <span>Ready to insert</span>
            <span className={styles.previewInsertBadge}>1-click replace</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'whatsapp') {
    return (
      <div className={styles.previewCanvas} aria-hidden="true">
        <div className={styles.previewCardMini}>
          <div className={styles.previewChipRow}>
            <span className={styles.waPill}>WhatsApp Dispatch</span>
            <span className={styles.waDelivered}>Delivered ✓✓</span>
          </div>
          <div className={styles.waTokenBox}>
            <span>sign.nexgn.cloud/w/tok_94f2…</span>
          </div>
          <div className={styles.previewSubline}>Single-use cryptographic link · +91</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.previewCanvas} aria-hidden="true">
      <div className={styles.previewCardMini}>
        <div className={styles.previewChipRow}>
          <span className={styles.previewTag}>
            <FiShield /> DPDP PII Mask
          </span>
          <span className={styles.previewMetaPill}>3 fields masked</span>
        </div>
        <div className={styles.redactRow}>
          <span className={styles.redactLabel}>PAN</span>
          <span className={styles.redactBar} />
        </div>
        <div className={styles.redactRow}>
          <span className={styles.redactLabel}>UID</span>
          <span className={styles.redactBarWide} />
        </div>
      </div>
    </div>
  );
};

const readStoredUpvotes = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const Labs = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'labsPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const rootRef = useRef(null);
  const emailInputRef = useRef(null);

  const [upvotedIds, setUpvotedIds] = useState([]);
  const [form, setForm] = useState({
    email: '',
    companyRole: '',
    featureInterest: '',
  });
  const [submitState, setSubmitState] = useState('idle'); // idle | invalid | sending | done | error

  useEffect(() => {
    setUpvotedIds(readStoredUpvotes());
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroEls = gsap.utils.toArray(root.querySelectorAll('[data-lab="hero-item"]'));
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

      const cards = gsap.utils.toArray(root.querySelectorAll('[data-lab="card"]'));
      if (cards.length) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: root.querySelector('[data-lab="grid"]'),
              start: 'top 88%',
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
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore storage quota failures */
      }
      return next;
    });
  };

  const scrollToBoard = (featureTitle = '') => {
    if (featureTitle) {
      setForm((prev) => ({
        ...prev,
        featureInterest: featureTitle,
      }));
      if (submitState === 'done' || submitState === 'error') {
        setSubmitState('idle');
      }
    }
    const target = document.getElementById('advisory-board');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      emailInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleSubmitBoard = async (e) => {
    e.preventDefault();
    const email = form.email.trim();
    const companyRole = form.companyRole.trim();
    const featureInterest = form.featureInterest.trim();

    if (!EMAIL_RE.test(email) || !companyRole || !featureInterest) {
      setSubmitState('invalid');
      return;
    }

    setSubmitState('sending');
    try {
      const payload = new FormData();
      payload.set('email', email);
      payload.set('company_and_role', companyRole);
      payload.set('lab_interest', featureInterest);
      payload.set('subject', `Nexgn Labs CAB Application — ${companyRole}`);

      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setSubmitState('done');
      setForm({ email: '', companyRole: '', featureInterest: '' });
    } catch {
      setSubmitState('error');
    }
  };

  const experiments = useMemo(() => EXPERIMENTS, []);

  const seoTitle = tr('seo.title', 'Nexgn Labs — Experimental AI Workflows | Nexgn');
  const seoDescription = tr(
    'seo.description',
    'Explore Nexgn Labs experiments in zero-retention Document Chat (RAG AI), AI Clause Negotiator, WhatsApp Signing Links, and Smart PII Redaction Shield.'
  );
  const pageUrl = `https://nexgn.cloud/${currentLng}/labs`;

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
        { name: tr('breadcrumb.labs', 'Nexgn Labs'), url: '/labs' },
      ]),
      {
        '@type': 'ItemList',
        name: tr('seo.listName', 'Nexgn Labs Experiments'),
        numberOfItems: experiments.length,
        itemListElement: experiments.map((exp, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${tr(`experiments.${exp.id}.title`, exp.title)} (${tr(`experiments.${exp.id}.stage`, exp.stage)})`,
          url: `${pageUrl}#${exp.id}`,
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
          'Nexgn Labs, Document Chat RAG AI, AI Clause Negotiator, WhatsApp Signing Links, Smart PII Redaction Shield, zero-retention AI eSignature'
        )}
        url="/labs"
        schema={schema}
      />

      {/* ============ 1. DARK HERO ============ */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow} data-lab="hero-item">
              {tr('hero.eyebrow', 'NEXGN LABS · CUSTOMER ADVISORY PROGRAM')}
            </p>
            <h1 className={styles.heroTitle} data-lab="hero-item">
              {tr('hero.title', 'Nexgn Labs')}
            </h1>
            <p className={styles.heroLead} data-lab="hero-item">
              {tr(
                'hero.lead',
                'Our proving ground for zero-retention AI and next-generation agreement workflows. Test experimental capabilities with your workspace before general availability.'
              )}
            </p>
            <div className={styles.heroActions} data-lab="hero-item">
              <a
                href={WORKSPACE_LABS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                {tr('hero.primaryCta', 'Open labs in workspace')}
              </a>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => scrollToBoard()}
              >
                {tr('hero.secondaryCta', 'Join customer advisory board')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. EXPERIMENTAL NOTICE BANNER ============ */}
      <div className={styles.noticeBar} role="note">
        <div className={styles.container}>
          <div className={styles.noticeInner}>
            <p className={styles.noticeText}>
              <FiAlertTriangle className={styles.noticeIcon} aria-hidden="true" />
              <span>
                <strong>{tr('notice.strong', 'Experimental Preview:')}</strong>{' '}
                {tr(
                  'notice.body',
                  'Labs features are in active development, may change or be retired without notice, and are strictly opt-in. Never rely on AI-generated outputs for binding legal decisions without qualified human legal review.'
                )}
              </span>
            </p>
            <Link to={withLng('/trust/ai-ethics')} className={styles.noticeLink}>
              <span>{tr('notice.link', 'Zero-Retention AI Guarantee')}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* ============ 3. LAB EXPERIMENTS 2x2 GRID ============ */}
      <section className={styles.cardsSection} aria-label={tr('gridAria', 'Labs experiments')}>
        <div className={styles.container}>
          <div className={styles.experimentsGrid} data-lab="grid">
            {experiments.map((exp) => {
              const isUpvoted = upvotedIds.includes(exp.id);
              const count = exp.baseUpvotes + (isUpvoted ? 1 : 0);

              return (
                <article
                  key={exp.id}
                  id={exp.id}
                  className={styles.expCard}
                  data-lab="card"
                >
                  <div className={styles.cardTop}>
                    <span className={styles.categoryPill}>
                      {tr(`experiments.${exp.id}.category`, exp.category)}
                    </span>
                    <span
                      className={`${styles.stageBadge} ${styles[`stage_${exp.stageTone}`]}`}
                    >
                      {tr(`experiments.${exp.id}.stage`, exp.stage)}
                    </span>
                  </div>

                  <div className={styles.visualBox}>
                    <ExperimentPreview kind={exp.previewKind} />
                  </div>

                  <div className={styles.cardContent}>
                    <h2 className={styles.cardTitle}>
                      {tr(`experiments.${exp.id}.title`, exp.title)}
                    </h2>
                    <p className={styles.cardDesc}>
                      {tr(`experiments.${exp.id}.desc`, exp.description)}
                    </p>
                  </div>

                  <div className={styles.privacyRow}>
                    <FiLock className={styles.lockIcon} aria-hidden="true" />
                    <span>{tr(`experiments.${exp.id}.privacy`, exp.privacyNote)}</span>
                  </div>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      className={styles.requestBtn}
                      onClick={() => scrollToBoard(tr(`experiments.${exp.id}.title`, exp.title))}
                    >
                      {tr('card.requestAccess', 'Request early access')}
                    </button>

                    <button
                      type="button"
                      className={`${styles.upvoteBtn} ${isUpvoted ? styles.upvoteBtnActive : ''}`}
                      onClick={() => toggleUpvote(exp.id)}
                      aria-pressed={isUpvoted}
                    >
                      <span className={styles.upvoteTriangle} aria-hidden="true">
                        ▲
                      </span>
                      <span>
                        {tr('card.upvote', 'Upvote interest')} ({count})
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 4. HOW NEXGN WORKS ============ */}
      <section className={styles.howSection} aria-labelledby="how-nexgn-heading">
        <div className={styles.container}>
          <h2 id="how-nexgn-heading" className={styles.howHeading}>
            {tr('how.heading', 'How Nexgn works?')}
          </h2>

          <div className={styles.stepsGrid}>
            {HOW_STEPS.map((item, idx) => (
              <div key={item.step} className={styles.stepCard}>
                <span className={styles.stepLabel}>{tr(`how.steps.s${idx + 1}.step`, item.step)}</span>
                <h3 className={styles.stepTitle}>{tr(`how.steps.s${idx + 1}.title`, item.title)}</h3>
                <p className={styles.stepDesc}>
                  {item.desc ? (
                    tr(`how.steps.s${idx + 1}.desc`, item.desc)
                  ) : (
                    <>
                      {tr(`how.steps.s${idx + 1}.descBefore`, item.descBefore)}
                      <Link to={withLng(item.descLink)} className={styles.inlineLink}>
                        /changelog
                      </Link>
                      {tr(`how.steps.s${idx + 1}.descAfter`, item.descAfter)}
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5. CUSTOMER ADVISORY BOARD ============ */}
      <section
        id="advisory-board"
        className={styles.advisorySection}
        aria-labelledby="cab-heading"
      >
        <div className={styles.container}>
          <div className={styles.advisoryGrid}>
            <div className={styles.advisoryCopy}>
              <p className={styles.advisoryEyebrow}>
                {tr('cab.eyebrow', 'SHAPE THE PLATFORM')}
              </p>
              <h2 id="cab-heading" className={styles.advisoryTitle}>
                {tr('cab.title', 'Join the Nexgn Customer Advisory Board.')}
              </h2>
              <p className={styles.advisoryLead}>
                {tr(
                  'cab.lead',
                  'Get private access to Alpha builds, direct engineering office hours, and priority influence on our enterprise roadmap.'
                )}
              </p>
            </div>

            <form className={styles.advisoryForm} onSubmit={handleSubmitBoard} noValidate>
              <input
                ref={emailInputRef}
                type="email"
                required
                value={form.email}
                onChange={(e) => {
                  setForm((p) => ({ ...p, email: e.target.value }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
                placeholder={tr('cab.emailPh', 'Work email')}
                aria-label={tr('cab.emailLabel', 'Work email')}
                className={styles.formInput}
              />

              <input
                type="text"
                required
                value={form.companyRole}
                onChange={(e) => {
                  setForm((p) => ({ ...p, companyRole: e.target.value }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
                placeholder={tr('cab.companyPh', 'Company & role')}
                aria-label={tr('cab.companyLabel', 'Company and role')}
                className={styles.formInput}
              />

              <input
                type="text"
                required
                value={form.featureInterest}
                onChange={(e) => {
                  setForm((p) => ({ ...p, featureInterest: e.target.value }));
                  if (submitState !== 'idle') setSubmitState('idle');
                }}
                placeholder={tr('cab.featurePh', 'Which lab features interest you most?')}
                aria-label={tr('cab.featureLabel', 'Which lab features interest you most?')}
                className={styles.formInput}
              />

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={submitState === 'sending'}
              >
                {submitState === 'sending'
                  ? tr('cab.sending', 'Submitting application...')
                  : tr('cab.submit', 'Apply for early access')}
              </button>

              {submitState === 'invalid' && (
                <p className={styles.statusError} role="alert">
                  {tr(
                    'cab.invalid',
                    'Please enter a valid work email, your company & role, and your Lab interest.'
                  )}
                </p>
              )}

              {submitState === 'error' && (
                <p className={styles.statusError} role="alert">
                  {tr(
                    'cab.error',
                    'Could not submit right now. You can also write directly to help@nexgn.cloud.'
                  )}
                </p>
              )}

              {submitState === 'done' && (
                <p className={styles.statusSuccess} role="status" aria-live="polite">
                  <FiCheck aria-hidden="true" />
                  <span>
                    {tr(
                      'cab.done',
                      'Application received! Our Product & Labs team will reach out with early access details.'
                    )}
                  </span>
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Labs;
