import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import styles from './DevDocsBlocks.module.css';

/* Clean horizontally scrollable table styled cleanly to match ProductLayout */
export const DevCompactTable = ({ headers = [], rows = [] }) => (
  <div className={styles.tableCard}>
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, idx) => (
            <tr key={idx}>
              {cells.map((cell, cIdx) => (
                <td key={cIdx}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* Responsive action strip inside ProductSubSection */
export const DevActionRow = ({ actions = [] }) => (
  <div className={styles.actionRow}>
    {actions.map((act) => {
      const cls = act.primary ? styles.btnPrimary : styles.btnSecondary;
      if (act.href) {
        return (
          <a
            key={act.label}
            href={act.href}
            download={act.download}
            target={act.download ? undefined : '_blank'}
            rel={act.download ? undefined : 'noopener noreferrer'}
            className={cls}
          >
            <span>{act.label}</span>
            {act.download ? act.icon : <FiArrowUpRight aria-hidden="true" />}
          </a>
        );
      }
      return (
        <Link key={act.label} to={act.to} className={cls}>
          <span>{act.label}</span>
          <FiArrowRight aria-hidden="true" />
        </Link>
      );
    })}
  </div>
);

/* Clean 2- or 3-column Info/Link Cards matching ProductLayout card surfaces */
export const DevInfoCards = ({ cards = [], columns = 2 }) => (
  <div className={styles.cardsGrid} data-cols={columns}>
    {cards.map((card) => (
      <div key={card.title} className={styles.infoCard}>
        <div className={styles.infoHead}>
          {card.badges && card.badges.length > 0 && (
            <div className={styles.badges}>
              {card.badges.map((b) => (
                <span key={b} className={styles.badge}>
                  {b}
                </span>
              ))}
            </div>
          )}
          {card.actionTop}
        </div>
        <h4 className={styles.infoTitle}>{card.title}</h4>
        <p className={styles.infoDesc}>{card.desc}</p>
        {card.extra}
        {card.linkLabel &&
          (card.href ? (
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.infoLink}
            >
              <span>{card.linkLabel}</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ) : card.to ? (
            <Link to={card.to} className={styles.infoLink}>
              <span>{card.linkLabel}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          ) : null)}
      </div>
    ))}
  </div>
);

/* Copyable command pill row (used for npm install & sandbox magic values) */
export const DevCopyRow = ({ label, value, desc }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={styles.copyRowCard}>
      <div className={styles.copyTop}>
        {label && <span className={styles.copyLabel}>{label}</span>}
        <code className={styles.copyCode}>{value}</code>
        <button
          type="button"
          onClick={handleCopy}
          className={styles.copyIconBtn}
          aria-label={`Copy ${value}`}
        >
          {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      {desc && <p className={styles.copyDesc}>{desc}</p>}
    </div>
  );
};
