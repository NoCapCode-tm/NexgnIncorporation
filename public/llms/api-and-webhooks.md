# Nexgn REST API v2, Embedded Signing & HMAC Webhooks

## Overview
Nexgn provides a modern, OpenAPI 3.1 JSON REST API (`v2`), single-use embedded signing sessions, and HMAC-SHA256 webhooks engineered for SaaS teams and enterprise automation. Unlike legacy providers that charge $2,500+/year minimums or enforce XML/SOAP wrappers, Nexgn includes production API & Webhook access natively on Business ($19/mo or ₹1,900/mo) alongside a free unlimited Developer Sandbox.

- **API v2 Base URL (Live & Sandbox):** `https://api.nexgn.cloud/v2`
- **Machine-Readable OpenAPI 3.1 Spec:** `https://nexgn.cloud/openapi.json`
- **Postman Public Workspace:** `https://www.postman.com/nexgn-public`

---

## 1. Authentication & Key-Routed Isolation
Every API request requires a Bearer API key passed in the HTTP `Authorization` header over TLS 1.3:

```http
Authorization: Bearer nxg_test_YOUR_SANDBOX_KEY   # Unlimited free Sandbox (watermarked)
Authorization: Bearer nxg_live_YOUR_LIVE_KEY      # Production Workspace (Business / Enterprise)
Content-Type: application/json
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000
```

Promoting code from staging/CI to production uses the same `/v2` URL and swaps only the key prefix from `nxg_test_` to `nxg_live_`.

---

## 2. Core Agreement & Infrastructure Endpoints (`/v2`)

| Operation | Method & Endpoint | Description |
| :--- | :--- | :--- |
| **Create & Dispatch Agreement** | `POST /v2/agreements` | Creates an agreement envelope from PDFs or a saved template using normalized PDF coordinates (`xPct`, `yPct`, `widthPct`, `heightPct` in `0.0–1.0`), and routes via `email` or `embedded` mode. |
| **Upload & Merge PDFs** | `POST /v2/agreements/upload` | Uploads up to 5 PDFs (max 25 MB total) via `multipart/form-data` and merges them into a draft document. |
| **Get Agreement & Audit Trail** | `GET /v2/agreements/{id}` | Returns signer states, placed fields, SHA-256 checksum, UTC audit trail events, and VaultLink target status. |
| **Create Embedded Session** | `POST /v2/embedded/sessions` | Mints a single-use, 15-minute TTL `signingToken` strictly locked to `signerEmail` and whitelisted `allowedOrigin` (`frame-ancestors`). |
| **Instantiate Template** | `POST /v2/templates/{id}/agreements` | Creates and dispatches an agreement from a saved template by mapping template role names and merge variables. |
| **Download Completed PDF + Cert** | `GET /v2/agreements/{id}/certificate` | Returns short-lived pre-signed download URLs for the completed PDF binary and standalone SHA-256 Audit Certificate. |
| **VaultLink Config & Sync Logs** | `GET /v2/vaultlink/config` · `GET /v2/vaultlink/logs` | Inspects Google Drive BYOS vs Nexgn Dedicated Vault status and retries buffered archival transfers (`POST /v2/vaultlink/retry/{jobId}`). |

---

## 3. Event-Driven Webhooks (Zero-Polling Architecture)
Polling an API every 30 seconds wastes server CPU and triggers rate limits. Nexgn pushes instant JSON HTTP POST payloads (`v2/webhooks`, replacing deprecated `v1/hooks`) on lifecycle transitions:

- `agreement.sent`
- `agreement.viewed`
- `agreement.signed`
- `agreement.completed` (includes `sha256Hash`, `auditCertificateUrl`, and `vaultLinkPath`)
- `agreement.declined` / `agreement.expired`
- `vaultlink.synced` / `vaultlink.failed`

### Verifying Webhook Authenticity (HMAC-SHA256)
Every webhook POST request carries `X-Nexgn-Signature` (`t=<unix_timestamp>,v1=<hex_hmac>`), `X-Nexgn-Event`, and `X-Nexgn-Delivery-Id`. Reject timestamps older than 5 minutes (300 seconds) to prevent replay attacks:

```javascript
import crypto from 'node:crypto';

export function verifyNexgnWebhook(rawBody, signatureHeader, webhookSecret) {
  const parts = Object.fromEntries(
    signatureHeader.split(',').map((pair) => pair.split('='))
  );
  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Date.now() / 1000 - timestamp) > 300) {
    return false;
  }

  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  return (
    Boolean(parts.v1) &&
    parts.v1.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(parts.v1, 'hex'), Buffer.from(expected, 'hex'))
  );
}
```

---

## 4. Security & Rate Limits
- All payloads travel over **TLS 1.3** (with backward-compatible TLS 1.2+ support) and Perfect Forward Secrecy.
- Completed PDF binaries and metadata are encrypted at rest with **AES-256-GCM**.
- Plan-tiered sliding rate limits: **60 req/min** (Free Sandbox), **300 req/min** (Business), and **2,000+ req/min** (Custom Enterprise) with `X-RateLimit-Remaining` and `Retry-After` headers.
