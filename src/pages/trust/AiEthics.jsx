import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiCheckCircle, FiCpu, FiLock, FiShield } from 'react-icons/fi';
import ProductLayout, {
  ProductBulletList,
  ProductCta,
  ProductDarkBanner,
  ProductSubSection,
  ProductText,
} from '../../components/products/ProductLayout';

const LANGS = ['en', 'es', 'hi'];

const AiEthics = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const k = 'aiEthicsPage';
  const tr = (key, fallback) => t(`${k}.${key}`, fallback);

  const sections = useMemo(
    () => [
      {
        id: 'zero-training',
        navLabel: tr('training.navLabel', 'Zero Model Training'),
        title: tr('training.title', 'Zero Model Training on Customer Agreements'),
        subtitle: tr(
          'training.subtitle',
          'Your confidential contracts and templates never enter third-party or shared training datasets.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('training.commitments.title', 'Contractual Privacy Safeguards')}>
              <ProductText>
                {tr(
                  'training.commitments.desc',
                  'When teams generate drafts with Nexgn AI Template Builder or review agreements with AI Summary, inputs are processed transiently in isolated sessions solely to fulfill the active request.'
                )}
              </ProductText>
              <ProductBulletList
                items={[
                  tr('training.commitments.b1', 'Zero model training: contract text and signer metadata are never used to train foundation models.'),
                  tr('training.commitments.b2', 'Global privacy alignment: engineered for EU/UK GDPR, India DPDP Act 2023, US CCPA, South Korea PIPA, Brazil LGPD, and Israel Privacy Protection Law.'),
                  tr('training.commitments.b3', 'Full workspace control: organizations may adopt core eSignature workflows with or without AI assistance.'),
                ]}
              />
            </ProductSubSection>

            <ProductDarkBanner icon={<FiLock />}>
              {tr(
                'training.banner',
                'Cryptographic SHA-256 sealing and forensic audit trails remain deterministic and completely independent from generative AI drafts.'
              )}
            </ProductDarkBanner>
          </>
        ),
      },
      {
        id: 'human-oversight',
        navLabel: tr('oversight.navLabel', 'Human in the Loop'),
        title: tr('oversight.title', 'Mandatory Human Review & Transparency'),
        subtitle: tr(
          'oversight.subtitle',
          'AI drafts accelerate preparation, while humans retain final editorial and legal authority.'
        ),
        body: (
          <>
            <ProductSubSection title={tr('oversight.review.title', 'Verification Before Signature')}>
              <ProductText>
                {tr(
                  'oversight.review.desc',
                  'Every AI-generated agreement template and executive summary is surfaced for explicit human editing inside the Document Editor prior to dispatch or signature execution.'
                )}
              </ProductText>
            </ProductSubSection>

            <ProductCta to={`/${currentLng}/trust/privacy`} icon={<FiArrowRight />}>
              {tr('oversight.cta', 'Read Nexgn Privacy Center')}
            </ProductCta>
          </>
        ),
      },
    ],
    [t, currentLng]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'TRUST CENTER')}
      title={tr('hero.title', 'AI Ethics & Governance')}
      lead={tr(
        'hero.lead',
        'Responsible AI standards built on zero model training, transient processing, global privacy laws, and mandatory human verification.'
      )}
      align="center"
      navHeader={tr('nav.header', 'GOVERNANCE')}
      sections={sections}
      hubBriefing={{
        summary: tr(
          'briefing.summary',
          'Nexgn AI is strictly opt-in, runs inside transient zero-retention inference boundaries, and never trains public or foundational AI models on customer agreements, signatures, or templates.'
        ),
        specs: [
          { label: tr('briefing.s1Label', 'Training Policy'), value: tr('briefing.s1Value', '0% Customer Data Training') },
          { label: tr('briefing.s2Label', 'Admin Control'), value: tr('briefing.s2Value', 'Workspace-Wide Instant Opt-Out') },
          { label: tr('briefing.s3Label', 'Sealing Independence'), value: tr('briefing.s3Value', 'Deterministic SHA-256 Only') },
        ],
      }}
      seoTitle={tr('seo.title', 'AI Ethics & Zero-Training Contract Governance | Nexgn')}
      seoDescription={tr(
        'seo.description',
        'Learn how Nexgn protects confidential contracts with zero AI model training, transient inference, human review, and global privacy compliance.'
      )}
      seoKeywords={tr('seo.keywords', 'AI ethics eSignature, zero training contract AI, private agreement AI, GDPR DPDP PIPA LGPD AI governance')}
      seoUrl="/trust/ai-ethics"
    />
  );
};

export default AiEthics;
