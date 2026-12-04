import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCpu, FiLayers, FiServer, FiZap } from 'react-icons/fi';
import ProductLayout, {
  FeatureCardsGrid,
  ProductCta,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

const Labs = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'labsPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const sections = useMemo(
    () => [
      {
        id: 'architecture',
        navLabel: tr('arch.navLabel', 'Core Engineering'),
        title: tr('arch.title', 'Low-Memory & Sustainable Architecture'),
        subtitle: tr(
          'arch.subtitle',
          'Practical performance improvements engineered to cut bloat and keep contract signing instantaneous.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('arch.canvas.title', 'Engineered for Speed & Efficiency')}>
              <ProductText>
                {tr(
                  'arch.canvas.desc',
                  'Nexgn Labs focuses on eliminating unnecessary storage duplication and heavy client bundles. Virtualized pdf.js disc rendering reduces memory usage by 40% on 100+ page agreements while storing field positions as resolution-independent percentages.'
                )}
              </ProductText>
              <FeatureCardsGrid
                columns={3}
                items={[
                  { label: tr('arch.canvas.c1', 'Virtualized 100+ Page PDF Canvas'), icon: <FiLayers /> },
                  { label: tr('arch.canvas.c2', 'Direct-to-Drive BYOS Streaming'), icon: <FiServer /> },
                  { label: tr('arch.canvas.c3', 'Event-Driven Webhook Delivery'), icon: <FiZap /> },
                ]}
              />
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/sustainability`} icon={<FiArrowRight />}>
              {tr('arch.cta', 'Read Sustainability Architecture')}
            </ProductCta>
          </>
        ),
      },
      {
        id: 'ai-research',
        navLabel: tr('ai.navLabel', 'Applied AI Systems'),
        title: tr('ai.title', 'Zero-Retention Contract Intelligence'),
        subtitle: tr(
          'ai.subtitle',
          'Drafting and summarizing legal agreements without feeding private contracts into public model training.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('ai.privacy.title', 'Privacy-First Document Drafting')}>
              <ProductText>
                {tr(
                  'ai.privacy.desc',
                  'Nexgn AI processes prompts transiently to produce clause summaries and reusable templates inside the editor. Customer agreements are never used to train external foundation models.'
                )}
              </ProductText>
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/products/ai-builder`} icon={<FiCpu />}>
              {tr('ai.cta', 'Explore Nexgn AI Features')}
            </ProductCta>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'NEXGN LABS')}
      title={tr('hero.title', 'Nexgn Labs')}
      lead={tr(
        'hero.lead',
        'Engineering experiments in green computing, virtualized PDF rendering, Bring Your Own Storage streaming, and private contract AI.'
      )}
      align="center"
      navHeader={tr('nav.header', 'RESEARCH')}
      sections={sections}
      seoTitle={tr('seo.title', 'Nexgn Labs | Green PDF Architecture & Private Contract AI')}
      seoDescription={tr(
        'seo.description',
        'Explore Nexgn Labs engineering behind virtualized PDF rendering, zero-storage Google Drive BYOS streaming, and zero-retention contract AI.'
      )}
      seoKeywords={tr('seo.keywords', 'Nexgn Labs, virtualized PDF canvas, green eSignature engineering, zero-retention AI contracts')}
      seoUrl="/labs"
    />
  );
};

export default Labs;
