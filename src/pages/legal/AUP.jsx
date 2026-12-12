import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiShieldOff, FiCode, FiAlertTriangle } from 'react-icons/fi';
import { SEOHead, buildArticleSchema } from '../../components/seo/SEOHead';
import LegalLayout, { LegalText, LegalBullets } from '../../components/legal/LegalLayout';

const LANGS = ['en', 'es', 'hi'];

const AUP = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const tr = (key, fallback) => t(`legal.aup.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Acceptable Use Policy | Legal Hub');
  const seoDescription = tr(
    'seo.description',
    'Review the Nexgn Acceptable Use Policy outlining prohibited activities, anti-spam rules, security guidelines, and global compliance standards.'
  );
  const pageUrl = `https://nexgn.cloud/${currentLng}/legal/acceptable-use`;
  const schema = buildArticleSchema({
    url: pageUrl,
    name: seoTitle,
    headline: seoTitle,
    description: seoDescription,
    inLanguage: currentLng,
    section: 'Legal Policy',
  });

  const sections = [
    {
      id: 'prohibited',
      navLabel: tr('policy.prohibited.navLabel', '1. Prohibited Activities'),
      title: tr('policy.prohibited.title', '1. Unlawful and Harmful Use'),
      body: (
        <>
          <LegalText>
            {tr(
              'policy.prohibited.content',
              'You may not use Nexgn to process, store, or transmit any agreements that:'
            )}
          </LegalText>
          <LegalBullets
            items={[
              {
                text: tr('policy.prohibited.b1', 'Facilitate illegal activities, fraud, or money laundering.'),
                icon: <FiShieldOff />
              },
              {
                text: tr('policy.prohibited.b2', 'Contain malicious code, malware, or viruses disguised as PDFs.'),
                icon: <FiCode />
              },
              {
                text: tr('policy.prohibited.b3', 'Involve the sale of illegal goods, weapons, or controlled substances.'),
                icon: <FiAlertTriangle />
              },
            ]}
          />
        </>
      ),
    },
    {
      id: 'spam',
      navLabel: tr('policy.spam.navLabel', '2. Spam & Abuse Prevention'),
      title: tr('policy.spam.title', '2. Signature Request Spam'),
      body: (
        <LegalText>
          {tr(
            'policy.spam.content',
            'Nexgn relies on a high email deliverability reputation. You may not use the platform to send unsolicited signature requests (spam) or to harass individuals. Accounts found to be mass-emailing unconsenting recipients will be immediately terminated without a refund.'
          )}
        </LegalText>
      ),
    },
  ];

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        url="/legal/acceptable-use"
        type="article"
        articleMeta={{ publishedTime: '2026-06-01', modifiedTime: '2026-12-12', section: 'Legal Policy' }}
        schema={schema}
      />
      <LegalLayout
        align="center"
        eyebrow={tr('hero.eyebrow', 'LEGAL HUB')}
        title={tr('hero.title', 'Acceptable Use\nPolicy')}
        lead={tr('hero.lead', 'The rules that keep Nexgn safe, reliable\nand trustworthy for everyone who signs on it.')}
        navHeader={tr('nav.header', 'ON THIS PAGE')}
        sections={sections}
      />
    </>
  );
};

export default AUP;