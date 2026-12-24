import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCheck, FiShield } from 'react-icons/fi';
import ProductLayout, {
  ProductCta,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';
import { DevInfoCards } from '../../components/developers/DevDocsBlocks';
import {
  DISCORD_INVITE_URL,
  GITHUB_DISCUSSIONS_URL,
  STARTER_KITS,
} from '../../data/developersData';
import styles from './Community.module.css';

const LANGS = ['en', 'es', 'hi'];
const FORM_URL = 'https://formspree.io/f/xjywppnd';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Community = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`developers.community.${key}`, fallback);
  const withLng = (path) => `/${currentLng}${path === '/' ? '' : path}`;

  const [email, setEmail] = useState('');
  const [reserveState, setReserveState] = useState('idle');

  const handleReserve = async (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_RE.test(cleaned)) {
      setReserveState('invalid');
      return;
    }
    setReserveState('sending');
    try {
      const fd = new FormData();
      fd.set('email', cleaned);
      fd.set('subject', 'Nexgn Engineering Office Hours Registration');
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setReserveState('done');
      setEmail('');
    } catch {
      setReserveState('error');
    }
  };

  const sections = useMemo(
    () => [
      {
        id: 'channels',
        navLabel: tr('s1.nav', 'Community Channels'),
        title: tr('s1.title', 'Official Builder Channels'),
        subtitle: tr('s1.subtitle', 'Ask schema questions and connect directly with Nexgn engineers.'),
        body: (
          <DevInfoCards
            columns={3}
            cards={[
              {
                badges: ['GITHUB'],
                title: tr('s1.c1.title', 'Discussions & Starters'),
                desc: tr('s1.c1.desc', 'SDK Q&A, documentation fixes, and production starter repositories.'),
                linkLabel: tr('s1.c1.cta', 'Visit GitHub'),
                href: GITHUB_DISCUSSIONS_URL,
              },
              {
                badges: ['DISCORD'],
                title: tr('s1.c2.title', 'Nexgn Builders Discord'),
                desc: tr('s1.c2.desc', 'Real-time channels: #api-v2, #embedded-signing, #webhooks, #show-and-tell.'),
                linkLabel: tr('s1.c2.cta', 'Join Discord'),
                href: DISCORD_INVITE_URL,
              },
              {
                badges: ['BLOG'],
                title: tr('s1.c3.title', 'Engineering Deep Dives'),
                desc: tr('s1.c3.desc', 'Virtualised pdfjs-dist rendering, coordinate math, and VaultLink security.'),
                linkLabel: tr('s1.c3.cta', 'Engineering Blog'),
                to: withLng('/blog'),
              },
            ]}
          />
        ),
      },
      {
        id: 'starters',
        navLabel: tr('s2.nav', 'Starter Kits'),
        title: tr('s2.title', 'Open-Source Starter Kits'),
        subtitle: tr('s2.subtitle', 'Clone working Next.js, Express, and Node workflows.'),
        body: (
          <DevInfoCards
            columns={3}
            cards={STARTER_KITS.map((k) => ({
              badges: k.badges,
              title: tr(`s2.kits.${k.id}.title`, k.title),
              desc: tr(`s2.kits.${k.id}.desc`, k.description),
              linkLabel: tr('s2.cloneCta', 'Clone Starter'),
              href: k.repoUrl,
            }))}
          />
        ),
      },
      {
        id: 'office-hours',
        navLabel: tr('s3.nav', 'Office Hours & Security'),
        title: tr('s3.title', 'Office Hours & Vulnerability Program'),
        subtitle: tr('s3.subtitle', 'Direct architecture Q&A and coordinated security disclosure.'),
        body: (
          <>
            <ProductSubSection title={tr('s3.officeTitle', 'Monthly Engineering Office Hours')}>
              <ProductText>
                {tr('s3.officeDesc', 'Live 45-minute technical Q&A for integration reviews and webhook architecture feedback.')}
              </ProductText>
              <form onSubmit={handleReserve} className={styles.reserveForm} noValidate>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (reserveState !== 'idle') setReserveState('idle');
                  }}
                  placeholder={tr('s3.emailPh', 'developer@company.com')}
                  aria-label={tr('s3.emailAria', 'Developer email for office hours')}
                  className={styles.reserveInput}
                />
                <button type="submit" disabled={reserveState === 'sending'} className={styles.reserveBtn}>
                  {reserveState === 'sending' ? tr('s3.sending', 'Reserving...') : tr('s3.submit', 'Reserve a Spot')}
                </button>
              </form>
              {reserveState === 'invalid' && (
                <p className={styles.errMsg} role="alert">
                  {tr('s3.invalid', 'Enter a valid email address.')}
                </p>
              )}
              {reserveState === 'error' && (
                <p className={styles.errMsg} role="alert">
                  {tr('s3.error', 'Could not submit right now. Write to help@nexgn.cloud.')}
                </p>
              )}
              {reserveState === 'done' && (
                <p className={styles.okMsg} role="status">
                  <FiCheck aria-hidden="true" /> {tr('s3.done', 'Reserved! Calendar invite on the way.')}
                </p>
              )}
            </ProductSubSection>

            <ProductSubSection title={tr('s3.secTitle', 'Security Researchers')}>
              <ProductText>
                <FiShield style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
                {tr('s3.secDesc', 'Report vulnerabilities responsibly directly to our Security Engineering team.')}
              </ProductText>
              <ProductCta to={withLng('/trust/vulnerability-disclosure')} icon={<FiArrowRight />}>
                {tr('s3.secCta', 'Vulnerability Disclosure Program')}
              </ProductCta>
            </ProductSubSection>
          </>
        ),
      },
    ],
    [email, reserveState, currentLng, t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'DEVELOPER COMMUNITY')}
      title={tr('hero.title', 'Build alongside Nexgn engineers.')}
      lead={tr('hero.subtitle', 'Collaborate in GitHub Discussions and Discord, clone open-source starters, or join monthly Office Hours.')}
      align="center"
      navHeader={tr('nav.header', 'COMMUNITY')}
      sections={sections}
      seoTitle={tr('seo.title', 'Developer Community, Starter Kits & Office Hours | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Join Nexgn engineers on GitHub Discussions and Discord, clone Next.js/Express starter kits, and reserve monthly API office hours.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn Developer Community, eSignature Next.js starter kit, GitHub discussions, Nexgn Discord')}
      seoUrl="/developers/community"
    />
  );
};

export default Community;
