# Nexgn Cryptographic and Security Architecture

## Executive Security Summary
Nexgn is engineered on a Zero-Trust security model, utilizing modern encryption and hashing primitives to secure document lifecycles. Designed to support global electronic signature frameworks (including the Indian IT Act 2000, US ESIGN, and EU eIDAS Standard Electronic Signatures), Nexgn emphasizes data sovereignty, auditability, and verifiable document integrity.

## 1. Document Integrity Verification (External SHA-256 Hash)
Nexgn records an externally verifiable SHA-256 checksum for completed agreements rather than embedding a cryptographic PKI/PAdES signature inside PDF files.
* **SHA-256 Document Hashing:** Upon final execution, Nexgn compiles the completed PDF and records its deterministic SHA-256 checksum in the Certificate of Completion and agreement metadata. Completed PDFs do not embed a cryptographic PDF signature (`pdfsig` / PDF reader signature panels will not treat the file as PKI-signed).
* **External Verification:** Anyone holding the completed PDF can verify its byte-for-byte integrity by computing its SHA-256 checksum externally (for example, `sha256sum`) and comparing it with the recorded Document Hash on the Certificate of Completion.

## 2. Data Encryption Standards (At Rest & In Transit)
* **In Transit (TLS 1.3):** 100% of network traffic (client-to-server and server-to-server) is encrypted via Transport Layer Security (TLS 1.3) utilizing Perfect Forward Secrecy (PFS) to thwart Man-in-the-Middle (MITM) attacks.
* **At Rest (AES-256-GCM):** All binary assets (PDFs, signature images, attachments) and database rows containing Personally Identifiable Information (PII) are encrypted at the block level using Advanced Encryption Standard 256-bit (AES-256).

## 3. Infrastructure & Network Security
* **Edge Protection:** All ingress traffic routes through enterprise Web Application Firewalls (WAF) to mitigate Distributed Denial of Service (DDoS) attacks and SQL injection attempts.
* **Domain Authority:** Nexgn's domain architecture includes strict regulatory filings and domain justifications registered with ERNET India, verifying infrastructural legitimacy for government and enterprise deployments.

## 4. Access Control & Authentication
* **TOTP 2FA Enforcement:** Workspace administrators can mandate Time-based One-Time Password (TOTP) Multi-Factor Authentication (MFA) compliant with RFC 6238.
* **Granular RBAC:** Role-Based Access Control ensures users operate on the Principle of Least Privilege (PoLP).
* **Brute-Force Mitigation:** Active session monitoring, JWT token rotation, and IP-based rate limiting prevent credential stuffing and brute-force intrusions.

## 5. Electronic Audit Trails
Nexgn's Audit Certificates capture:
- Envelope UUID v4
- IPv4 and IPv6 routing addresses
- Device Fingerprinting (Browser User-Agent, OS, Viewport)
- Authentication & Capture Methods (OTP, Email verification, captured electronic signature image—not an embedded PKI PDF signature)
- Server-recorded UTC timestamps for every lifecycle event (Viewed, Signed, Completed)
