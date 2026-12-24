import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiDownload } from 'react-icons/fi';
import { SEOHead, buildArticleSchema } from '../../components/seo/SEOHead';
import Reveal from '../../components/common/Reveal';
import { LegalHero } from '../../components/legal/LegalLayout';
import styles from './DPA.module.css';

const LANGS = ['en', 'es', 'hi'];

const DPA = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`legal.dpa.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Data Processing Addendum (DPA) | Nexgn Legal Hub');
  const seoDescription = tr(
    'seo.description',
    'Download the Nexgn Data Processing Addendum (DPA) covering EU GDPR, UK GDPR, India DPDP Act, Brazil LGPD, South Korea PIPA, and Israel Privacy Law.'
  );
  const pageUrl = `https://nexgn.cloud/${currentLng}/legal/dpa`;
  const schema = buildArticleSchema({
    url: pageUrl,
    name: seoTitle,
    headline: seoTitle,
    description: seoDescription,
    inLanguage: currentLng,
    section: 'Legal Policy',
  });

  return (
    <div className={styles.page}>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        url="/legal/dpa"
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Legal Policy' }}
        schema={schema}
      />

      <LegalHero
        align="center"
        eyebrow={tr('hero.eyebrow', 'LEGAL HUB')}
        title={tr('hero.title', 'Data Processing Addendum\n(DPA)')}
      />

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.leftCol}>
              <Reveal delay={0}>
                <h2 className={styles.headline}>{tr('content.headline', 'Global, EU, UK & Indian Enterprise Clients.')}</h2>
              </Reveal>
            </div>

            <div className={styles.rightCol}>
              <Reveal delay={100}>
                <p className={styles.paragraph}>
                  {tr(
                    'content.p1',
                    'For organizations governed by the EU GDPR, UK GDPR, India’s Digital Personal Data Protection (DPDP) Act, South Korea’s PIPA, Brazil’s LGPD, California’s CCPA/CPRA, or Israel’s Privacy Protection Law, Nexgn provides a pre-signed Data Processing Addendum detailing security controls, breach notice obligations, and cross-border transfer safeguards.'
                  )}
                </p>
              </Reveal>

              <Reveal delay={150}>
                <p className={styles.paragraph}>
                  {tr(
                    'content.p2',
                    'Under this DPA, your organization remains the Data Controller retaining full document ownership (including direct Google Drive BYOS routing), while NoCapCode Inc. (operating Nexgn) acts strictly as Data Processor—bound to AES-256-GCM encryption, TLS 1.3 transport security, zero foundational AI model training, and 30-day advance notification before authorizing any subprocessor listed in our Subprocessor Registry.'
                  )}
                </p>
              </Reveal>

              <Reveal delay={175}>
                <p className={styles.paragraph}>
                  {tr(
                    'content.p3',
                    'For international transfers from the EEA, UK, or Switzerland, the Addendum incorporates EU Standard Contractual Clauses (SCCs) and the UK International Data Transfer Addendum alongside DPDP Act Data Fiduciary support, guaranteed 72-hour security incident notification SLAs, verifiable deletion upon workspace termination, and direct Data Protection Officer contact at privacy@nexgn.cloud.'
                  )}
                </p>
              </Reveal>

              <Reveal delay={200}>
                <a
                  href="/assets/legal/Nexgn_DPA_PreSigned.pdf"
                  download="Nexgn_DPA_PreSigned.pdf"
                  className={styles.downloadBtn}
                >
                  <span className={styles.btnIconWrapper}>
                    <FiDownload className={styles.btnIcon} aria-hidden="true" />
                  </span>
                  {tr('content.button', 'Download Pre-Signed Nexgn DPA (PDF)')}
                </a>
              </Reveal>

              <Reveal delay={300}>
                <p className={styles.note}>
                  <strong>{tr('content.noteLabel', 'Note:')}</strong>{' '}
                  {tr(
                    'content.noteText',
                    'Download the PDF, counter-sign it via Nexgn, and retain it for your compliance records.'
                  )}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DPA;