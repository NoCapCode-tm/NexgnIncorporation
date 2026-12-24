import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { FiCalendar, FiCreditCard, FiInfo, FiUser, FiXCircle } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi2';
import useCurrentPath from '../../hooks/useCurrentPath';
import ProductLayout, {
  ProductText,
  ProductSubSection,
  FeatureCardsGrid,
  ProductNote,
  ChatExampleGrid,
} from '../../components/products/ProductLayout';

/**
 * Intelligence (Nexgn AI) hub. One page, two sections:
 *   /products/ai-summary  -> AI Agreement Summary
 *   /products/ai-builder  -> AI Template Builder
 * AISummary.jsx and AIBuilder.jsx both re-export this, ProductLayout scrolls to the section.
 */
const IntelligenceOverview = () => {
  const { t } = useTranslation();
  const pagePath = useCurrentPath('/products/ai-summary');
  const tr = (key, fallback) => t(`products.intelligence.${key}`, fallback);

  const seoTitle = tr('seo.title', 'Intelligence (Nexgn AI) | Nexgn');
  const seoDescription = tr(
    'seo.description',
    'Nexgn AI summarizes agreements before you sign and drafts new templates from a plain-language prompt, with a human always in the loop.'
  );

  const sections = useMemo(
    () => [
      {
        id: 'ai-summary',
        routeSlug: 'ai-summary',
        aliases: ['summary', 'agreement-summary'],
        navLabel: t('products.intelligence.summary.navLabel', 'AI Agreement Summary'),
        title: t('products.intelligence.summary.title', 'AI Agreement Summary'),
        subtitle: t(
          'products.intelligence.summary.subtitle',
          'Understand the agreement before you sign it.'
        ),
        seoTitle: t('products.intelligence.summary.seoTitle', 'AI Agreement Summary & Clause Review | Nexgn'),
        seoDescription: t(
          'products.intelligence.summary.seoDescription',
          'Turn dense multi-page PDF contracts into clear executive summaries highlighting payment terms, renewals, and liabilities with zero model training.'
        ),
        briefing: {
          summary: t(
            'products.intelligence.summary.briefing.summary',
            'AI Agreement Summary extracts payment milestones, termination notice periods, indemnification terms, and key deadlines from lengthy PDF contracts before signature—running strictly opt-in in ephemeral inference boundaries with zero model training.'
          ),
          specs: [
            { label: t('products.intelligence.spec.training', 'Model Training'), value: 'Zero Customer Data Training' },
            { label: t('products.intelligence.spec.retention', 'Prompt Retention'), value: 'Ephemeral (Discarded After Output)' },
            { label: t('products.intelligence.spec.control', 'Admin Toggle'), value: 'Workspace-Wide Opt-In / Opt-Out' },
          ],
          faqs: [
            {
              q: t('products.intelligence.summary.faq.q1', 'Does AI Agreement Summary train AI models on my private contracts?'),
              a: t('products.intelligence.summary.faq.a1', 'No. Contract text is routed only when opted in by a Workspace Admin via zero-retention boundaries and is never used to train foundational models.'),
            },
          ],
        },
        body: (
          <>
            <ProductSubSection
              title={t('products.intelligence.summary.beforeAfter.title', 'Before/After')}
            >
              <ProductText>
                {t(
                  'products.intelligence.summary.beforeAfter.desc',
                  'Long agreements are hard to read on a deadline. Nexgn AI pulls out the terms that matter most, so signers know what they are agreeing to before they sign. A dense wall of legal jargon, next to a clean, 5-point AI summary extracting Payment Terms, Termination Clauses, and Effective Dates.'
                )}
              </ProductText>
              <FeatureCardsGrid
                items={[
                  {
                    label: t('products.intelligence.summary.beforeAfter.payment', 'Payment Terms'),
                    icon: <FiCreditCard />,
                  },
                  {
                    label: t(
                      'products.intelligence.summary.beforeAfter.termination',
                      'Termination Clauses'
                    ),
                    icon: <FiXCircle />,
                  },
                  {
                    label: t('products.intelligence.summary.beforeAfter.dates', 'Effective Dates'),
                    icon: <FiCalendar />,
                  },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection
              title={t('products.intelligence.summary.disclaimer.title', 'Legal Disclaimer')}
            >
              <ProductNote icon={<FiInfo />}>
                {t(
                  'products.intelligence.summary.disclaimer.text',
                  'Nexgn AI is an assistant, not a lawyer. Always review original documents.'
                )}
              </ProductNote>
            </ProductSubSection>
          </>
        ),
      },
      {
        id: 'ai-builder',
        routeSlug: 'ai-builder',
        aliases: ['template-builder', 'builder'],
        navLabel: t('products.intelligence.builder.navLabel', 'AI Template Builder'),
        title: t('products.intelligence.builder.title', 'AI Template Builder'),
        subtitle: t(
          'products.intelligence.builder.subtitle',
          'Describe the agreement. Nexgn builds the draft.'
        ),
        seoTitle: t('products.intelligence.builder.seoTitle', 'AI Contract & Template Builder | Zero-Training | Nexgn'),
        seoDescription: t(
          'products.intelligence.builder.seoDescription',
          'Generate structured NDA, consulting, HR, and service agreement templates from natural language prompts and route straight to eSignature.'
        ),
        briefing: {
          summary: t(
            'products.intelligence.builder.briefing.summary',
            'AI Template Builder converts plain-language business instructions (such as jurisdiction, counterparty role, and commercial terms) into structured, editable HTML contract templates ready for human review inside the Nexgn editor.'
          ),
          specs: [
            { label: t('products.intelligence.builder.spec.review', 'Approval Workflow'), value: 'Mandatory Human-in-the-Loop Edit' },
            { label: t('products.intelligence.builder.spec.plan', 'Plan Availability'), value: 'Included in Business ($19 / ₹1,900/mo)' },
            { label: t('products.intelligence.builder.spec.privacy', 'Privacy Alignment'), value: 'GDPR · DPDP · CCPA · PIPA · LGPD' },
          ],
          faqs: [
            {
              q: t('products.intelligence.builder.faq.q1', 'Can AI-generated drafts be edited before sending to signers?'),
              a: t('products.intelligence.builder.faq.a1', 'Yes. Every draft opens directly inside your workspace rich-text and field editor so legal or team admins inspect, modify, and approve final wording first.'),
            },
          ],
        },
        body: (
          <>
            <ProductSubSection title={t('products.intelligence.builder.chat.title', 'Chat')}>
              <ProductText>
                {t(
                  'products.intelligence.builder.chat.desc',
                  'Describe the agreement you need in plain language, including the role and the jurisdiction, and Nexgn AI prepares a first draft.'
                )}
              </ProductText>
              <ChatExampleGrid
                messages={[
                  {
                    role: t('products.intelligence.builder.chat.userRole', 'USER'),
                    icon: <FiUser />,
                    text: t(
                      'products.intelligence.builder.chat.userText',
                      '“I need a non-disclosure agreement for a software developer in California.”'
                    ),
                  },
                  {
                    role: t('products.intelligence.builder.chat.aiRole', 'NEXGN AI'),
                    icon: <HiOutlineSparkles />,
                    text: t(
                      'products.intelligence.builder.chat.aiText',
                      '“Generating draft with California jurisdiction…”'
                    ),
                  },
                ]}
              />
            </ProductSubSection>

            <ProductSubSection
              title={t('products.intelligence.builder.loop.title', 'Human-in-the-Loop')}
            >
              <ProductText>
                {t(
                  'products.intelligence.builder.loop.desc',
                  'Nothing goes out until you have reviewed it. The AI generates the HTML, but the Admin retains full editing control via our rich-text editor before sending.'
                )}
              </ProductText>
            </ProductSubSection>
          </>
        ),
      },
    ],
    [t]
  );

  return (
    <ProductLayout
      eyebrow={tr('hero.eyebrow', 'PRODUCT')}
      title={tr('hero.title', 'Intelligence (Nexgn AI)')}
      lead={tr(
        'hero.lead',
        'AI agreement summaries and template generation built to accelerate review while keeping your private documents out of model training.'
      )}
      align="center"
      navHeader={tr('nav.header', 'CATEGORIES')}
      sections={sections}
      seoTitle={seoTitle}
      seoDescription={seoDescription}
      seoUrl={pagePath}
    />
  );
};

export default IntelligenceOverview;