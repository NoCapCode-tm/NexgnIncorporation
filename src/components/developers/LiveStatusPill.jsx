import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { STATUS_PAGE_URL } from '../../data/developersData';
import styles from './DevShared.module.css';

const LiveStatusPill = ({ compact = false, showLink = true }) => {
  const content = (
    <span className={`${styles.statusPill} ${compact ? styles.statusCompact : ''}`}>
      <span className={styles.statusDot} aria-hidden="true" />
      <span className={styles.statusText}>All API Systems Operational</span>
      {!compact && <span className={styles.statusUptime}>· 99.98% 90-day uptime</span>}
      {showLink && <FiArrowUpRight className={styles.statusArrow} aria-hidden="true" />}
    </span>
  );

  if (!showLink) return content;

  return (
    <a
      href={STATUS_PAGE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.statusAnchor}
      aria-label="All API Systems Operational — View status.nexgn.cloud"
    >
      {content}
    </a>
  );
};

export default LiveStatusPill;
