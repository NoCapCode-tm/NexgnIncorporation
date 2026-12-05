import React, { useMemo, useState } from 'react';
import { FiCheck, FiChevronDown, FiCopy } from 'react-icons/fi';
import styles from './CodeWorkbench.module.css';

const KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'const',
  'let',
  'var',
  'function',
  'async',
  'await',
  'return',
  'if',
  'else',
  'try',
  'catch',
  'new',
  'package',
  'func',
  'defer',
  'def',
  'print',
  'curl',
]);

// Safe token-level syntax highlighter returning React elements (no innerHTML XSS risk, no line numbers copied)
const highlightLine = (line, language) => {
  const trimmed = line.trim();
  if (trimmed.startsWith('//') || trimmed.startsWith('#')) {
    return <span className={styles.tokComment}>{line}</span>;
  }

  const tokenRe = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\/\/.*$|#.*$|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*:)|\b(?:true|false|null|True|False|None)\b|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g;

  const out = [];
  let lastIdx = 0;
  let match;
  let keyIdx = 0;

  while ((match = tokenRe.exec(line)) !== null) {
    if (match.index > lastIdx) {
      out.push(line.slice(lastIdx, match.index));
    }
    const tok = match[0];
    let cls = null;

    if (tok.startsWith('//') || (tok.startsWith('#') && language !== 'tsx')) {
      cls = styles.tokComment;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      // If JSON key followed by colon outside string
      const nextSlice = line.slice(tokenRe.lastIndex);
      if (language === 'json' && /^\s*:/.test(nextSlice)) {
        cls = styles.tokProp;
      } else {
        cls = styles.tokString;
      }
    } else if (/^\d/.test(tok) || ['true', 'false', 'null', 'True', 'False', 'None'].includes(tok)) {
      cls = styles.tokLiteral;
    } else if (/^\s*:/.test(line.slice(tokenRe.lastIndex))) {
      cls = styles.tokProp;
    } else if (KEYWORDS.has(tok)) {
      cls = styles.tokKeyword;
    }

    out.push(
      cls ? (
        <span key={keyIdx++} className={cls}>
          {tok}
        </span>
      ) : (
        tok
      )
    );
    lastIdx = tokenRe.lastIndex;
  }

  if (lastIdx < line.length) {
    out.push(line.slice(lastIdx));
  }
  return out;
};

const CodeWorkbench = ({
  tabs = [],
  activeTabId,
  onTabChange,
  code,
  language = 'javascript',
  title = '',
  showTestToggle = false,
  testMode = true,
  onTestToggle,
  responseJson = '',
  responseLabel = '201 Created · JSON Response',
  defaultResponseOpen = true,
  compact = false,
}) => {
  const [internalTab, setInternalTab] = useState(tabs[0]?.id || '');
  const [copied, setCopied] = useState(false);
  const [responseOpen, setResponseOpen] = useState(defaultResponseOpen);

  const selectedId = activeTabId || internalTab || tabs[0]?.id;
  const activeTab = tabs.find((t) => t.id === selectedId) || tabs[0];

  const displayedCode = activeTab ? activeTab.code : code || '';
  const displayedLang = activeTab ? activeTab.language : language;

  const lines = useMemo(() => String(displayedCode).split('\n'), [displayedCode]);
  const responseLines = useMemo(
    () => (responseJson ? String(responseJson).split('\n') : []),
    [responseJson]
  );

  const handleSelectTab = (id) => {
    if (onTabChange) onTabChange(id);
    else setInternalTab(id);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(displayedCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`${styles.workbench} ${compact ? styles.compact : ''}`}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          {tabs.length > 0 ? (
            <div className={styles.tabs} role="tablist" aria-label="Code language selector">
              {tabs.map((tab) => {
                const active = tab.id === selectedId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.tabBtn} ${active ? styles.tabActive : ''}`}
                    onClick={() => handleSelectTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className={styles.titleLabel}>{title || displayedLang.toUpperCase()}</span>
          )}
        </div>

        <div className={styles.headerRight}>
          {showTestToggle && (
            <button
              type="button"
              role="switch"
              aria-checked={testMode}
              onClick={() => onTestToggle && onTestToggle(!testMode)}
              className={`${styles.envSwitch} ${testMode ? styles.envTest : styles.envLive}`}
              title="Toggle nxg_test_ Sandbox key vs nxg_live_ key"
            >
              <span className={styles.envDot} aria-hidden="true" />
              <span>{testMode ? 'Test Mode (nxg_test_)' : 'Live Key (nxg_live_)'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className={`${styles.copyBtn} ${copied ? styles.copyDone : ''}`}
            aria-label={copied ? 'Code copied to clipboard' : 'Copy code to clipboard'}
          >
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            <span>{copied ? 'Copied ✓' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <span className={styles.srOnly} aria-live="polite">
        {copied ? 'Code snippet copied to clipboard.' : ''}
      </span>

      <div className={styles.codeScroll}>
        <pre className={styles.pre}>
          <code className={styles.code}>
            {lines.map((ln, idx) => (
              <div key={idx} className={styles.codeLine}>
                <span className={styles.lineNum} aria-hidden="true">
                  {idx + 1}
                </span>
                <span className={styles.lineText}>
                  {ln.length ? highlightLine(ln, displayedLang) : ' '}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {responseJson && (
        <div className={styles.responseDrawer}>
          <button
            type="button"
            className={styles.responseHeader}
            onClick={() => setResponseOpen((p) => !p)}
            aria-expanded={responseOpen}
          >
            <span className={styles.respStatus}>
              <span className={styles.respDot} aria-hidden="true" />
              <span>{responseLabel}</span>
            </span>
            <FiChevronDown
              className={`${styles.respChevron} ${responseOpen ? styles.respChevronOpen : ''}`}
              aria-hidden="true"
            />
          </button>

          {responseOpen && (
            <div className={styles.respScroll}>
              <pre className={styles.pre}>
                <code className={styles.code}>
                  {responseLines.map((ln, idx) => (
                    <div key={idx} className={styles.codeLine}>
                      <span className={styles.lineText}>{highlightLine(ln, 'json')}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CodeWorkbench;
