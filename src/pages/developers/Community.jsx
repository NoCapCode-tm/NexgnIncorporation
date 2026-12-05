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
        navLabel: 'Community Channels',
        title: 'Official Builder Channels',
        subtitle: 'Ask schema questions and connect directly with Nexgn engineers.',
        body: (
          <DevInfoCards
            columns={3}
            cards={[
              {
                badges: ['GITHUB'],
                title: 'Discussions & Starters',
                desc: 'SDK Q&A, documentation fixes, and production starter repositories.',
                linkLabel: 'Visit GitHub',
                href: GITHUB_DISCUSSIONS_URL,
              },
              {
                badges: ['DISCORD'],
                title: 'Nexgn Builders Discord',
                desc: 'Real-time channels: #api-v2, #embedded-signing, #webhooks, #show-and-tell.',
                linkLabel: 'Join Discord',
                href: DISCORD_INVITE_URL,
              },
              {
                badges: ['BLOG'],
                title: 'Engineering Deep Dives',
                desc: 'Virtualised pdfjs-dist rendering, coordinate math, and VaultLink security.',
                linkLabel: 'Engineering Blog',
                to: withLng('/blog?category=engineering'),
              },
            ]}
          />
        ),
      },
      {
        id: 'starters',
        navLabel: 'Starter Kits',
        title: 'Open-Source Starter Kits',
        subtitle: 'Clone working Next.js, Express, and Node workflows.',
        body: (
          <DevInfoCards
            columns={3}
            cards={STARTER_KITS.map((k) => ({
              badges: k.badges,
              title: k.title,
              desc: k.description,
              linkLabel: 'Clone Starter',
              href: k.repoUrl,
            }))}
          />
        ),
      },
      {
        id: 'office-hours',
        navLabel: 'Office Hours & Security',
        title: 'Office Hours & Vulnerability Program',
        subtitle: 'Direct architecture Q&A and coordinated security disclosure.',
        body: (
          <>
            <ProductSubSection title="Monthly Engineering Office Hours">
              <ProductText>
                Live 45-minute technical Q&amp;A for integration reviews and webhook architecture feedback.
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
                  placeholder="developer@company.com"
                  aria-label="Developer email for office hours"
                  className={styles.reserveInput}
                />
                <button type="submit" disabled={reserveState === 'sending'} className={styles.reserveBtn}>
                  {reserveState === 'sending' ? 'Reserving...' : 'Reserve a Spot'}
                </button>
              </form>
              {reserveState === 'invalid' && (
                <p className={styles.errMsg} role="alert">
                  Enter a valid email address.
                </p>
              )}
              {reserveState === 'error' && (
                <p className={styles.errMsg} role="alert">
                  Could not submit right now. Write to help@nexgn.cloud.
                </p>
              )}
              {reserveState === 'done' && (
                <p className={styles.okMsg} role="status">
                  <FiCheck aria-hidden="true" /> Reserved! Calendar invite on the way.
                </p>
              )}
            </ProductSubSection>

            <ProductSubSection title="Security Researchers">
              <ProductText>
                <FiShield style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
                Report vulnerabilities responsibly directly to our Security Engineering team.
              </ProductText>
              <ProductCta to={withLng('/trust/vulnerability-disclosure')} icon={<FiArrowRight />}>
                Vulnerability Disclosure Program
              </ProductCta>
            </ProductSubSection>
          </>
        ),
      },
    ],
    [email, reserveState, currentLng]
  );

  return (
    <ProductLayout
      eyebrow="DEVELOPER COMMUNITY"
      title={tr('hero.title', 'Build alongside Nexgn engineers.')}
      lead="Collaborate in GitHub Discussions and Discord, clone open-source starters, or join monthly Office Hours."
      align="center"
      navHeader="COMMUNITY"
      sections={sections}
      seoTitle={tr('seo.title', 'Developer Community, Starter Kits & Office Hours | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Join Nexgn engineers on GitHub Discussions and Discord, clone Next.js/Express starter kits, and reserve monthly API office hours.'
      )}
      seoKeywords="Nexgn Developer Community, eSignature Next.js starter kit, GitHub discussions, Nexgn Discord"
      seoUrl="/developers/community"
    />
  );
};

export default Community;
