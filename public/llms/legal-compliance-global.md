# Global Legal Compliance & Evidentiary Validity

## Overview
Nexgn is engineered to satisfy and exceed statutory requirements governing electronic signatures globally across **India, the United States, the United Kingdom, the European Union, South Korea, Brazil, Israel, and UNCITRAL-aligned jurisdictions**. Every document signed through Nexgn combines explicit consent capture, signer identity attribution telemetry, SHA-256 cryptographic hashing, and a downloadable forensic Audit Certificate.

## 1. India: Information Technology Act, 2000, BSA 2023 & DPDP Act
* **Information Technology Act, 2000 (Sections 3A, 5 & 10A):** Electronic contracts formed through Nexgn satisfy statutory electronic record validity and cannot be denied enforceability solely because they were executed electronically (where local statute mandates Aadhaar eSign / CA hardware DSC tokens for government filings, use an accredited CA).
* **Bharatiya Sakshya Adhiniyam (BSA), 2023 Section 63 (replacing Indian Evidence Act, 1872 Section 65B):** Nexgn preserves UTC server timestamps, signer email/session identifiers, IPv4/IPv6 logs, User-Agent records, and cryptographic SHA-256 file hashes to support electronic record admissibility in Indian courts.
* **Privacy:** Aligned with the Digital Personal Data Protection (DPDP) Act, 2023 through explicit consent overlays and BYOS storage control.

## 2. United States: ESIGN Act, UETA & CCPA
* **Federal ESIGN Act (2000) & State UETA:** Nexgn captures affirmative electronic consent prior to viewing agreements, demonstrates signer intent, and makes signed PDFs + audit records reproducible by all parties across all 50 US states.
* **Privacy:** Aligned with California Consumer Privacy Act (CCPA / CPRA) requirements with zero personal data sales.

## 3. United Kingdom: UK eIDAS, ECA 2000 & UK GDPR
* **Electronic Communications Act 2000 (Section 7) & UK eIDAS:** Standard and Advanced Electronic Signatures captured with Nexgn are legally admissible in evidence across England, Wales, Scotland, and Northern Ireland.
* **Privacy:** Pre-signed DPA coverage for UK GDPR compliance.

## 4. European Union: eIDAS Regulation & GDPR
* **Regulation (EU) No 910/2014 (eIDAS):** Nexgn supports Standard and Advanced Electronic Signatures (Article 25 non-discrimination of electronic form) across EU member states. Where a specific transaction mandates a Qualified Electronic Signature (QES), parties should use an accredited EU Qualified Trust Service Provider (QTSP).
* **Privacy:** Full GDPR Data Processing Addendum (DPA), DSAR workflows, and BYOS data sovereignty.

## 5. South Korea: Electronic Signature Act & PIPA
* **Korean Electronic Signature Act (reformed Digital Signature Act, KISA standards) & Framework Act on Electronic Documents:** Electronic signatures cannot be denied legal effect solely for lack of an accredited certificate in private commercial transactions. Nexgn pairs consent logging and email/SMS OTP identity assurance with external SHA-256 hash verification.
* **Privacy (PIPA):** Aligned with South Korea's Personal Information Protection Act (PIPA) through transparent purpose notice, RBAC access controls, and zero-training AI isolation.

## 6. Brazil: Law No. 14.063/2020, MP 2.200-2/2001 & LGPD
* **Provisional Measure No. 2.200-2/2001 (Art. 10 §2) & Law No. 14.063/2020:** Nexgn provides legally valid **Simple and Advanced Electronic Signatures** recognized for private B2B, commercial, HR, and real estate contracts across Brazil (use an ICP-Brasil certificate when specific public/fiscal filings mandate Qualified ICP-Brasil signatures).
* **Privacy (LGPD):** Aligned with Lei Geral de Proteção de Dados (Law No. 13.709/2018) via AES-256-GCM encryption, data subject rights support, and customer-controlled Google Drive storage.

## 7. Israel: Electronic Signature Law, 5761-2001 & Privacy Protection Law
* **Electronic Signature Law, 5761-2001:** Commercial contracts and agreements executed electronically on Nexgn are legally enforceable under Israel's framework, supported by signer attribution telemetry, explicit execution consent, and SHA-256 post-signature tamper verification.
* **Privacy:** Aligned with Israel's Privacy Protection Law (5741-1981) and Data Security Regulations through TLS 1.3 transport security, TOTP MFA, and data minimization.

## 8. Global Commerce: UNCITRAL Model Laws
* Across UNCITRAL Model Law jurisdictions (including Singapore, Australia, UAE, Canada, and Japan), Nexgn's audit trail, attribution metadata, and externally verifiable SHA-256 document hash provide evidentiary support. Confirm domain-specific statutory exclusions (such as wills, immovable property deeds, or negotiable instruments) with local legal counsel.

## External Document Integrity Verification (SHA-256 Document Hash)
Upon final signature, Nexgn computes a deterministic **SHA-256 document hash** over the completed PDF and stores it in the Certificate of Completion and agreement metadata. Completed PDFs do not carry an embedded cryptographic PDF/PKI signature—integrity is verified externally by running a SHA-256 hash check on the PDF file and confirming it matches the hash recorded on the Certificate.
