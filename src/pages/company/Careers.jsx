import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiBriefcase, FiCpu, FiGlobe, FiShield } from 'react-icons/fi';
import ProductLayout, {
  FeatureCardsGrid,
  ProductCta,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

const Careers = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'careersPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const sections = useMemo(
    () => [
      {
        id: 'mission',
        navLabel: tr('mission.navLabel', 'Why Build Here'),
        title: tr('mission.title', 'Small Team. High Engineering Ownership.'),
        subtitle: tr(
          'mission.subtitle',
          'Building fair, privacy-respecting digital agreement infrastructure from Jaipur, India and Santa Fe, NM.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('mission.craft.title', 'How We Work at NoCapCode / Nexgn')}>
              <ProductText>
                {tr(
                  'mission.craft.desc',
                  'We believe critical business software should be lean, honest about pricing, and respectful of user storage ownership. Every engineer and operator works closely with customers across India, the United States, the UK, Europe, South Korea, Brazil, and Israel.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={3}
                items={[
                  { label: tr('mission.craft.c1', 'Lean Product Craft'), icon: <FiCpu /> },
                  { label: tr('mission.craft.c2', 'Global Compliance Rigor'), icon: <FiShield /> },
                  { label: tr('mission.craft.c3', 'India & US Hubs'), icon: <FiGlobe /> },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection title={tr('mission.stack.title', 'Core Engineering Stack & Technical Focus')}>
              <ProductText>
                {tr(
                  'mission.stack.desc',
                  'Our production architecture spans React 19 + Rsbuild SSR/prerendering, virtualized pdf.js document canvases, Node.js REST APIs, MongoDB Atlas, AES-256-GCM cryptography, deterministic SHA-256 document hashing, Google Drive BYOS OAuth sync, and zero-retention AI pipelines.'
                )}
              </ProductText>
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/contact`} icon={<FiArrowRight />}>
              {tr('mission.cta', 'Introduce Yourself via Contact')}
            </ProductCta>
          </>
        ),
      },
      {
        id: 'connect',
        navLabel: tr('connect.navLabel', 'Get in Touch'),
        title: tr('connect.title', 'Direct Talent Introductions'),
        subtitle: tr(
          'connect.subtitle',
          'No bloated agency pipelines — share your work directly with our product and engineering team.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('connect.info.title', 'Always Open to Exceptional Builders')}>
              <ProductText>
                {tr(
                  'connect.info.desc',
                  'Interested in collaborating across full-stack TypeScript/React systems, document security, or international legal operations? Reach out at help@nexgn.cloud or submit your portfolio via our contact page.'
                )}
              </ProductText>
            </ProductSubSection>
            <ProductSubSection title={tr('connect.process.title', 'How We Evaluate Candidates')}>
              <ProductText>
                {tr(
                  'connect.process.desc',
                  'Send concrete links to shipped repositories, production systems, security write-ups, or interface designs rather than generic cover letters. Engineering and product leads review introductions directly across both our Jaipur, India and Santa Fe, NM, US operations hubs.'
                )}
              </ProductText>
            </ProductSubSection>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'CAREERS')}
      title={tr('hero.title', 'Careers at Nexgn')}
      lead={tr(
        'hero.lead',
        'Join builders simplifying global eSignatures, BYOS privacy, and contract automation across India, the US, and global hubs.'
      )}
      align="center"
      navHeader={tr('nav.header', 'COMPANY')}
      sections={sections}
      hubBriefing={{
        summary: tr(
          'briefing.summary',
          'Nexgn (operated by NoCapCode Inc.) is a remote-first engineering and legal-tech team building high-speed eSignature infrastructure across Jaipur, India and Santa Fe, NM, USA.'
        ),
        specs: [
          { label: tr('briefing.s1Label', 'Engineering Hubs'), value: tr('briefing.s1Value', 'Jaipur, IN · Santa Fe, US · Remote') },
          { label: tr('briefing.s2Label', 'Primary Stack'), value: tr('briefing.s2Value', 'React 19 · Node.js · MongoDB · OpenAPI') },
          { label: tr('briefing.s3Label', 'Direct Channel'), value: tr('briefing.s3Value', 'help@nexgn.cloud') },
        ],
      }}
      seoTitle={tr('seo.title', 'Careers at Nexgn | Engineering & Global Agreement Ops')}
      seoDescription={tr(
        'seo.description',
        'Connect with the engineering and product team behind Nexgn (NoCapCode Inc.) in Jaipur, India and Santa Fe, US to build privacy-first agreement software.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn careers, NoCapCode jobs, Jaipur remote engineering, Santa Fe SaaS team, eSignature engineering')}
      seoUrl="/careers"
    />
  );
};

export default Careers;
