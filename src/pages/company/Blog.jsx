import React, { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowRight } from 'react-icons/fi';
import { SEOHead, buildBreadcrumbs } from '../../components/seo/SEOHead';
import CtaBanner from '../../components/common/CtaBanner';
import BlogPostTemplate from '../../components/blog/BlogPostTemplate';
import useBlogAnimations from '../../hooks/useBlogAnimations';
import blogsData from './blogsData.json';
import styles from './Blog.module.css';

import ctaOtherImg from '../../assets/common/cta-blog.webp';

const LANGS = ['en', 'es', 'hi'];

const CATEGORIES = blogsData.categories || [];
const ARTICLES = blogsData.articles || [];
const TEAM = blogsData.team || [];
const PRESS_RELEASES = blogsData.pressReleases || [];

const FEATURED_POST = ARTICLES.find((a) => a.featured) || ARTICLES[0];
const GRID_POSTS = ARTICLES.filter((a) => a.slug !== FEATURED_POST?.slug);

const Blog = () => {
  const { t } = useTranslation();
  const { lng, slug } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const withLng = (path) => `/${currentLng}${path.startsWith('/') ? path : `/${path}`}`;

  const [activeCategory, setActiveCategory] = useState('View All');
  const [email, setEmail] = useState('');
  const rootRef = useRef(null);

  useBlogAnimations(rootRef, { lng: currentLng, slug });

  // When URL is /:lng/blog/:slug -> render the dynamic BlogPostTemplate
  if (slug) {
    return <BlogPostTemplate backTo="/blog" backLabel={t('blog.backToBlog', 'Go To Blog Page')} />;
  }

  const localizePost = (p) => {
    if (!p) return p;
    const k = `blog.posts.${p.slug}`;
    return {
      ...p,
      title: t(`${k}.title`, p.title),
      excerpt: t(`${k}.excerpt`, p.excerpt),
      readTime: t(`${k}.readTime`, p.readTime),
      typeLabel: t(`${k}.typeLabel`, p.typeLabel),
      relativeDate: p.relativeDate ? t(`${k}.relativeDate`, p.relativeDate) : p.relativeDate,
      categoryLabel: t(`blog.categories.${p.category}`, p.category),
    };
  };

  const featuredPost = localizePost(FEATURED_POST);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail('');
  };

  const filteredPosts = (
    activeCategory === 'View All'
      ? GRID_POSTS
      : GRID_POSTS.filter((post) => post.category === activeCategory)
  ).map(localizePost);

  const seoTitle = t('blog.seo.title', 'eSignature Engineering Blog & Press Updates');
  const seoDescription = t(
    'blog.seo.description',
    'Insights from our engineering and legal teams on cryptographic document sealing, global eSignature laws, green web architecture, and product releases.'
  );

  const blogUrl = `https://nexgn.cloud/${currentLng}/blog`;
  const allBlogEntries = [...ARTICLES, ...PRESS_RELEASES].map(localizePost);
  const blogSchema = {
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${blogUrl}#webpage`,
        url: blogUrl,
        name: `${seoTitle} | Nexgn`,
        description: seoDescription,
        inLanguage: currentLng,
        isPartOf: { '@id': 'https://nexgn.cloud/#website' },
        mainEntity: { '@id': `${blogUrl}#itemlist` },
      },
      {
        '@type': 'ItemList',
        '@id': `${blogUrl}#itemlist`,
        name: seoTitle,
        description: seoDescription,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: allBlogEntries.length,
        itemListElement: allBlogEntries.map((entry, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: entry.title,
          url: `https://nexgn.cloud/${currentLng}/blog/${entry.slug}`,
        })),
      },
      buildBreadcrumbs(currentLng, [
        { name: t('nav.home', 'Home'), url: '/' },
        { name: t('nav.blog', 'Blog & Press'), url: '/blog' },
      ]),
    ],
  };

  return (
    <div className={styles.page} ref={rootRef}>
      <div className={styles.progress} data-b="progress" aria-hidden="true" />
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={t('blog.seo.keywords', 'Nexgn engineering blog, eSignature legality insights, AES-256 cryptography, sustainable green web, Google Drive BYOS press')}
        url="/blog"
        schema={blogSchema}
      />

      {/* ============ 1. HERO ============ */}
      <section className={styles.hero} data-b="hero">
        <div className={styles.heroBg} data-b="photo" aria-hidden="true" />
        <div className={styles.shade} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow} data-b="hr">
              {t('blog.hero.eyebrow', 'YOUR UPDATES')}
            </p>
            <h1 className={styles.heroTitle} data-b="hr">
              {t('blog.hero.title1', 'Blog &')} <span className={styles.red}>{t('blog.hero.title2', 'Press')}</span>
            </h1>
            <p className={styles.heroLead} data-b="hr">
              {t('blog.hero.lead1', 'Insights on digital trust, secure infrastructure, and')}
              <br />
              {t('blog.hero.lead2', 'the future of document automation.')}
            </p>

            <form onSubmit={handleSubscribe} className={styles.subscribeForm} data-b="hr">
              <input
                type="email"
                placeholder={t('blog.hero.emailPh', 'Enter your email')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={styles.subscribeInput}
                aria-label={t('blog.hero.emailLabel', 'Email address')}
              />
              <button type="submit" className={styles.subscribeBtn} data-hv="btn">
                {t('blog.hero.subscribe', 'Subscribe')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ============ 2. FEATURED BLOG ============ */}
      {featuredPost && (
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle} data-b="head">
              {t('blog.featured.title', 'Feature Blog')}
            </h2>

            <div className={styles.featuredCard} data-b="item" data-hv="card">
              <Link
                to={withLng(`/blog/${featuredPost.slug}`)}
                className={styles.featuredImgWrapper}
              >
                 <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  width="1600"
                  height="1067"
                  className={styles.featuredImg}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </Link>
              <div className={styles.featuredContent}>
                <h3 className={styles.featuredTitle}>
                  <Link to={withLng(`/blog/${featuredPost.slug}`)}>
                    {featuredPost.title}
                  </Link>
                </h3>
                <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>

                <div className={styles.featuredMeta}>
                  <span className={styles.featuredAuthor}>{featuredPost.author}.</span>
                  <span className={styles.featuredDate}>
                    {featuredPost.relativeDate || featuredPost.date}.
                  </span>
                  <span className={styles.featuredTime}>{featuredPost.readTime}</span>
                </div>

                <Link to={withLng(`/blog/${featuredPost.slug}`)} className={styles.readMoreLink}>
                  {t('blog.readPost', 'Read Post')} <FiArrowRight data-hv="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ 3. CATEGORY TABS & GRID ============ */}
      <section className={styles.gridSection}>
        <div className={styles.container}>
          <div className={styles.tabsWrapper} data-b="head">
            <ul className={styles.tabs}>
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    className={`${styles.tabBtn} ${
                      activeCategory === cat ? styles.tabActive : ''
                    }`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {t(`blog.categories.${cat}`, cat)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.postsGrid}>
            {filteredPosts.map((post) => (
              <div key={post.id} className={styles.postCard} data-b="item" data-hv="card">
                <Link to={withLng(`/blog/${post.slug}`)} className={styles.postImgLink}>
                  <div className={styles.postImgWrapper}>
                    <img
                      src={post.image}
                      alt={post.title}
                      width="1200"
                      height="800"
                      className={styles.postImg}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className={styles.imgOverlay}>
                      <div className={styles.imgOverlayContent}>
                        <div className={styles.postAuthorDate}>
                          <span className={styles.author}>{post.author}</span>
                          <span className={styles.date}>{post.date}</span>
                        </div>
                        <span className={styles.postBadge}>{post.categoryLabel}</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className={styles.postContent}>
                  <h3 className={styles.postTitle}>
                    <Link to={withLng(`/blog/${post.slug}`)}>{post.title}</Link>
                  </h3>
                  <p className={styles.postExcerpt}>{post.excerpt}</p>
                  <Link to={withLng(`/blog/${post.slug}`)} className={styles.readMoreLink}>
                    {t('blog.readPost', 'Read Post')} <FiArrowRight data-hv="arrow" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {activeCategory !== 'View All' && (
            <div className={styles.loadMoreWrapper} data-b="head">
              <button
                type="button"
                onClick={() => setActiveCategory('View All')}
                className={styles.loadMoreBtn}
                data-hv="btn"
              >
                {t('blog.categories.View All', 'View All Articles')}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============ 4. NEXGN IN THE NEWS ============ */}
      <section className={styles.newsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleCenter} data-b="head">
            {t('blog.news.title', 'Nexgn in the News')}
          </h2>
          <div className={styles.newsCard} data-b="item">
            <div className={styles.newsContent}>
              <h3 className={styles.newsTitle}>
                {t('blog.news.heading', 'To find out more about Nexgn in the news or press releases')}
              </h3>
              <p className={styles.newsText}>{t('blog.news.text', 'Drop us a note at hello@nexgn.cloud')}</p>
              <a href="mailto:hello@nexgn.cloud" className={styles.newsBtn} data-hv="btn">
                {t('blog.news.cta', 'Reach out')}
              </a>
            </div>
            <div className={styles.newsImgWrapper}>
              <img
                src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt={t('blog.news.title', 'Nexgn in the News')}
                width="800"
                height="533"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ 5. MEET OUR TEAM ============ */}
      <section className={styles.teamSection}>
        <div className={styles.container}>
          <h2 className={styles.subSectionTitle} data-b="head">
            {t('blog.team.title', 'Meet Our Team')}
          </h2>
          <div className={styles.teamGrid}>
            {TEAM.map((member) => (
              <div key={member.name} className={styles.teamCard} data-b="item">
                <div className={styles.teamImgWrapper}>
                  <img src={member.img} alt={member.name} width="400" height="400" loading="lazy" decoding="async" />
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{t(`blog.teamRoles.${member.id}`, member.role)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 6. PRESS RELEASE ============ */}
      <section id="press" className={styles.pressSection}>
        <div className={styles.container}>
          <h2 className={styles.subSectionTitle} data-b="head">
            {t('blog.press.title', 'Press Release')}
          </h2>
          <div className={styles.pressGrid}>
            {PRESS_RELEASES.map((press) => {
              const pressTitle = t(`blog.posts.${press.slug}.title`, press.title);
              return (
                <div key={press.id} className={styles.pressCard} data-b="item" data-hv="card">
                  <Link to={withLng(`/blog/${press.slug}`)} className={styles.pressImgLink}>
                    <div className={styles.pressImgWrapper}>
                      <img src={press.image} alt={pressTitle} width="1200" height="800" loading="lazy" decoding="async" />
                    </div>
                  </Link>
                  <h3 className={styles.pressTitle}>
                    <Link to={withLng(`/blog/${press.slug}`)}>{pressTitle}</Link>
                  </h3>
                  <p className={styles.pressDate}>{press.date}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 7. CTA BANNER ============ */}
      <CtaBanner
        image={ctaOtherImg}
        title={t('cta.title', 'Start signing documents')}
        highlight={t('cta.highlight', 'signing')}
        text={t(
          'cta.text',
          'Start signing documents the simpler way. Join modern businesses sending and signing documents securely with Nexgn.'
        )}
        primary={{
          label: t('cta.primary', 'Create your free account'),
          href: 'https://sign.nexgn.cloud/signup/',
        }}
        secondary={{
          label: t('cta.secondary', 'Login'),
          href: 'https://sign.nexgn.cloud/login/',
        }}
      />
    </div>
  );
};

export default Blog;