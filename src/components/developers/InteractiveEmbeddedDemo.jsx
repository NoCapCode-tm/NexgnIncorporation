import React, { useState } from 'react';
import { FiCheck, FiFileText, FiRotateCcw, FiShield, FiXCircle } from 'react-icons/fi';
import styles from './InteractiveEmbeddedDemo.module.css';

const ACCENTS = [
  { id: 'red', hex: '#E50914', label: 'Nexgn Red' },
  { id: 'blue', hex: '#2563EB', label: 'Royal Blue' },
  { id: 'emerald', hex: '#059669', label: 'Emerald' },
];

const INITIAL_LOGS = [
  { ts: '09:41:02', event: 'nexgn:loaded', detail: '{ agreementId: "agr_91f2a", mode: "embedded" }' },
];

const timestampNow = () => {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
};

const InteractiveEmbeddedDemo = () => {
  const [theme, setTheme] = useState('light'); // light | dark
  const [accent, setAccent] = useState('#2563EB');
  const [hideBranding, setHideBranding] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [ceremonyStatus, setCeremonyStatus] = useState('pending'); // pending | consented | signed | declined
  const [logs, setLogs] = useState(INITIAL_LOGS);

  const appendLog = (event, detail) => {
    setLogs((prev) => [{ ts: timestampNow(), event, detail }, ...prev.slice(0, 5)]);
  };

  const handleToggleConsent = () => {
    if (ceremonyStatus === 'signed' || ceremonyStatus === 'declined') return;
    const next = !consentChecked;
    setConsentChecked(next);
    if (next) {
      setCeremonyStatus('consented');
      appendLog('nexgn:consent_accepted', '{ esignNotice: true, utc: "2026-12-05T09:41:14Z" }');
    } else {
      setCeremonyStatus('pending');
    }
  };

  const handleSign = () => {
    if (!consentChecked) {
      handleToggleConsent();
    }
    setCeremonyStatus('signed');
    appendLog('nexgn:signed', '{ signer: "priya@acme.io", sha256Sealed: "8a44c1...b09d" }');
  };

  const handleDecline = () => {
    setCeremonyStatus('declined');
    appendLog('nexgn:declined', '{ reason: "Requested compensation revision" }');
  };

  const handleReset = () => {
    setConsentChecked(false);
    setCeremonyStatus('pending');
    setLogs([
      { ts: timestampNow(), event: 'nexgn:loaded', detail: '{ agreementId: "agr_91f2a", reset: true }' },
    ]);
  };

  return (
    <div className={styles.sandboxShell}>
      {/* Left Controls + Event Console */}
      <div className={styles.controlsPane}>
        <div className={styles.ctrlHead}>
          <div>
            <span className={styles.ctrlEyebrow}>SDK PROPS CONFIGURATOR</span>
            <h3>Live Component Controls</h3>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className={styles.resetBtn}
            title="Reset demo state"
          >
            <FiRotateCcw aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className={styles.ctrlGroup}>
          <span className={styles.ctrlLabel}>Theme</span>
          <div className={styles.segmented}>
            {['light', 'dark'].map((mode) => (
              <button
                key={mode}
                type="button"
                className={`${styles.segBtn} ${theme === mode ? styles.segBtnActive : ''}`}
                onClick={() => setTheme(mode)}
              >
                {mode === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.ctrlGroup}>
          <span className={styles.ctrlLabel}>Host Brand Accent</span>
          <div className={styles.swatches}>
            {ACCENTS.map((c) => {
              const active = accent === c.hex;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Select ${c.label}`}
                  aria-pressed={active}
                  onClick={() => setAccent(c.hex)}
                  className={`${styles.swatchBtn} ${active ? styles.swatchActive : ''}`}
                >
                  <span className={styles.swatchDot} style={{ background: c.hex }} />
                  <span>{c.hex}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.ctrlGroup}>
          <label className={styles.switchRow}>
            <div>
              <span className={styles.ctrlLabel}>Hide Nexgn Branding</span>
              <span className={styles.planBadge}>Business / Enterprise</span>
            </div>
            <input
              type="checkbox"
              checked={hideBranding}
              onChange={(e) => setHideBranding(e.target.checked)}
              className={styles.switchInput}
            />
          </label>
        </div>

        <div className={styles.consoleBox}>
          <div className={styles.consoleHead}>
            <span>Client Event Console</span>
            <span className={styles.consoleLive}>● Listening</span>
          </div>
          <ul className={styles.logList} aria-live="polite">
            {logs.map((item, idx) => (
              <li key={idx} className={styles.logRow}>
                <span className={styles.logTs}>{item.ts}</span>
                <span className={styles.logEv}>{item.event}</span>
                <span className={styles.logDet}>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Simulated SaaS Host Frame */}
      <div className={styles.hostPane}>
        <div className={styles.hostTopBar}>
          <div className={styles.hostTitle}>
            <span className={styles.hostDot} style={{ background: accent }} />
            <strong>Acme HR Portal</strong>
            <span className={styles.hostStep}>Step 2 of 3: Sign Offer Letter</span>
          </div>
          {!hideBranding && <span className={styles.securedBadge}>Secured by Nexgn</span>}
        </div>

        <div className={`${styles.iframeCard} ${theme === 'dark' ? styles.iframeDark : styles.iframeLight}`}>
          <div className={styles.docPreview}>
            <div className={styles.docHeaderRow}>
              <FiFileText aria-hidden="true" />
              <span>Employment_Offer_Priya_Nair_2027.pdf</span>
              <span className={styles.docMeta}>SHA-256 Ready</span>
            </div>

            <div className={styles.docExcerpt}>
              <p>
                <strong>Compensation &amp; Role:</strong> Senior Product Engineer · Effective Date: January 12, 2027.
              </p>
              <p className={styles.mutedLine}>
                Execution via embedded ceremony captures IPv4 telemetry, UTC acceptance timestamps, and sealed Audit Certificate parity.
              </p>
            </div>

            <div className={styles.sigFieldBox} style={{ borderColor: accent }}>
              <span className={styles.sigFieldLabel}>REQUIRED SIGNATURE FIELD</span>
              {ceremonyStatus === 'signed' ? (
                <div className={styles.signedPreview} style={{ color: accent }}>
                  <span className={styles.cursiveSig}>Priya Nair</span>
                  <span className={styles.sealedTag}>
                    <FiShield aria-hidden="true" /> Signed &amp; Sealed
                  </span>
                </div>
              ) : ceremonyStatus === 'declined' ? (
                <div className={styles.declinedPreview}>
                  <FiXCircle aria-hidden="true" /> Agreement Declined by Signer
                </div>
              ) : (
                <span className={styles.sigPlaceholder}>
                  Accept Electronic Consent below to sign
                </span>
              )}
            </div>
          </div>

          <div className={styles.ceremonyBar}>
            <label className={styles.consentRow}>
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={handleToggleConsent}
                disabled={ceremonyStatus === 'signed' || ceremonyStatus === 'declined'}
              />
              <span>
                I consent to do business electronically under ESIGN, eIDAS &amp; India IT Act 2000.
              </span>
            </label>

            <div className={styles.ceremonyActions}>
              <button
                type="button"
                onClick={handleDecline}
                disabled={ceremonyStatus === 'signed' || ceremonyStatus === 'declined'}
                className={styles.declineBtn}
              >
                Decline
              </button>
              <button
                type="button"
                onClick={handleSign}
                disabled={ceremonyStatus === 'signed' || ceremonyStatus === 'declined'}
                style={{ backgroundColor: accent, borderColor: accent }}
                className={styles.adoptBtn}
              >
                <FiCheck aria-hidden="true" />
                <span>{ceremonyStatus === 'signed' ? 'Completed ✓' : 'Adopt Signature'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveEmbeddedDemo;
