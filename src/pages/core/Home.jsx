import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCheck, FiCheckCircle, FiCommand, FiEdit2, FiFileText, FiPlus, FiStar, FiX } from 'react-icons/fi';
import { PiHandFist } from 'react-icons/pi';
import {
  SEOHead,
  buildBreadcrumbs,
  buildSoftwareApplicationNode,
  buildSpeakableNode,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from '../../components/seo/SEOHead';
import { buildProductNode, SOFTWARE_APP_ID } from '../../utils/productSchema';
import CtaBanner from '../../components/common/CtaBanner';
import ImpactStats from '../../components/common/ImpactStats';
import useHomeAnimations from '../../hooks/useHomeAnimations';
import gsap from 'gsap';
import styles from './Home.module.css';

const SIGNUP_URL = 'https://sign.nexgn.cloud/signup/';
const LOGIN_URL = 'https://sign.nexgn.cloud/login/';

const LANGS = ['en', 'es', 'hi'];

/* =====================================================================
   IMAGES
   Drop your photos into  src/assets/home/  (the folder must exist). Any of png / jpg / jpeg /
   webp / avif / svg works, and the extension does not matter: files are picked up by NAME.
   A missing file never breaks the build, that spot just shows a dark gradient placeholder.

     hero          dark photo behind the hero (hand on keyboard)
     workflow      concrete wall / stairs
     pricing       dark curved ribbons
     cta           woman signing
     totp, hash, law, storage     the four compliance cards (4:3)
   ===================================================================== */
const imageContext = require.context('../../assets/home', false, /\.(png|jpe?g|webp|avif|svg)$/i);

const findImage = (name) => {
  const key = imageContext
    .keys()
    .find((k) => k.replace(/^\.\//, '').replace(/\.[^.]+$/, '').toLowerCase() === name);
  if (!key) return null;
  const mod = imageContext(key);
  return (mod && mod.default) || mod;
};

const badgeContext = require.context('../../assets/badges', false, /\.(png|jpe?g|webp|avif|svg)$/i);

const findBadge = (name) => {
  const key = badgeContext
    .keys()
    .find((k) => k.replace(/^\.\//, '').replace(/\.[^.]+$/, '').toLowerCase() === name);
  if (!key) return null;
  const mod = badgeContext(key);
  return (mod && mod.default) || mod;
};

const IMAGES = {
  hero: '/hero-image.webp',
  workflow: findImage('workflow'),
  pricing: findImage('pricing'),
  cta: findImage('cta'),
  totp: findImage('totp'),
  hash: findImage('hash'),
  law: findImage('law'),
  storage: findImage('storage'),
};

const bg = (src) => (src ? { '--img': `url("${src}")` } : undefined);

/* =====================================================================
   Small hooks / helpers
   ===================================================================== */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Splits a headline into words, each inside its own mask, so GSAP can slide them up one by one.
// (Done in JSX, not by editing the DOM, so React and translations keep working.)
const Words = ({ text, className = '', a = 'word' }) => {
  const words = String(text).split(' ').filter(Boolean);
  return words.map((word, i) => (
    <React.Fragment key={`${word}-${i}`}>
      <span className={styles.w}>
        <span className={`${styles.wi} ${className}`} data-a={a}>
          {word}
        </span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
};

// The red "Sign." cycles through five signature typefaces (see useHomeAnimations + .signV* in the CSS).
// Variants 2-4 are drawn with CSS (data-text), so crawlers and screen readers see "Sign." only once.
const SIGNATURE_FONTS = [
  'DM Sans',
  'Allison',
  'Alex Brush',
  'Sacramento',
  'Herr Von Muellerhoff',
];

const SignCycle = ({ text }) => (
  <span className={`${styles.sign} ${styles.red}`} data-a="hero-sign">
    <span
      className={`${styles.signV} ${styles.signV0}`}
      data-sign-v
      data-sign-font={SIGNATURE_FONTS[0]}
    >
      {text}
    </span>
    {[1, 2, 3, 4].map((n) => (
      <span
        key={n}
        className={`${styles.signV} ${styles[`signV${n}`]}`}
        data-sign-v
        data-sign-font={SIGNATURE_FONTS[n]}
        data-text={text}
        aria-hidden="true"
      />
    ))}
  </span>
);

/* =====================================================================
   Content (every string has an i18n key + English default)
   ===================================================================== */

const TRUST_TAGS = [
  { key: 't1', label: 'IT Act 2000 & BSA 2023' },
  { key: 't2', label: 'ESIGN & UETA' },
  { key: 't3', label: 'UK & EU eIDAS' },
  { key: 't4', label: 'Korea ESA · Brazil 14.063 · Israel 5761' },
  { key: 't5', label: 'AES-256-GCM Encrypted' },
];

// Verified global compliance, cryptographic, and storage standards
const LOGOS = [
  { key: 'it-act', name: 'India IT Act 2000 & BSA Sec. 63' },
  { key: 'esign', name: 'US ESIGN & UETA' },
  { key: 'uk-eidas', name: 'UK eIDAS & ECA 2000' },
  { key: 'eu-eidas', name: 'EU eIDAS Regulation' },
  { key: 'korea', name: 'South Korea ESA & PIPA' },
  { key: 'brazil', name: 'Brazil Law 14.063 & LGPD' },
  { key: 'israel', name: 'Israel Electronic Signature Law' },
  { key: 'aes256', name: 'AES-256-GCM' },
  { key: 'sha256', name: 'SHA-256 Sealing' },
  { key: 'byos', name: 'Google Drive BYOS' },
];


const LAUNCHED_ON = [
  {
    key: 'launchbuff',
    name: 'LaunchBuff',
    title: 'Featured on LaunchBuff',
    alt: 'Featured on LaunchBuff',
    src: findBadge('launchbuff'),
    w: 256,
    h: 80,
    href: 'https://launchbuff.com/products/nexgn-wv9opp',
  },
  {
    key: 'launchigniter',
    name: 'LaunchIgniter',
    title: 'Featured on LaunchIgniter',
    alt: 'Featured on LaunchIgniter',
    src: findBadge('launchigniter'),
    w: 212,
    h: 55,
    href: 'https://launchigniter.com/product/nexgn?ref=badge-nexgn',
  },
  {
    key: 'smollaunch',
    name: 'Smol Launch',
    title: 'Featured on Smol Launch',
    alt: 'Nexgn — Launching on Smol Launch',
    src: 'https://smollaunch.com/badges/launching.svg',
    w: 250,
    h: 60,
    href: 'https://smollaunch.com',
  },
  {
    key: 'startupbase-launched',
    name: 'StartupBase',
    title: 'Launched on StartupBase',
    alt: 'Launched on StartupBase',
    src: findBadge('startupbase-launched'),
    w: 300,
    h: 80,
    href: 'https://startupbase.io/products/nexgn?utm_source=startupbase&utm_medium=badge&utm_campaign=launch-badge-neutral',
  },
  {
    key: 'startupbase-featured',
    name: 'StartupBase Featured',
    title: 'Featured on StartupBase',
    alt: 'Featured on StartupBase',
    src: findBadge('startupbase-featured'),
    w: 300,
    h: 80,
    href: 'https://startupbase.io/products/nexgn?utm_source=startupbase&utm_medium=badge&utm_campaign=featured-badge-neutral',
  },
  {
    key: 'apprater',
    name: 'AppRater',
    title: 'AppRater — the independent app index',
    alt: 'AppRater — the independent app index',
    src: findBadge('apprater'),
    w: 320,
    h: 64,
    href: 'https://apprater.net',
  },
  {
    key: 'launchbison',
    name: 'LaunchBison',
    title: 'Featured on LaunchBison',
    alt: 'Featured on LaunchBison',
    src: findBadge('launchbison'),
    w: 198,
    h: 62,
    href: 'https://launchbison.com',
  },
  {
    key: 'postmake',
    name: 'Postmake',
    title: 'Featured on Postmake',
    alt: 'Featured on Postmake',
    src: findBadge('postmake'),
    w: 606,
    h: 192,
    href: 'https://postmake.io/submit',
  },
  {
    key: 'builtbyindies',
    name: 'BuiltByIndies',
    title: 'Featured on BuiltByIndies',
    alt: 'Featured on BuiltByIndies',
    src: findBadge('builtbyindies'),
    w: 250,
    h: 60,
    href: 'https://builtbyindies.com/products/nexgn?utm_source=badge&utm_medium=embed&utm_campaign=live',
  },
  {
    key: 'fazier',
    name: 'Fazier',
    title: 'Featured on Fazier',
    alt: 'Featured on Fazier',
    src: findBadge('fazier-featured'),
    w: 182,
    h: 43,
    href: 'https://fazier.com/launches/nexgn',
  },
  {
    key: 'fazier-1',
    name: 'Fazier',
    title: 'Launched on Fazier',
    alt: 'Launched on Fazier',
    src: findBadge('fazier-launched'),
    w: 103,
    h: 44,
    href: 'https://fazier.com/launches/nexgn',
  },
  {
    key: 'startupfa-me',
    name: 'Startup Fame',
    title: 'Featured on Startup Fame',
    alt: 'Featured on Startup Fame',
    src: 'https://startupfa.me/badges/featured-badge-small.webp',
    w: 150,
    h: 38,
    href: 'https://startupfa.me/s/nexgn?utm_source=nexgn.cloud',
  },
];

// Repeat 4x so GSAP's xPercent: -50 loop never shows empty gaps on wide/4K monitors
const LAUNCHED_TRACK = [
  ...LAUNCHED_ON,
  ...LAUNCHED_ON,
  ...LAUNCHED_ON,
  ...LAUNCHED_ON,
];

// Hover (or tap / focus) a step on the left and the panel on the right switches to it.
// To show a product screenshot in the white box, set `img` (imported image) on a step.
const FLOW = [
  {
    key: 'prepare',
    label: 'Prepare',
    icon: FiFileText,
    img: null,
    title: 'Make every document ready to sign.',
    text: 'Place fields visually, assign them to the right signers, and reuse templates for agreements you send often.',
    bullets: ['Flexible field placement', 'Reusable PDF and HTML templates', 'Drag-and-drop PDF editor'],
  },
  {
    key: 'sign',
    label: 'Sign',
    icon: FiEdit2,
    img: null,
    title: 'Signing should be the easy part.',
    text: 'Send recipients a clear, mobile-friendly signing link. They can complete the signing flow without creating a Nexgn account.',
    bullets: ['Mobile-friendly experience', 'Draw, type or upload signatures', 'Explicit consent before signing'],
  },
  {
    key: 'automate',
    label: 'Automate',
    icon: FiCommand,
    img: null,
    title: 'Stop chasing signatures.',
    text: 'Keep agreements moving with configured workflows, expiration settings, and reminders when supported by your plan.',
    bullets: ['Multi-signer routing', 'Smart reminders', 'Expiry and workflow controls'],
  },
  {
    key: 'prove',
    label: 'Prove',
    icon: PiHandFist,
    img: null,
    title: 'Keep the evidence with the agreement.',
    text: 'Generate a completion certificate and maintain an activity record for the actions captured by the platform.',
    bullets: ['Timestamped activity records', 'Document integrity hash', 'Completion certificate'],
  },
];

const COMPLIANCE = [
  {
    key: 'totp',
    title: 'TOTP Two-Factor Authentication',
    text: 'Protect your workspace with TOTP two-factor authentication, adding another layer of security beyond your password.',
    alt: 'Authenticator app asking to approve a sign-in request',
  },
  {
    key: 'hash',
    title: 'SHA-256 Hashing',
    text: 'SHA-256 hashing helps verify document integrity, making changes to document content detectable through hash comparison.',
    alt: 'Lines of code glowing red on a dark screen',
  },
  {
    key: 'law',
    title: 'Global eSignature Compliance',
    text: 'Engineered for legal validity across India (IT Act & BSA), the US (ESIGN/UETA), UK & EU (eIDAS), South Korea (ESA), Brazil (Law 14.063), and Israel (Law 5761-2001).',
    alt: 'Legal compliance across global eSignature frameworks',
  },
  {
    key: 'storage',
    title: 'Storage you control',
    text: 'Sync completed agreements to your connected Google Drive, helping your team keep signed documents organized alongside its existing files.',
    alt: 'Rows of server racks in a data centre',
  },
];

const YEARLY_DISCOUNT = 0.2;
const SAVE_LABEL = 'Save 20%';

const PLANS = [
  {
    key: 'free',
    name: 'Free',
    tab: 'Basic',
    dot: false,
    desc: 'Perfect for individuals and early exploration.',
    cta: 'Start Free',
    btnStyle: 'outline',
    price: { USD: 0, INR: 0 },
    features: [
      { label: 'No Credit Card', on: true },
      { label: '19 Monthly Envelopes', on: true },
      { label: '1 Workspace Seat', on: true },
      { label: 'NexVault BYOS Sync', on: true },
      { label: 'SHA-256 Audit Certificates', on: true },
      { label: 'Global ESIGN Compliance', on: true },
      { label: 'Mobile-Optimized Signing', on: true },
      { label: 'Reusable Contract Templates', on: false },
      { label: 'Smart Auto-Reminders', on: false },
    ],
  },
  {
    key: 'starter',
    name: 'Starter',
    tab: SAVE_LABEL,
    dot: true,
    featured: true,
    desc: 'Built for freelancers and small businesses.',
    cta: 'Upgrade to Starter',
    btnStyle: 'red',
    price: { USD: 9, INR: 900 },
    features: [
      { label: 'Everything in Free', on: true },
      { label: '49 Monthly Envelopes', on: true },
      { label: '5 Team Seats', on: true },
      { label: '10GB Dedicated Vault', on: true },
      { label: 'Reusable Contract Templates', on: true },
      { label: 'Smart Auto-Reminders', on: true },
      { label: 'Scheduled Agreement Delivery', on: true },
      { label: 'VaultLink Folder Routing', on: true },
      { label: 'SMS OTP Verification', on: false },
      { label: 'Nexgn AI Suite', on: false },
    ],
  },
  {
    key: 'business',
    name: 'Business',
    tab: 'Most Popular',
    dot: true,
    desc: 'Built for growing teams and businesses.',
    cta: 'Upgrade to Business',
    btnStyle: 'dark',
    price: { USD: 19, INR: 1900 },
    features: [
      { label: 'Everything in Starter', on: true },
      { label: 'Unlimited Monthly Envelopes', on: true },
      { label: '15 Team Seats', on: true },
      { label: '50GB Dedicated Vault', on: true },
      { label: 'Reusable Public Links', on: true },
      { label: 'SMS OTP Verification', on: true },
      { label: 'Nexgn AI Suite', on: true },
      { label: 'REST API & Webhooks', on: true },
      { label: 'Granular RBAC Permissions', on: true },
      { label: 'Custom Workspace Branding', on: true },
    ],
  },
];

// INR first, then USD (same order as the design)
const CURRENCIES = {
  INR: { locale: 'en-IN' },
  USD: { locale: 'en-US' },
};

const HOME_FAQ_CATEGORIES = [
  { key: 'all', label: 'All Topics' },
  { key: 'pricing', label: 'Pricing & Storage' },
  { key: 'legal', label: 'Legal & Security' },
  { key: 'workflow', label: 'Workflow & Signers' },
  { key: 'developers', label: 'Developers & API' },
];

const HOME_FAQS = [
  {
    key: 'q1',
    category: 'pricing',
    q: 'What is Nexgn and how does it differ from legacy eSignature tools?',
    a: 'Nexgn is a global electronic signature and contract workflow platform built by NoCapCode Inc. Instead of per-envelope taxes or siloed storage lock-in, Nexgn pairs flat pricing ($0, $9, or $19/mo for 15 seats and unlimited envelopes) with Google Drive BYOS and external SHA-256 document hash verification.',
    linkText: 'Compare Nexgn vs DocuSign',
    linkTo: '/alternatives/docusign',
  },
  {
    key: 'q2',
    category: 'legal',
    q: 'Where are Nexgn electronic signatures legally binding?',
    a: 'Nexgn agreements satisfy statutory electronic signature standards across India (IT Act 2000 & BSA 2023 Sec. 63), the US (ESIGN & UETA), the UK & EU (eIDAS), South Korea (Electronic Signature Act), Brazil (Law 14.063/2020 Simple/Advanced), Israel (Law 5761-2001), and UNCITRAL jurisdictions.',
    linkText: 'View Global Legality Guide',
    linkTo: '/trust/legality',
  },
  {
    key: 'q3',
    category: 'workflow',
    q: 'Do signers need a Nexgn account or paid license to sign?',
    a: 'No. Recipients review the agreement and capture explicit electronic consent directly in any mobile or desktop browser without creating an account, downloading an app, or paying any fees.',
    linkText: 'Explore Signing Experience',
    linkTo: '/products/esignature',
  },
  {
    key: 'q4',
    category: 'pricing',
    q: 'How do Google Drive BYOS and Nexgn AI protect document privacy?',
    a: 'With Bring Your Own Storage (BYOS), finalized PDFs and SHA-256 Audit Certificates sync straight to your Google Drive rather than staying locked in third-party buckets—while Starter (10 GB) and Business (50 GB) also offer opt-in Nexgn Dedicated Storage (Beta). Opt-in Nexgn AI summaries and drafts run ephemerally and never train foundational AI models.',
    linkText: 'Explore Google Drive & Storage',
    linkTo: '/products/cloud-storage',
  },
  {
    key: 'q5',
    category: 'legal',
    q: 'How are Audit Certificates delivered and how do I verify PDF integrity?',
    a: 'Each completed agreement generates a court-admissible Certificate of Completion capturing UTC timestamps, signer IPv4/IPv6 addresses, browser User-Agent context, explicit consent records, and an external SHA-256 document hash (with no embedded PDF PKI signature). By default, the signed PDF and Audit Certificate are delivered as two separate files, with an optional Google Drive merge setting in NexVault Routing & Naming Rules.',
    linkText: 'Inspect Security Architecture',
    linkTo: '/trust/security',
  },
  {
    key: 'q6',
    category: 'pricing',
    q: 'How many monthly envelopes and team seats are included in each plan?',
    a: 'Free ($0 / ₹0) includes 19 monthly envelopes and 1 seat; Starter ($9 / ₹900/mo) includes 49 monthly envelopes, 5 team seats, reusable templates, smart reminders, and 10 GB Dedicated Vault (Beta); Business ($19 / ₹1,900/mo) includes unlimited monthly envelopes, 15 seats, 50 GB Dedicated Vault (Beta), SMS OTP, Nexgn AI, and REST API/webhooks—with 20% off yearly billing and GST/Export LUT invoicing.',
    linkText: 'Compare Plans & ROI Calculator',
    linkTo: '/pricing',
  },
  {
    key: 'q7',
    category: 'workflow',
    q: 'Can I automate multi-signer order, reminders, and reusable templates?',
    a: 'Yes. Combine multiple PDFs, drag-and-drop fields across parallel or sequential signing steps, queue scheduled dispatches across timezones, trigger automatic reminders, and share self-service reusable template links for recurring NDAs or onboarding packets.',
    linkText: 'Explore Workflow Automation',
    linkTo: '/products/automation',
  },
  {
    key: 'q8',
    category: 'legal',
    q: 'What workspace security controls protect against unauthorized access?',
    a: 'Workspaces support mandatory TOTP Two-Factor Authentication (2FA), active brute-force lockouts, granular RBAC permissions for Sub-Admins, TLS 1.3 transport encryption, and AES-256-GCM encryption at rest with active session tracking.',
    linkText: 'Visit Nexgn Trust Center',
    linkTo: '/trust',
  },
  {
    key: 'q9',
    category: 'developers',
    q: 'Does Nexgn include a REST API, webhooks, and embedded signing for apps?',
    a: 'Yes. The Business plan includes Nexgn REST API v2 endpoints, HMAC-SHA256 webhook events, embedded iframe signing ceremonies, and a free Sandbox testing environment without separate high-tier enterprise API surcharges.',
    linkText: 'Read Developer API Docs',
    linkTo: '/developers',
  },
  {
    key: 'q10',
    category: 'workflow',
    q: 'Is there any storage lock-in if our team cancels or exports documents?',
    a: 'Never. Because Google Drive BYOS routes executed PDFs and SHA-256 Audit Certificates straight into folders your organization already owns, every contract remains under your direct workspace permissions even if you downgrade or switch plans.',
    linkText: 'See Sustainability & Data Model',
    linkTo: '/sustainability',
  },
];

const formatMoney = (amount, currency) =>
  new Intl.NumberFormat(CURRENCIES[currency].locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

// Monthly: show the monthly price. Yearly: show the discounted per-month price + the yearly total.
const priceInfo = (monthly, billing) => {
  if (monthly === 0 || billing === 'monthly') return { perMonth: monthly, yearlyTotal: null };
  const yearlyTotal = Math.round(monthly * 12 * (1 - YEARLY_DISCOUNT));
  return { perMonth: Math.round(yearlyTotal / 12), yearlyTotal };
};

/* =====================================================================
   Page
   ===================================================================== */

const Home = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`home.${key}`, fallback);

  const [activeTab, setActiveTab] = useState(FLOW[0].key);
  const [billing, setBilling] = useState('monthly');
  const [currency, setCurrency] = useState('USD');
  const [faqCategory, setFaqCategory] = useState('all');
  const [openFaqKey, setOpenFaqKey] = useState(HOME_FAQS[0].key);
  const tabRefs = useRef([]);
  const rootRef = useRef(null);
  const flowReady = useRef(false);
  const priceReady = useRef(false);

  // All page motion (GSAP + ScrollTrigger) lives in this hook
  useHomeAnimations(rootRef, [currentLng]);

  // Workflow: when a step changes, its text, bullets and image come in one after another
  useEffect(() => {
    if (!flowReady.current) {
      flowReady.current = true;
      return;
    }
    if (prefersReducedMotion()) return;
    const root = rootRef.current;
    if (!root) return;
    const body = root.querySelector(`#panel-${activeTab}`);
    if (body) {
      gsap.fromTo(
        body.children,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', overwrite: true }
      );
    }
  }, [activeTab]);

  // Pricing: the numbers roll in when the billing period or currency changes
  useEffect(() => {
    if (!priceReady.current) {
      priceReady.current = true;
      return;
    }
    if (prefersReducedMotion()) return;
    const root = rootRef.current;
    if (!root) return;
    gsap.fromTo(
      root.querySelectorAll('[data-price]'),
      { yPercent: 40, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out', overwrite: true }
    );
  }, [billing, currency]);

  const scrollToFlow = (e) => {
    e.preventDefault();
    document.getElementById('how-it-works')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  // Arrow keys move between steps (focus also selects the step, see onFocus below)
  const onTabKeyDown = (e) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const index = FLOW.findIndex((f) => f.key === activeTab);
    let next = index;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % FLOW.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index - 1 + FLOW.length) % FLOW.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = FLOW.length - 1;
    setActiveTab(FLOW[next].key);
    tabRefs.current[next]?.focus();
  };

  const seoTitle = tr('seo.title', 'Free eSignature Software | India, US, UK & Global | Nexgn');
  const seoDescription = tr(
    'seo.description',
    'Legally binding eSignatures, AI workflows, and Google Drive BYOS. Compliant in India, US, UK, EU, South Korea, Brazil & Israel. Free to start today.'
  );
  const seoKeywords = tr(
    'seo.keywords',
    'free eSignature software, electronic signature platform, digital signature India IT Act BSA, US ESIGN UETA, UK eIDAS, South Korea Electronic Signature Act, Brazil Law 14.063 ICP-Brasil, Israel Electronic Signature Law, Google Drive BYOS contracts'
  );

  const visibleFaqs =
    faqCategory === 'all'
      ? HOME_FAQS
      : HOME_FAQS.filter((item) => item.category === faqCategory);

  const selectFaqCategory = (nextCat) => {
    setFaqCategory(nextCat);
    const matching =
      nextCat === 'all' ? HOME_FAQS : HOME_FAQS.filter((item) => item.category === nextCat);
    if (matching.length && !matching.some((item) => item.key === openFaqKey)) {
      setOpenFaqKey(matching[0].key);
    }
  };

  const homeUrl = `https://nexgn.cloud/${currentLng}`;
  const schema = {
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${homeUrl}#webpage`,
        url: homeUrl,
        name: seoTitle,
        description: seoDescription,
        inLanguage: currentLng,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: 'https://nexgn.cloud/brand/og-image.png',
        },
        mainEntity: { '@id': SOFTWARE_APP_ID },
        speakable: buildSpeakableNode(['#home-title', '#clear-answers']),
        significantLink: [
          `https://nexgn.cloud/${currentLng}/products`,
          `https://nexgn.cloud/${currentLng}/pricing`,
          `https://nexgn.cloud/${currentLng}/trust/legality`,
          `https://nexgn.cloud/${currentLng}/alternatives`,
          `https://nexgn.cloud/${currentLng}/developers`,
          `https://nexgn.cloud/${currentLng}/help`,
        ],
      },
      buildBreadcrumbs(currentLng, [
        { name: t('nav.home', 'Home'), url: '/' },
      ]),
      buildSoftwareApplicationNode(currentLng),
      buildProductNode({
        url: homeUrl,
        name: 'Nexgn eSignature',
        description: seoDescription,
        pricingUrl: `https://nexgn.cloud/${currentLng}/pricing`,
        specs: [
          { label: 'Monthly Volume', value: '19 (Free), 49 (Starter), Unlimited (Business)' },
          { label: 'Storage Architecture', value: 'Google Drive BYOS + Dedicated Vault Beta (10GB/50GB)' },
          { label: 'Integrity Verification', value: 'External SHA-256 Hash + UTC Audit Certificate (2 files)' },
          { label: 'Encryption', value: 'TLS 1.3 in Transit · AES-256-GCM at Rest' },
          { label: 'AI Data Policy', value: 'Opt-in Only · Zero Model Training' },
        ],
      }),
      {
        '@type': 'FAQPage',
        '@id': `${homeUrl}#faq`,
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: tr(`faq.${item.key}.q`, item.q),
          acceptedAnswer: {
            '@type': 'Answer',
            text: tr(`faq.${item.key}.a`, item.a),
          },
        })),
      },
    ],
  };

  return (
    <div className={styles.page} ref={rootRef}>
      <div className={styles.progress} data-a="progress" aria-hidden="true" />
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        url="/"
        preloadImage="/hero-image.webp"
        schema={schema}
      />

      {/* ============ 1. HERO ============ */}
      <section
        className={`${styles.hero} ${styles.photoSection}`}
        style={bg(IMAGES.hero)}
        aria-labelledby="home-title"
        data-a="hero"
      >
        <div className={`${styles.photo} ${styles.photoHero}`} data-a="hero-photo" aria-hidden="true" />
        <div className={`${styles.shade} ${styles.shadeHero}`} aria-hidden="true" />

        <div className={styles.container} data-a="hero-content">
          <h1 id="home-title" className={styles.heroTitle}>
            <span className={styles.heroLine}>
              <Words text={tr('hero.line1a', 'Create.')} a="hero-word" />{' '}
              <SignCycle text={tr('hero.line1b', 'Sign.')} />
            </span>{' '}
            <span className={styles.heroLine}>
              <Words text={tr('hero.line2', 'Automate. Trust.')} a="hero-word" />
            </span>
          </h1>

          <p className={styles.heroText} data-a="hero-fade">
            <span>{tr('hero.text1', 'Send, sign and track legally binding documents from any device.')}</span>{' '}
            <span>{tr('hero.text2', 'Built in India, compliant worldwide, free to start.')}</span>
          </p>

          <div className={styles.actions} data-a="hero-fade">
            <a href={SIGNUP_URL} className={styles.btnPrimary} data-a="magnet">
              {tr('hero.cta', 'Start for free')}
            </a>
            <a href="#how-it-works" className={styles.btnGhost} onClick={scrollToFlow} data-a="magnet">
              {tr('hero.secondary', 'See how it works')}
            </a>
          </div>

          <p className={styles.note} data-a="hero-fade">
            {tr('hero.note', 'No credit card. Signers don’t need an account.')}
          </p>

          <div className={styles.legalStrip} data-a="hero-fade">
            <span className={styles.legalLead}>
              {tr(
                'hero.legal',
                'Legally valid in India, US, UK, EU, South Korea, Brazil, Israel & worldwide'
              )}
            </span>
            <ul className={styles.tags}>
              {TRUST_TAGS.map((tag) => (
                <li key={tag.key} className={styles.tag} data-a="hero-tag">
                  {tr(`hero.tags.${tag.key}`, tag.label)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ 2. TRUSTED BY / GLOBAL STANDARDS ============ */}
      <section className={styles.trusted} aria-label={tr('trusted.label', 'Architected For Global Standards')}>
        <div className={styles.container}>
          <div className={styles.trustedRow} data-a="up">
            <p className={styles.trustedLabel}>{tr('trusted.label', 'Architected For Global Standards')}</p>
            <div className={styles.marquee}>
              <ul className={styles.marqueeTrack} data-a="marquee">
                {[...LOGOS, ...LOGOS].map((std, i) => (
                  <li
                    key={`${std.key}-${i}`}
                    className={styles.logoItem}
                    aria-hidden={i >= LOGOS.length ? 'true' : undefined}
                  >
                    <span className={styles.logoWord}>{std.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 3. SUSTAINABILITY ============ */}
      <section className={`${styles.section} ${styles.impact}`}>
        <div className={styles.container}>
          <div className={styles.head}>
            <p className={styles.eyebrow} data-a="up">
              {tr('impact.eyebrow', 'Sustainability & Efficiency')}
            </p>
            <h2 className={styles.title} data-a="title">
              <Words text={tr('impact.title1', 'Every Agreement Leaves a Smaller')} />{' '}
              <Words text={tr('impact.title2', 'Footprint')} className={styles.red} />
            </h2>
          </div>

          <div data-a="up">
            <ImpactStats />
          </div>
        </div>
      </section>

      {/* ============ 4. WORKFLOW ============ */}
      <section
        id="how-it-works"
        className={`${styles.flowSection} ${styles.photoSection}`}
        style={bg(IMAGES.workflow)}
      >
        <div className={`${styles.photo} ${styles.photoFlow}`} data-a="parallax" data-speed="7" aria-hidden="true" />
        <div className={`${styles.shade} ${styles.shadeFlow}`} aria-hidden="true" />

        <div className={styles.container}>
          <div className={`${styles.head} ${styles.headLight}`}>
            <h2 className={styles.title} data-a="title">
              <Words text={tr('flow.title1', 'More than a signature.')} />
              <br />
              <Words text={tr('flow.title2a', 'A complete')} />{' '}
              <Words text={tr('flow.title2b', 'workflow.')} className={styles.red} />
            </h2>
          </div>

          <div className={styles.flow}>
            <div className={styles.flowIntro} data-a="up">
              <p className={styles.flowLead}>
                {tr('flow.lead1', 'Everything your agreements need.')}
                <br />
                {tr('flow.lead2', 'Nothing they don’t.')}
              </p>
            </div>

            <div
              className={styles.tabs}
              data-a="stagger"
              role="tablist"
              aria-orientation="vertical"
              aria-label={tr('flow.tabs', 'Workflow steps')}
              onKeyDown={onTabKeyDown}
            >
              {FLOW.map((step, i) => {
                const selected = step.key === activeTab;
                const Icon = step.icon;
                return (
                  <button
                    key={step.key}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${step.key}`}
                    aria-selected={selected}
                    aria-controls={`panel-${step.key}`}
                    tabIndex={selected ? 0 : -1}
                    className={`${styles.tab} ${selected ? styles.tabActive : ''}`}
                    onMouseEnter={() => setActiveTab(step.key)}
                    onFocus={() => setActiveTab(step.key)}
                    onClick={() => setActiveTab(step.key)}
                  >
                    <Icon className={styles.tabIcon} aria-hidden="true" />
                    <span>{tr(`flow.${step.key}.label`, step.label)}</span>
                  </button>
                );
              })}
            </div>

            {/* All four panels sit in the same grid cell and cross-fade, so the card never changes size */}
            <div className={styles.flowPanel} data-a="panel">
              <div className={styles.flowMedia}>
                {FLOW.map((step) => (
                  <div
                    key={step.key}
                    className={styles.mediaSlide}
                    data-active={step.key === activeTab}
                    aria-hidden="true"
                  >
                    {/* Product screenshot slot: set `img` on the step in FLOW */}
                    {step.img && <img src={step.img} alt="" loading="lazy" decoding="async" />}
                  </div>
                ))}
              </div>

              <div className={styles.flowBodies}>
                {FLOW.map((step) => {
                  const active = step.key === activeTab;
                  return (
                    <div
                      key={step.key}
                      role="tabpanel"
                      id={`panel-${step.key}`}
                      aria-labelledby={`tab-${step.key}`}
                      aria-hidden={!active}
                      className={styles.flowBody}
                      data-active={active}
                    >
                      <h3 className={styles.flowTitle}>{tr(`flow.${step.key}.title`, step.title)}</h3>
                      <p className={styles.flowText}>{tr(`flow.${step.key}.text`, step.text)}</p>
                      <ul className={styles.bullets}>
                        {step.bullets.map((b, i) => (
                          <li key={b}>
                            <FiCheckCircle aria-hidden="true" />
                            <span>{tr(`flow.${step.key}.b${i + 1}`, b)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            <figure className={styles.quote} data-a="up">
              <div className={styles.rating} aria-label="5.0 out of 5">
                <span className={styles.stars} aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <FiStar key={s} />
                  ))}
                </span>
                <span>5.0/5</span>
              </div>
              <blockquote className={styles.quoteText}>
                {tr(
                  'flow.quote',
                  '“We went from chasing signatures over email to getting agreements signed in minutes. It’s a game-changer.”'
                )}
              </blockquote>
              <figcaption className={styles.quoteBy}>
                {tr('flow.quoteBy', 'Head of Operations, B2B SaaS Team')}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ============ 5. COMPLIANCE ============ */}
      <section className={`${styles.section} ${styles.law}`}>
        <div className={styles.container}>
          <div className={styles.head}>
            <h2 className={`${styles.title} ${styles.lawTitle}`} data-a="title">
              <Words text={tr('law.title1', 'Designed for')} />{' '}
              <Words text={tr('law.title2', 'global')} className={styles.red} />{' '}
              <Words text={tr('law.title3', 'legal compliance.')} />
            </h2>
            <p className={styles.lead} data-a="up">
              {tr(
                'law.text',
                'Your contracts are only as good as the evidence behind them. Nexgn is built to support legally meaningful electronic agreements worldwide.'
              )}
            </p>
          </div>

          <ul className={styles.cards}>
            {COMPLIANCE.map((card, cardIdx) => (
              <li key={card.key} className={styles.card} data-a="card">
                <div className={styles.cardFrame} data-a="frame">
                  {IMAGES[card.key] ? (
                    <img
                      className={styles.cardMedia}
                      src={IMAGES[card.key]}
                      alt={tr(`law.${card.key}.alt`, card.alt)}
                      width="807"
                      height="615"
                      loading={cardIdx === 0 ? 'eager' : 'lazy'}
                      fetchPriority={cardIdx === 0 ? 'high' : undefined}
                      decoding="async"
                    />
                  ) : (
                    <div
                      className={styles.cardMedia}
                      data-k={card.key}
                      role="img"
                      aria-label={tr(`law.${card.key}.alt`, card.alt)}
                    />
                  )}
                </div>
                <h3 className={styles.cardTitle} data-a="card-text">
                  {tr(`law.${card.key}.title`, card.title)}
                </h3>
                <p className={styles.cardText} data-a="card-text">
                  {tr(`law.${card.key}.text`, card.text)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 6. PRICING ============ */}
      <section
        className={`${styles.pricing} ${styles.photoSection}`}
        style={bg(IMAGES.pricing)}
        aria-labelledby="home-pricing"
      >
        <div className={`${styles.photo} ${styles.photoPricing}`} data-a="parallax" data-speed="7" aria-hidden="true" />
        <div className={`${styles.shade} ${styles.shadePricing}`} aria-hidden="true" />

        <div className={styles.container}>
          <div className={`${styles.head} ${styles.headLight}`}>
            <h2 id="home-pricing" className={styles.title} data-a="title">
              <span className={styles.pLine}>
                <Words text={tr('pricing.title1', 'Simple pricing.')} />
              </span>{' '}
              <span className={`${styles.pLine} ${styles.pWrap}`}>
                <Words text={tr('pricing.title2a', 'Start')} />{' '}
                <Words text={tr('pricing.title2b', 'free')} className={styles.red} />
                <Words text={tr('pricing.title2c', ', scale when you’re ready.')} />
              </span>
            </h2>
            <p className={styles.pricingNote} data-a="up">
              {tr('pricing.note', 'No credit card to start. Cancel anytime.')}
            </p>
          </div>

          <div className={styles.toggles} data-a="up">
            <div className={styles.toggle} role="group" aria-label={tr('pricing.billing', 'Billing period')}>
              <button
                type="button"
                className={`${styles.toggleBtn} ${billing === 'monthly' ? styles.toggleOn : ''}`}
                aria-pressed={billing === 'monthly'}
                onClick={() => setBilling('monthly')}
              >
                {tr('pricing.monthly', 'Monthly')}
              </button>
              <button
                type="button"
                className={`${styles.toggleBtn} ${billing === 'yearly' ? styles.toggleOn : ''}`}
                aria-pressed={billing === 'yearly'}
                onClick={() => setBilling('yearly')}
              >
                {tr('pricing.yearly', 'Yearly, save 20%')}
              </button>
            </div>

            <div className={styles.toggle} role="group" aria-label={tr('pricing.currency', 'Currency')}>
              {Object.keys(CURRENCIES).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`${styles.toggleBtn} ${currency === code ? styles.toggleOn : ''}`}
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <ul className={styles.plans}>
            {PLANS.map((plan) => {
              const { perMonth, yearlyTotal } = priceInfo(plan.price[currency], billing);
              const isFree = plan.price[currency] === 0;
              return (
                <li
                  key={plan.key}
                  data-a="plan"
                  className={`${styles.plan} ${
                    plan.key === 'free'
                      ? styles.planFree
                      : plan.key === 'starter'
                        ? styles.planStarter
                        : styles.planBusiness
                  }`}
                >
                  <div className={styles.planCard}>
                    <h3 className={styles.pill}>{tr(`pricing.${plan.key}.name`, plan.name)}</h3>

                    <span className={styles.notch}>
                      <span className={styles.notchText}>
                        {plan.dot && <i className={styles.dot} aria-hidden="true" />}
                        {plan.key === 'starter'
                          ? tr('pricing.save', plan.tab)
                          : tr(`pricing.${plan.key}.tag`, plan.tab)}
                      </span>
                    </span>

                    <div className={styles.panel}>
                      <div className={styles.priceRow}>
                        <span className={styles.amountMask}>
                          <span className={styles.amount} data-price>
                            {formatMoney(perMonth, currency)}
                          </span>
                        </span>
                        <span className={styles.priceMeta}>
                          <span>/ {tr('pricing.month', 'month')}</span>
                          {!isFree && (
                            <span>
                              {yearlyTotal
                                ? `${formatMoney(yearlyTotal, currency)} ${tr('pricing.billedYearly', 'billed yearly')}`
                                : tr('pricing.billedMonthly', 'billed monthly')}
                            </span>
                          )}
                        </span>
                      </div>

                      <p className={styles.planDesc}>{tr(`pricing.${plan.key}.desc`, plan.desc)}</p>

                      <hr className={styles.divider} />

                      <ul className={styles.features}>
                        {plan.features.map((f, fIdx) => (
                          <li key={f.label} className={styles.feature}>
                            <span
                              className={`${styles.tick} ${f.on ? styles.tickOn : styles.tickOff}`}
                              aria-hidden="true"
                            >
                              {f.on ? <FiCheck /> : <FiX />}
                            </span>
                            <span>
                              {tr(`pricing.${plan.key}.f${fIdx + 1}`, f.label)}
                              {/dedicated\s+vault/i.test(f.label) && (
                                <span className={styles.featureBeta}>{t('common.beta', 'Beta')}</span>
                              )}
                              {!f.on && <span className={styles.srOnly}> ({tr('pricing.notIncluded', 'not included')})</span>}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <a href={`${SIGNUP_URL}?plan=${plan.key}`} className={styles.planBtn}>
                        {tr(`pricing.${plan.key}.cta`, plan.cta)}
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className={styles.customPlanNote} data-a="up">
            <span>
              {tr('pricing.customPrompt', 'Need enterprise volume, custom SLA, or tailored workflows?')}
            </span>{' '}
            <Link
              to={`/${currentLng}/contact?subject=sales#contact-form`}
              state={{ subject: 'sales' }}
              className={styles.customPlanLink}
            >
              {tr('pricing.customCta', 'For a custom plan, click here')}
              <FiArrowRight className={styles.customPlanArrow} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* ============ 6B. FEATURED & LAUNCHED ON ============ */}
      <section
        className={`${styles.trusted} ${styles.featuredOn}`}
        aria-label={tr('featuredOn.label', 'Featured & Launched On')}
      >
        <div className={styles.container}>
          <div className={styles.trustedRow} data-a="up">
            <p className={styles.trustedLabel}>
              {tr('featuredOn.label', 'Featured & Launched On')}
            </p>
            <div className={styles.marquee}>
              <ul className={styles.marqueeTrack} data-a="marquee">
                {LAUNCHED_TRACK.map((item, i) => {
                  const isDup = i >= LAUNCHED_ON.length;
                  const content = item.src ? (
                    <img
                      src={item.src}
                      alt={!isDup ? item.alt || item.name : ''}
                      width={item.w}
                      height={item.h}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className={styles.logoWord}>{item.name}</span>
                  );

                  return (
                    <li
                      key={`${item.key}-${i}`}
                      className={styles.logoItem}
                      aria-hidden={isDup ? 'true' : undefined}
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={item.title || item.name}
                          className={styles.logoLink}
                          tabIndex={isDup ? -1 : undefined}
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 6C. CLEAR ANSWERS / CONNECTED FAQ & AEO SECTION ============ */}
      <section
        id="clear-answers"
        className={`${styles.section} ${styles.faqBand}`}
        aria-labelledby="home-faq-heading"
      >
        <div className={styles.container}>
          <div className={styles.faqLayout}>
            <div className={styles.faqSide}>
              <p className={`${styles.eyebrow} ${styles.faqEyebrow}`} data-a="up">
                {tr('faq.eyebrow', 'Clear Answers')}
              </p>
              <h2 id="home-faq-heading" className={`${styles.title} ${styles.faqTitle}`} data-a="title">
                <Words text={tr('faq.title1', 'Common questions before')} />{' '}
                <Words text={tr('faq.title2', 'switching.')} className={styles.red} />
              </h2>
              <p className={styles.faqLead} data-a="up">
                {tr(
                  'faq.lead',
                  'Everything legal, IT, and operations teams verify across workflows, pricing, storage ownership, and SHA-256 audit evidence.'
                )}
              </p>

              <div
                className={styles.faqTabs}
                role="tablist"
                aria-label={tr('faq.filterLabel', 'Filter questions by topic')}
                data-a="up"
              >
                {HOME_FAQ_CATEGORIES.map((cat) => {
                  const selected = faqCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`${styles.faqTab} ${selected ? styles.faqTabActive : ''}`}
                      onClick={() => selectFaqCategory(cat.key)}
                    >
                      {tr(`faq.tabs.${cat.key}`, cat.label)}
                    </button>
                  );
                })}
              </div>

              <div className={styles.faqShortcuts} data-a="up">
                <Link to={`/${currentLng}/help`} className={styles.faqShortcutLink}>
                  <span>{tr('faq.allHelp', 'Browse all Help Center guides')}</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className={styles.faqMain} data-a="up">
              <div className={styles.faqAccordion}>
                {visibleFaqs.map((item) => {
                  const isOpen = openFaqKey === item.key;
                  const numLabel = String(HOME_FAQS.findIndex((f) => f.key === item.key) + 1).padStart(2, '0');
                  const panelId = `home-faq-panel-${item.key}`;
                  return (
                    <div
                      key={item.key}
                      className={styles.faqItem}
                      data-open={isOpen ? 'true' : 'false'}
                    >
                      <h3 className={styles.faqQHeading}>
                        <button
                          type="button"
                          id={`home-faq-trigger-${item.key}`}
                          className={styles.faqTrigger}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqKey(isOpen ? '' : item.key)}
                        >
                          <span className={styles.faqIndex} aria-hidden="true">
                            {numLabel}
                          </span>
                          <span className={styles.faqQText}>{tr(`faq.${item.key}.q`, item.q)}</span>
                          <span className={styles.faqPlusWrap} aria-hidden="true">
                            <FiPlus className={styles.faqPlusIcon} />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={`home-faq-trigger-${item.key}`}
                        className={styles.faqAnswerClip}
                        data-open={isOpen ? 'true' : 'false'}
                      >
                        <div className={styles.faqAnswerInner}>
                          <p className={styles.faqA}>{tr(`faq.${item.key}.a`, item.a)}</p>
                          {item.linkTo && (
                            <Link
                              to={`/${currentLng}${item.linkTo}`}
                              className={styles.faqDeepLink}
                              tabIndex={isOpen ? undefined : -1}
                            >
                              <span>{tr(`faq.${item.key}.linkText`, item.linkText)}</span>
                              <FiArrowRight aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 7. FINAL CTA (reusable: src/components/common/CtaBanner) ============ */}
      <div data-a="expand">
        <CtaBanner
          image={IMAGES.cta}
          title={tr('cta.title', 'Start signing documents')}
          highlight={tr('cta.highlight', 'signing')}
          text={tr(
            'cta.text',
            'Start signing documents the simpler way. Join modern businesses sending and signing documents securely with Nexgn.'
          )}
          primary={{ label: tr('cta.primary', 'Create your free account'), href: SIGNUP_URL }}
          secondary={{ label: tr('cta.secondary', 'Login'), href: LOGIN_URL }}
        />
      </div>
    </div>
  );
};

export default Home;