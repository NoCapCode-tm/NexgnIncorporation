import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiDownload } from 'react-icons/fi';
import { SEOHead } from '../../components/seo/SEOHead';
import Reveal from '../../components/common/Reveal';
import { LegalHero } from '../../components/legal/LegalLayout';
import styles from './DPA.module.css';

const DPA = () => {
  const { t } = useTranslation();
  const tr = (key, fallback) => t(`legal.dpa.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Data Processing Addendum (DPA) | Nexgn Legal Hub');
  const seoDescription = tr(
    'seo.description',
    'Download the Nexgn Data Processing Addendum (DPA) covering EU GDPR, UK GDPR, India DPDP Act, Brazil LGPD, South Korea PIPA, and Israel Privacy Law commitments.'
  );

  return (
    <div className={styles.page}>
      <SEOHead title={seoTitle} description={seoDescription} url="/legal/dpa" />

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