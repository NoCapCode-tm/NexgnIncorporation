import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCheckCircle, FiCompass, FiGlobe, FiLayers, FiShield } from 'react-icons/fi';
import ProductLayout, {
  FeatureCardsGrid,
  ProductCta,
  ProductStepList,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

const Roadmap = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'roadmapPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const sections = useMemo(
    () => [
      {
        id: 'shipped',
        navLabel: tr('shipped.navLabel', 'Recently Shipped'),
        title: tr('shipped.title', 'Shipped Platform Milestones'),
        subtitle: tr('shipped.subtitle', 'Major capabilities already live inside sign.nexgn.cloud.'),
        body: (
          <>
            <ProductSubSection title={tr('shipped.v2.title', 'Core Architecture Delivered')}>
              <ProductStepList
                steps={[
                  {
                    step: 'V2.2',
                    title: tr('shipped.v2.byos', 'Dual Storage Architecture (Nexgn Managed Vault + Google Drive BYOS)'),
                    icon: <FiCheckCircle />,
                  },
                  {
                    step: 'V2.1',
                    title: tr('shipped.v2.webhooks', 'Role-Based Access Control (RBAC), Team Seats, and v2 HMAC-SHA256 Webhooks'),
                    icon: <FiCheckCircle />,
                  },
                  {
                    step: 'V2.0',
                    title: tr('shipped.v2.templates', 'Zero-Retention AI Agreement Builder, Template Library & INR/GST Billing'),
                    icon: <FiCheckCircle />,
                  },
                ]}
              />
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/changelog`} icon={<FiArrowRight />}>
              {tr('shipped.cta', 'Inspect Full Changelog')}
            </ProductCta>
          </>
        ),
      },
      {
        id: 'priorities',
        navLabel: tr('priorities.navLabel', 'Current Priorities'),
        title: tr('priorities.title', 'Global Expansion & Platform Direction'),
        subtitle: tr(
          'priorities.subtitle',
          'Deepening regional statutory clarity, developer ergonomics, and sustainable performance.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('priorities.pillars.title', 'Engineering & Compliance Focus')}>
              <ProductText>
                {tr(
                  'priorities.pillars.desc',
                  'Nexgn’s engineering roadmap prioritizes transparent compliance documentation and fast execution across key global corridors including India, the United States, the United Kingdom, the European Union, South Korea, Brazil, and Israel.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={3}
                items={[
                  { label: tr('priorities.pillars.p1', 'Global Legal Frameworks'), icon: <FiGlobe /> },
                  { label: tr('priorities.pillars.p2', 'BYOS Storage Integrations'), icon: <FiLayers /> },
                  { label: tr('priorities.pillars.p3', 'Zero-Retention AI Tooling'), icon: <FiShield /> },
                ]}
              />
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/contact`} icon={<FiCompass />}>
              {tr('priorities.cta', 'Share Feature Feedback')}
            </ProductCta>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'ROADMAP')}
      title={tr('hero.title', 'Product Roadmap')}
      lead={tr(
        'hero.lead',
        'How Nexgn evolves shipped BYOS storage, AI workflows, and global eSignature compliance with complete engineering transparency.'
      )}
      align="center"
      navHeader={tr('nav.header', 'MILESTONES')}
      sections={sections}
      seoTitle={tr('seo.title', 'Nexgn Product Roadmap & Shipped Milestones | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Review shipped Nexgn BYOS, AI, and RBAC releases alongside active engineering priorities for global eSignature workflows.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn product roadmap, eSignature milestones, BYOS roadmap, contract automation updates')}
      seoUrl="/roadmap"
    />
  );
};

export default Roadmap;
