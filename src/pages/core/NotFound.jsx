import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SEOHead } from '../../components/seo/SEOHead';
import useNotFoundAnimations from '../../hooks/useNotFoundAnimations';
import styles from './NotFound.module.css';

// Ensure you export the line-art illustration from Figma to this path
import illustration404 from '../../assets/core/404-illustration.svg';

const LANGS = ['en', 'es', 'hi'];

const NotFound = () => {
  const { t } = useTranslation();
  const { lng } = useParams();
  const currentLng = LANGS.includes(lng) ? lng : 'en';
  const rootRef = useRef(null);

  // Initialize GSAP animations
  useNotFoundAnimations(rootRef);

  return (
    <div className={styles.page} ref={rootRef}>
      <SEOHead
        title="Page Not Found | Nexgn"
        description="The page you requested does not exist or has been moved on Nexgn."
        url="/404"
        noindex
      />
      
      <div className={styles.container}>
        <img 
          src={illustration404} 
          alt="404 Page Not Found" 
          width="388"
          height="362"
          className={styles.illustration} 
          data-nf="img" 
        />
        
        <h1 className={styles.title} data-nf="text">
          {t('notfound.title', 'Page Not Found')}
        </h1>
        
        <p className={styles.desc} data-nf="text">
          {t('notfound.desc1', 'The page you are looking for could not be found.')}
          <br />
          {t('notfound.desc2', 'It may have moved, or the URL may contain a typo.')}
        </p>

        {/* Navigates back to the current language's homepage root */}
        <Link to={`/${currentLng}`} className={styles.btn} data-nf="text">
          {t('notfound.button', 'Return to Home')}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;