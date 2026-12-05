import React from 'react';
import styles from './DevShared.module.css';

const METHOD_CLASS = {
  GET: styles.methodGet,
  POST: styles.methodPost,
  PATCH: styles.methodPatch,
  DELETE: styles.methodDelete,
};

const HttpMethodBadge = ({ method = 'GET', compact = false }) => {
  const upper = String(method || 'GET').toUpperCase();
  return (
    <span
      className={`${styles.methodBadge} ${METHOD_CLASS[upper] || styles.methodGet} ${
        compact ? styles.methodCompact : ''
      }`}
    >
      {upper}
    </span>
  );
};

export default HttpMethodBadge;
