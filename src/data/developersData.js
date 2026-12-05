// Single source of truth for Nexgn REST API v2 Documentation, SDKs, Webhooks, Sandbox & Community
// Routes and schemas mirror /public/openapi.json (OpenAPI 3.1).

export const DEV_BASE_URL = 'https://api.nexgn.cloud/v2';
export const SANDBOX_SETTINGS_URL = 'https://sign.nexgn.cloud/settings?tab=integrations';
export const POSTMAN_WORKSPACE_URL = 'https://postman.com/nexgn-public';
export const STATUS_PAGE_URL = 'https://status.nexgn.cloud';
export const GITHUB_DISCUSSIONS_URL = 'https://github.com/nocapcode/nexgn-starters';
export const DISCORD_INVITE_URL = 'https://discord.com/invite/nexgn-builders';

export const HUB_HERO_WORKBENCH = (testMode = true) => {
  const key = testMode ? 'nxg_test_94f2a8c1e7b0' : 'nxg_live_82d9c4f1a0e3';
  return {
    tabs: [
      {
        id: 'node',
        label: 'Node.js',
        language: 'javascript',
        code: `import { Nexgn } from '@nexgn/node';

const nexgn = new Nexgn('${key}');

const agreement = await nexgn.agreements.create({
  templateId: 'tpl_nda_2026',
  title: 'Mutual NDA — Acme Corp',
  deliveryMode: 'email',
  signers: [
    { name: 'Priya Nair', email: 'priya@acme.io', order: 1 },
  ],
  vaultLink: { target: 'google_drive', folder: '/Signed NDAs/2026' },
});

console.log(agreement.envelopeId, agreement.signingUrl);`,
      },
      {
        id: 'react',
        label: 'React (Embedded)',
        language: 'tsx',
        code: `import { NexgnSigner } from '@nexgn/react';

export function OfferAcceptanceModal({ signingToken, onComplete }) {
  return (
    <NexgnSigner
      token={signingToken}
      theme="dark"
      accentColor="#E50914"
      onConsentAccepted={(e) => console.log('Consent UTC:', e.timestampUtc)}
      onSigned={(e) => onComplete(e.agreementId, e.sha256Hash)}
      onDeclined={(e) => console.warn('Declined:', e.reason)}
    />
  );
}`,
      },
      {
        id: 'curl',
        label: 'cURL',
        language: 'bash',
        code: `curl -X POST https://api.nexgn.cloud/v2/agreements \\
  -H "Authorization: Bearer ${key}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "templateId": "tpl_nda_2026",
    "title": "Mutual NDA — Acme Corp",
    "deliveryMode": "email",
    "signers": [
      { "name": "Priya Nair", "email": "priya@acme.io", "order": 1 }
    ],
    "vaultLink": { "target": "google_drive", "folder": "/Signed NDAs/2026" }
  }'`,
      },
      {
        id: 'python',
        label: 'Python',
        language: 'python',
        code: `import requests

res = requests.post(
    "https://api.nexgn.cloud/v2/agreements",
    headers={
        "Authorization": "Bearer ${key}",
        "Content-Type": "application/json",
    },
    json={
        "templateId": "tpl_nda_2026",
        "title": "Mutual NDA — Acme Corp",
        "deliveryMode": "email",
        "signers": [{"name": "Priya Nair", "email": "priya@acme.io", "order": 1}],
        "vaultLink": {"target": "google_drive", "folder": "/Signed NDAs/2026"},
    },
)
print(res.status_code, res.json())`,
      },
    ],
    responseJson: `{
  "envelopeId": "agr_01JH7K9X2P8M4Q",
  "mode": "${testMode ? 'sandbox' : 'live'}",
  "status": "in_progress",
  "signingUrl": "https://sign.nexgn.cloud/s/tok_81d94e0c?env=${testMode ? 'test' : 'live'}",
  "vaultLinkTarget": "google_drive:/Signed NDAs/2026",
  "sha256Sealed": false,
  "createdAt": "2026-12-05T09:15:22.410Z"
}`,
  };
};

export const PLAN_ACCESS_ROWS = [
  {
    capability: 'Sandbox API (nxg_test_)',
    free: 'Unlimited (Watermarked)',
    business: 'Unlimited (Watermarked)',
    custom: 'Unlimited (Watermarked)',
  },
  {
    capability: 'Live Production API (nxg_live_)',
    free: 'Sandbox Only',
    business: 'Included (Unlimited Envelopes)',
    custom: 'High-Volume Dedicated SLA',
  },
  {
    capability: 'Rate Limit',
    free: '60 req / min',
    business: '300 req / min',
    custom: '2,000+ req / min (Custom)',
  },
  {
    capability: 'Webhook Endpoints',
    free: 'Up to 2 (Sandbox)',
    business: 'Up to 10 (Live + Sandbox)',
    custom: 'Unlimited + Custom Retries',
  },
  {
    capability: 'Embedded White-Label Signing',
    free: 'Sandbox Preview',
    business: 'Included',
    custom: 'Custom Domain + Full White-Label',
  },
];

export const GETTING_STARTED_TOPICS = [
  {
    id: 'intro',
    label: 'Introduction',
    title: 'Nexgn REST API v2 Overview',
    summary:
      'Nexgn exposes clean, predictable JSON endpoints at https://api.nexgn.cloud/v2 with HTTP Bearer authentication, idempotent POST retries, and native OpenAPI 3.1 contracts.',
    points: [
      'All requests and responses strictly use application/json (except multipart PDF uploads) over HTTPS TLS 1.3.',
      'Sandbox testing is free and unlimited with nxg_test_ keys—envelopes carry a diagonal sandbox watermark.',
      'Live agreements execute with SHA-256 tamper-evident sealing, UTC telemetry, and optional VaultLink BYOS archival.',
    ],
  },
  {
    id: 'authentication',
    label: 'Authentication (Bearer)',
    title: 'Bearer Token Authentication',
    summary:
      'Authenticate every request using your workspace API key inside the Authorization header. Keys automatically isolate test and production tenants.',
    code: `Authorization: Bearer nxg_test_94f2a8c1e7b0   # Unlimited Sandbox\nAuthorization: Bearer nxg_live_82d9c4f1a0e3   # Production Workspace`,
    points: [
      'Generate keys anytime in Settings → API & Integrations inside sign.nexgn.cloud.',
      'Never commit live nxg_live_ tokens into client-side bundles or mobile binaries; proxy token minting through your backend.',
    ],
  },
  {
    id: 'base-urls',
    label: 'Base URLs & Environments',
    title: 'Single Base URL with Key-Routed Isolation',
    summary:
      'Both Sandbox and Production traffic use https://api.nexgn.cloud/v2. Your API key prefix determines environment routing—so promoting code from CI/staging to production requires zero URL changes.',
  },
  {
    id: 'rate-limits',
    label: 'Rate Limits',
    title: 'Plan-Tiered Sliding Window Limits',
    summary:
      'Free Sandbox keys support 60 requests/min, Business workspaces receive 300 requests/min, and Custom Enterprise keys scale above 2,000 requests/min.',
    points: [
      'Every response includes X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset.',
      '429 responses include a Retry-After header in seconds; @nexgn/node retries with jittered backoff automatically.',
    ],
  },
  {
    id: 'idempotency',
    label: 'Idempotency',
    title: 'Safe Retries with Idempotency-Key',
    summary:
      'Pass an Idempotency-Key: <uuid-v4> header on any POST /v2/agreements or POST /v2/embedded/sessions call to guarantee duplicate network retries never dispatch duplicate emails.',
    points: ['Idempotency keys are cached cleanly for 24 hours per workspace.'],
  },
  {
    id: 'errors',
    label: 'Errors & Status Codes',
    title: 'Standard Error Envelope',
    summary:
      'All non-2xx responses return a predictable JSON error object with machine-readable code, message, and requestId for trace debugging.',
    errors: [
      { code: '400', name: 'Bad Request', desc: 'Malformed JSON, out-of-range coordinate (<0 or >1), or missing required signer field.' },
      { code: '401', name: 'Unauthorized', desc: 'Missing, expired, or revoked Bearer API token.' },
      { code: '403', name: 'Forbidden', desc: 'RBAC scope restriction or attempting nxg_live_ calls without Business/Enterprise plan.' },
      { code: '409', name: 'Conflict', desc: 'Duplicate signer email in same routing order, or mutating a finalized/revoked agreement.' },
      { code: '429', name: 'Too Many Requests', desc: 'Rate limit exceeded. Respect the returned Retry-After header before retrying.' },
      { code: '500', name: 'Internal Error', desc: 'Unexpected upstream failure; safe to retry with the same Idempotency-Key.' },
    ],
  },
  {
    id: 'coordinates',
    label: 'Normalized Coordinates (xPct/yPct)',
    title: 'Normalized PDF Coordinate Specification (Mandatory)',
    summary:
      'Nexgn stamps PDFs using resolution-independent percentages (0.0 to 1.0) rather than hardcoded pixels or CSS points—eliminating DPI/zoom drift across A4, US Letter, and mobile screens.',
    points: [
      'xPct: Horizontal start offset measured from the left edge of the page media box (0.0 = left edge, 1.0 = right edge).',
      'yPct: Vertical top offset measured from the top of the page media box (0.0 = top margin, 0.85 = bottom signature block).',
      'widthPct & heightPct: Fractional dimensions relative to page width and height (e.g., widthPct: 0.22, heightPct: 0.06).',
    ],
  },
];

const buildLangSnippets = (method, path, bodyObj = null) => {
  const fullUrl = `${DEV_BASE_URL}${path}`;
  const jsonBody = bodyObj ? JSON.stringify(bodyObj, null, 2) : null;
  const escapedCurl = jsonBody ? `\n  -H "Content-Type: application/json" \\\n  -d '${jsonBody}'` : '';
  const hasBody = method !== 'GET' && method !== 'DELETE' && bodyObj;

  return {
    curl: `curl -X ${method} "${fullUrl}" \\\n  -H "Authorization: Bearer nxg_test_94f2a8c1e7b0"${escapedCurl}`,
    node: `import { Nexgn } from '@nexgn/node';\n\nconst nexgn = new Nexgn(process.env.NEXGN_API_KEY);\nconst res = await fetch("${fullUrl}", {\n  method: "${method}",\n  headers: {\n    "Authorization": \`Bearer \${nexgn.apiKey}\`,\n    "Content-Type": "application/json",\n  }${hasBody ? `,\n  body: JSON.stringify(${jsonBody.replace(/\n/g, '\n  ')})` : ''}\n});\nconst data = await res.json();`,
    python: `import os, requests\n\nres = requests.${method.toLowerCase()}(\n    "${fullUrl}",\n    headers={"Authorization": f"Bearer {os.environ['NEXGN_API_KEY']}"}${hasBody ? `,\n    json=${jsonBody.replace(/true/g, 'True').replace(/false/g, 'False').replace(/null/g, 'None')}` : ''}\n)\nprint(res.status_code, res.json())`,
    php: `<?php\n$ch = curl_init("${fullUrl}");\ncurl_setopt_array($ch, [\n  CURLOPT_CUSTOMREQUEST => "${method}",\n  CURLOPT_RETURNTRANSFER => true,\n  CURLOPT_HTTPHEADER => [\n    "Authorization: Bearer " . getenv("NEXGN_API_KEY"),\n    "Content-Type: application/json"\n  ]${hasBody ? `,\n  CURLOPT_POSTFIELDS => json_encode(${jsonBody.replace(/\{/g, '[').replace(/\}/g, ']').replace(/:/g, ' =>')})` : ''}\n]);\n$response = curl_exec($ch);`,
    go: `package main\n\nimport (\n  "net/http"\n  "os"${hasBody ? '\n  "bytes"' : ''}\n)\n\nfunc main() {\n  ${hasBody ? `payload := []byte(\`${jsonBody}\`)\n  req, _ := http.NewRequest("${method}", "${fullUrl}", bytes.NewBuffer(payload))` : `req, _ := http.NewRequest("${method}", "${fullUrl}", nil)`}\n  req.Header.Set("Authorization", "Bearer "+os.Getenv("NEXGN_API_KEY"))\n  req.Header.Set("Content-Type", "application/json")\n  resp, _ := http.DefaultClient.Do(req)\n  defer resp.Body.Close()\n}`,
  };
};

export const API_ENDPOINTS = [
  // AGREEMENTS (/v2/agreements)
  {
    id: 'create-agreement',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'POST',
    path: '/v2/agreements',
    scope: 'Scope: agreements:write',
    title: 'Create & Dispatch Agreement',
    summary:
      'Creates a legally binding agreement envelope from uploaded PDFs or a reusable template, maps normalized fields, and routes via email, embedded signing, or scheduled release. Triggers VaultLink sync automatically on completion.',
    params: [
      {
        name: 'title',
        type: 'string',
        required: true,
        location: 'body',
        desc: 'Human-readable agreement title shown to signers and logged in the Audit Certificate.',
      },
      {
        name: 'templateId',
        type: 'string',
        required: false,
        location: 'body',
        desc: 'ID of an existing template (or supply fileId from POST /v2/agreements/upload).',
      },
      {
        name: 'deliveryMode',
        type: '"email" | "embedded"',
        required: true,
        location: 'body',
        desc: 'Set to "embedded" to suppress outbound Nexgn emails and render inside <NexgnSigner/>.',
      },
      {
        name: 'signers',
        type: 'object[]',
        required: true,
        location: 'body',
        desc: 'Ordered array of recipients.',
        children: [
          { name: 'signers[].name', type: 'string', required: true, desc: 'Full legal name of signer.' },
          { name: 'signers[].email', type: 'string (email)', required: true, desc: 'Unique recipient email.' },
          { name: 'signers[].order', type: 'integer', required: false, desc: 'Routing step (1, 2...). Omit for parallel signing.' },
        ],
      },
      {
        name: 'fields',
        type: 'object[]',
        required: false,
        location: 'body',
        desc: 'Resolution-independent PDF widget placements (0.0 to 1.0).',
        children: [
          { name: 'fields[].type', type: '"signature" | "initials" | "date" | "text"', required: true, desc: 'Field type.' },
          { name: 'fields[].page', type: 'integer', required: true, desc: '1-indexed PDF page number.' },
          { name: 'fields[].xPct', type: 'number (0–1)', required: true, desc: 'Horizontal ratio from left margin.' },
          { name: 'fields[].yPct', type: 'number (0–1)', required: true, desc: 'Vertical ratio from top margin.' },
        ],
      },
      {
        name: 'vaultLink',
        type: 'object',
        required: false,
        location: 'body',
        desc: 'Optional BYOS archival routing override ({ target: "google_drive" | "nexgn_vault", folder: string }).',
      },
    ],
    sampleBody: {
      title: 'Enterprise MSA — Q1 2027',
      deliveryMode: 'email',
      signers: [{ name: 'Aarav Mehta', email: 'aarav@clientco.in', order: 1 }],
      fields: [{ type: 'signature', page: 4, xPct: 0.62, yPct: 0.78, widthPct: 0.24, heightPct: 0.06 }],
      vaultLink: { target: 'google_drive', folder: '/Executed MSAs' },
    },
    responses: {
      ok: {
        status: '201 Created',
        latency: '112ms',
        body: {
          envelopeId: 'agr_01JH7K9X2P8M4Q',
          status: 'sent',
          signingUrl: 'https://sign.nexgn.cloud/s/tok_81d94e0c',
          vaultLinkTarget: 'google_drive:/Executed MSAs',
        },
      },
      bad: {
        status: '400 Bad Request',
        latency: '24ms',
        body: { error: { code: 'INVALID_COORDINATE', message: 'fields[0].xPct must be between 0.0 and 1.0', requestId: 'req_9f21a' } },
      },
      unauth: {
        status: '401 Unauthorized',
        latency: '12ms',
        body: { error: { code: 'INVALID_API_KEY', message: 'Bearer token must start with nxg_live_ or nxg_test_', requestId: 'req_00c4d' } },
      },
    },
  },
  {
    id: 'upload-agreements',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'POST',
    path: '/v2/agreements/upload',
    scope: 'Scope: agreements:write',
    title: 'Upload & Merge PDFs',
    summary: 'Uploads up to 5 PDF binaries (max 25 MB total) via multipart form-data and merges them into a draft PDF asset.',
    params: [
      { name: 'files', type: 'binary[]', required: true, location: 'body', desc: 'Ordered array of PDF buffers to merge.' },
      { name: 'stripMetadata', type: 'boolean', required: false, location: 'body', desc: 'Sanitize embedded EXIF/XMP metadata prior to sealing.' },
    ],
    sampleBody: { mergeOrder: ['msa_body.pdf', 'pricing_schedule.pdf'], stripMetadata: true },
    responses: {
      ok: { status: '201 Created', latency: '214ms', body: { fileId: 'file_94c8a21', pages: 18, sha256Source: 'e3b0c44298fc...' } },
      bad: { status: '400 Bad Request', latency: '31ms', body: { error: { code: 'UNSUPPORTED_MIME', message: 'Only application/pdf uploads are accepted', requestId: 'req_41a8c' } } },
      unauth: { status: '401 Unauthorized', latency: '11ms', body: { error: { code: 'UNAUTHORIZED', message: 'Missing Bearer header', requestId: 'req_02a9b' } } },
    },
  },
  {
    id: 'list-agreements',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'GET',
    path: '/v2/agreements',
    scope: 'Scope: agreements:read',
    title: 'List Agreements',
    summary: 'Fetches paginated envelopes across the 7 lifecycle buckets (in_progress, completed, draft, declined, expired).',
    params: [
      { name: 'status', type: 'string', required: false, location: 'query', desc: 'Filter by lifecycle state (completed, in_progress, declined, expired).' },
      { name: 'limit', type: 'integer', required: false, location: 'query', desc: 'Records per page (1–100, default 25).' },
      { name: 'cursor', type: 'string', required: false, location: 'query', desc: 'Pagination cursor from previous response.' },
    ],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '64ms', body: { data: [{ id: 'agr_01JH7K9X', title: 'Mutual NDA', status: 'completed' }], nextCursor: null } },
      bad: { status: '400 Bad Request', latency: '18ms', body: { error: { code: 'INVALID_LIMIT', message: 'limit must be <= 100', requestId: 'req_82e10' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Invalid Bearer token', requestId: 'req_19f2b' } } },
    },
  },
  {
    id: 'get-agreement',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'GET',
    path: '/v2/agreements/{id}',
    scope: 'Scope: agreements:read',
    title: 'Retrieve Agreement & Audit Trail',
    summary: 'Inspect complete signer timestamps, IPv4/IPv6 telemetry, SHA-256 document hash, and VaultLink sync status.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Unique agreement ID (agr_...).' },
    ],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '52ms', body: { id: 'agr_01JH7K9X2P8M4Q', status: 'completed', sha256Hash: '8a44c19f...b09d', auditTrailCount: 5 } },
      bad: { status: '400 Bad Request', latency: '16ms', body: { error: { code: 'INVALID_ID', message: 'Agreement ID format malformed', requestId: 'req_71c2a' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Expired API key', requestId: 'req_90f12' } } },
    },
  },
  {
    id: 'remind-agreement',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'POST',
    path: '/v2/agreements/{id}/remind',
    scope: 'Scope: agreements:write',
    title: 'Send Reminder',
    summary: 'Dispatches an immediate nudge to currently active pending signers without altering expiry or tokens.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Agreement identifier.' },
      { name: 'message', type: 'string', required: false, location: 'body', desc: 'Optional custom reminder note appended to the email.' },
    ],
    sampleBody: { message: 'Friendly nudge to review and sign before Friday 5 PM IST.' },
    responses: {
      ok: { status: '200 OK', latency: '94ms', body: { notifiedCount: 1, nextAllowedAt: '2026-12-05T15:15:00Z' } },
      bad: { status: '400 Bad Request', latency: '19ms', body: { error: { code: 'ALREADY_COMPLETED', message: 'Cannot remind on a completed agreement', requestId: 'req_22b1f' } } },
      unauth: { status: '401 Unauthorized', latency: '11ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_10x9c' } } },
    },
  },
  {
    id: 'extend-agreement',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'POST',
    path: '/v2/agreements/{id}/extend',
    scope: 'Scope: agreements:write',
    title: 'Extend Expiry',
    summary: 'Updates expiresAt on an in-progress agreement up to 180 days from creation while keeping existing signer links active.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Agreement identifier.' },
      { name: 'extendByDays', type: 'integer', required: true, location: 'body', desc: 'Number of calendar days (1–90) to add.' },
    ],
    sampleBody: { extendByDays: 14 },
    responses: {
      ok: { status: '200 OK', latency: '78ms', body: { id: 'agr_01JH7K9X2P8M4Q', newExpiresAt: '2026-12-28T23:59:59Z' } },
      bad: { status: '400 Bad Request', latency: '21ms', body: { error: { code: 'INVALID_RANGE', message: 'extendByDays must be between 1 and 90', requestId: 'req_31d44' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_31d45' } } },
    },
  },
  {
    id: 'revoke-agreement',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'POST',
    path: '/v2/agreements/{id}/revoke',
    scope: 'Scope: agreements:write',
    title: 'Revoke / Cancel',
    summary: 'Permanently voids an active agreement, invalidates all outstanding signer sessions, and records the cancellation reason.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Agreement identifier.' },
      { name: 'reason', type: 'string', required: true, location: 'body', desc: 'Reason shown to pending recipients and archived in audit log.' },
    ],
    sampleBody: { reason: 'Superseded by updated pricing schedule v2.' },
    responses: {
      ok: { status: '200 OK', latency: '86ms', body: { id: 'agr_01JH7K9X2P8M4Q', status: 'revoked', revokedAt: '2026-12-05T09:20:00Z' } },
      bad: { status: '400 Bad Request', latency: '18ms', body: { error: { code: 'CANNOT_REVOKE', message: 'Signed agreements cannot be revoked', requestId: 'req_88c1a' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Invalid Bearer token', requestId: 'req_88c1b' } } },
    },
  },
  {
    id: 'download-certificate',
    group: 'AGREEMENTS (/v2/agreements)',
    method: 'GET',
    path: '/v2/agreements/{id}/certificate',
    scope: 'Scope: agreements:read',
    title: 'Download Executed PDF & Audit Certificate',
    summary: 'Generates short-lived encrypted stream links for both the sealed PDF binary and standalone SHA-256 Audit Certificate.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Completed agreement ID.' },
    ],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '71ms', body: { pdfUrl: 'https://vault.nexgn.cloud/dl/sealed.pdf?sig=...', auditCertificateUrl: 'https://vault.nexgn.cloud/dl/cert.pdf?sig=...', sha256: '8a44c19f...b09d' } },
      bad: { status: '400 Bad Request', latency: '19ms', body: { error: { code: 'NOT_SEALED', message: 'Agreement is not yet completed by all signers', requestId: 'req_55e21' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_55e22' } } },
    },
  },

  // EMBEDDED SIGNING (/v2/embedded)
  {
    id: 'embedded-create-session',
    group: 'EMBEDDED SIGNING (/v2/embedded)',
    method: 'POST',
    path: '/v2/embedded/sessions',
    scope: 'Scope: embedded:write',
    title: 'Generate Signer Session Token',
    summary:
      'Mints a single-use, 15-minute TTL signingToken bound strictly to one signer email and whitelisted frame-ancestors origin domains.',
    params: [
      { name: 'agreementId', type: 'string', required: true, location: 'body', desc: 'Existing agreement created with deliveryMode: "embedded".' },
      { name: 'signerEmail', type: 'string (email)', required: true, location: 'body', desc: 'Email of the recipient about to sign inside your app.' },
      { name: 'allowedOrigin', type: 'string (https URL)', required: true, location: 'body', desc: 'Parent origin permitted to embed the signing iframe.' },
    ],
    sampleBody: { agreementId: 'agr_01JH7K9X2P8M4Q', signerEmail: 'priya@acme.io', allowedOrigin: 'https://app.acme.io' },
    responses: {
      ok: { status: '201 Created', latency: '68ms', body: { signingToken: 'emb_tok_7f19c0a3b', expiresInSeconds: 900, originLockedTo: 'https://app.acme.io' } },
      bad: { status: '400 Bad Request', latency: '20ms', body: { error: { code: 'ORIGIN_NOT_ALLOWED', message: 'allowedOrigin must match Settings → API & Integrations', requestId: 'req_61a01' } } },
      unauth: { status: '401 Unauthorized', latency: '11ms', body: { error: { code: 'UNAUTHORIZED', message: 'Invalid Bearer token', requestId: 'req_61a02' } } },
    },
  },
  {
    id: 'embedded-session-status',
    group: 'EMBEDDED SIGNING (/v2/embedded)',
    method: 'GET',
    path: '/v2/embedded/sessions/{token}',
    scope: 'Scope: embedded:read',
    title: 'Retrieve Session Status',
    summary: 'Verifies whether a signingToken is active, consumed, expired, or declined before rendering onboarding steps.',
    params: [
      { name: 'token', type: 'string', required: true, location: 'path', desc: 'Embedded session token (emb_tok_...).' },
    ],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '39ms', body: { status: 'active', signerEmail: 'priya@acme.io', expiresAt: '2026-12-05T09:30:22Z' } },
      bad: { status: '400 Bad Request', latency: '14ms', body: { error: { code: 'TOKEN_EXPIRED', message: 'Single-use embedded token expired after 15 minutes', requestId: 'req_77f01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_77f02' } } },
    },
  },

  // TEMPLATES (/v2/templates)
  {
    id: 'list-templates',
    group: 'TEMPLATES (/v2/templates)',
    method: 'GET',
    path: '/v2/templates',
    scope: 'Scope: templates:read',
    title: 'List Templates',
    summary: 'Lists custom team templates alongside pre-made HR, Sales, Real Estate, and Agency blueprints.',
    params: [{ name: 'category', type: 'string', required: false, location: 'query', desc: 'Optional filter: hr, sales, legal, real_estate.' }],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '49ms', body: { data: [{ id: 'tpl_nda_2026', name: 'Mutual NDA', roles: ['Disclosing Party', 'Receiving Party'] }] } },
      bad: { status: '400 Bad Request', latency: '15ms', body: { error: { code: 'INVALID_CATEGORY', message: 'Unknown template category filter', requestId: 'req_13b20' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_13b21' } } },
    },
  },
  {
    id: 'get-template',
    group: 'TEMPLATES (/v2/templates)',
    method: 'GET',
    path: '/v2/templates/{id}',
    scope: 'Scope: templates:read',
    title: 'Retrieve Template & Roles',
    summary: 'Returns role placeholders, required pre-fill merge variables, and normalized widget placement ratios.',
    params: [{ name: 'id', type: 'string', required: true, location: 'path', desc: 'Template ID (tpl_...).' }],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '44ms', body: { id: 'tpl_nda_2026', roles: ['Candidate', 'HR Manager'], mergeFields: ['salary_inr', 'joining_date'] } },
      bad: { status: '400 Bad Request', latency: '16ms', body: { error: { code: 'NOT_FOUND', message: 'Template not found in workspace', requestId: 'req_14c09' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_14c10' } } },
    },
  },
  {
    id: 'create-from-template',
    group: 'TEMPLATES (/v2/templates)',
    method: 'POST',
    path: '/v2/templates/{id}/agreements',
    scope: 'Scope: agreements:write',
    title: 'Create Agreement from Template',
    summary: 'Instantiates and sends an agreement in one step by binding template role names to signer emails and merge values.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Template identifier.' },
      { name: 'roles', type: 'object[]', required: true, location: 'body', desc: 'Mappings of { roleName, name, email }.' },
      { name: 'mergeValues', type: 'object', required: false, location: 'body', desc: 'Key/value pairs injecting pre-filled contract fields.' },
    ],
    sampleBody: { roles: [{ roleName: 'Candidate', name: 'Rohan Sharma', email: 'rohan@mail.in' }], mergeValues: { role_title: 'Senior Backend Engineer' } },
    responses: {
      ok: { status: '201 Created', latency: '105ms', body: { envelopeId: 'agr_92k31p0', status: 'sent' } },
      bad: { status: '400 Bad Request', latency: '21ms', body: { error: { code: 'MISSING_ROLE', message: 'Template role "HR Manager" must be mapped', requestId: 'req_45a11' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Invalid Bearer token', requestId: 'req_45a12' } } },
    },
  },
  {
    id: 'manage-template-link',
    group: 'TEMPLATES (/v2/templates)',
    method: 'PATCH',
    path: '/v2/templates/{id}/link',
    scope: 'Scope: templates:write',
    title: 'Manage Reusable Link',
    summary: 'Enables or pauses a self-serve public signing URL mapped directly to a Template.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Template identifier.' },
      { name: 'enabled', type: 'boolean', required: true, location: 'body', desc: 'Toggle public link availability.' },
    ],
    sampleBody: { enabled: true, requireEmailOtp: true },
    responses: {
      ok: { status: '200 OK', latency: '56ms', body: { publicUrl: 'https://sign.nexgn.cloud/link/tpl_nda_2026', enabled: true } },
      bad: { status: '400 Bad Request', latency: '17ms', body: { error: { code: 'MULTI_SIGNER_UNSUPPORTED', message: 'Reusable links require single signer templates', requestId: 'req_39x01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized', requestId: 'req_39x02' } } },
    },
  },

  // DIRECTORY (/v2/contacts)
  {
    id: 'list-contacts',
    group: 'DIRECTORY (/v2/contacts)',
    method: 'GET',
    path: '/v2/contacts',
    scope: 'Scope: contacts:read',
    title: 'List Contacts',
    summary: 'Returns workspace contacts with E.164 phone numbers, tags, and completed envelope counts.',
    params: [{ name: 'tag', type: 'string', required: false, location: 'query', desc: 'Filter directory by contact tag.' }],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '42ms', body: { data: [{ id: 'cnt_01A', name: 'Meera Nair', email: 'meera@vendor.in', phoneE164: '+919876543210' }] } },
      bad: { status: '400 Bad Request', latency: '15ms', body: { error: { code: 'BAD_QUERY', message: 'Invalid cursor parameter', requestId: 'req_12f80' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_12f81' } } },
    },
  },
  {
    id: 'create-contact',
    group: 'DIRECTORY (/v2/contacts)',
    method: 'POST',
    path: '/v2/contacts',
    scope: 'Scope: contacts:write',
    title: 'Create Contact',
    summary: 'Creates a signer contact entry with optional E.164 SMS number for OTP authentication.',
    params: [
      { name: 'name', type: 'string', required: true, location: 'body', desc: 'Contact display name.' },
      { name: 'email', type: 'string (email)', required: true, location: 'body', desc: 'Primary email address.' },
      { name: 'phoneE164', type: 'string', required: false, location: 'body', desc: 'International E.164 phone (e.g. +919876543210).' },
    ],
    sampleBody: { name: 'Kabir Sen', email: 'kabir@partner.in', phoneE164: '+919820011223', tags: ['Vendor', 'Legal'] },
    responses: {
      ok: { status: '201 Created', latency: '63ms', body: { id: 'cnt_88K21', email: 'kabir@partner.in', created: true } },
      bad: { status: '400 Bad Request', latency: '19ms', body: { error: { code: 'INVALID_E164', message: 'phoneE164 must include country code prefix (+)', requestId: 'req_54n20' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_54n21' } } },
    },
  },
  {
    id: 'bulk-import-contacts',
    group: 'DIRECTORY (/v2/contacts)',
    method: 'POST',
    path: '/v2/contacts/bulk',
    scope: 'Scope: contacts:write',
    title: 'Bulk Import Contacts',
    summary: 'Upserts up to 2,000 contact rows in one idempotent batch call for HRIS/CRM syncs.',
    params: [{ name: 'records', type: 'object[]', required: true, location: 'body', desc: 'Up to 2,000 { name, email, phoneE164, tags } records.' }],
    sampleBody: { records: [{ name: 'Aditi Rao', email: 'aditi@client.com', phoneE164: '+919811122334' }] },
    responses: {
      ok: { status: '201 Created', latency: '148ms', body: { inserted: 1, updated: 0, skippedDuplicates: 0 } },
      bad: { status: '400 Bad Request', latency: '22ms', body: { error: { code: 'BATCH_LIMIT_EXCEEDED', message: 'Maximum 2,000 records per batch', requestId: 'req_99p01' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized', requestId: 'req_99p02' } } },
    },
  },
  {
    id: 'delete-contact',
    group: 'DIRECTORY (/v2/contacts)',
    method: 'DELETE',
    path: '/v2/contacts/{id}',
    scope: 'Scope: contacts:write',
    title: 'Delete Contact',
    summary: 'Removes a contact from future autocomplete suggestions without mutating sealed audit certificates.',
    params: [{ name: 'id', type: 'string', required: true, location: 'path', desc: 'Contact ID (cnt_...).' }],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '44ms', body: { deleted: true, id: 'cnt_88K21' } },
      bad: { status: '400 Bad Request', latency: '16ms', body: { error: { code: 'NOT_FOUND', message: 'Contact ID not found', requestId: 'req_73m01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_73m02' } } },
    },
  },

  // VAULTLINK (/v2/vaultlink)
  {
    id: 'vaultlink-config',
    group: 'VAULTLINK (/v2/vaultlink)',
    method: 'GET',
    path: '/v2/vaultlink/config',
    scope: 'Scope: vaultlink:read',
    title: 'Get Storage Configuration',
    summary: 'Inspects workspace BYOS configuration (Google Drive OAuth status vs AES-256 Nexgn Dedicated Vault) and target root folder.',
    params: [],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '48ms', body: { mode: 'byos_google_drive', folderPath: '/Nexgn Executed Agreements', oauthHealthy: true } },
      bad: { status: '400 Bad Request', latency: '16ms', body: { error: { code: 'CONFIG_UNAVAILABLE', message: 'Storage connector not initialized', requestId: 'req_20v01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_20v02' } } },
    },
  },
  {
    id: 'vaultlink-logs',
    group: 'VAULTLINK (/v2/vaultlink)',
    method: 'GET',
    path: '/v2/vaultlink/logs',
    scope: 'Scope: vaultlink:read',
    title: 'Get Sync Activity Logs',
    summary: 'Returns recent BYOS archival transfers, target Drive file IDs, and any buffered jobs awaiting retry.',
    params: [{ name: 'status', type: 'string', required: false, location: 'query', desc: 'Filter by "synced", "buffered", or "failed".' }],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '53ms', body: { logs: [{ jobId: 'vl_902', agreementId: 'agr_01JH7', status: 'synced', driveFileId: '1A2B_drive_id' }] } },
      bad: { status: '400 Bad Request', latency: '15ms', body: { error: { code: 'INVALID_STATUS', message: 'status must be synced, buffered, or failed', requestId: 'req_29v01' } } },
      unauth: { status: '401 Unauthorized', latency: '10ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_29v02' } } },
    },
  },
  {
    id: 'vaultlink-retry',
    group: 'VAULTLINK (/v2/vaultlink)',
    method: 'POST',
    path: '/v2/vaultlink/retry/{jobId}',
    scope: 'Scope: vaultlink:write',
    title: 'Retry Failed Sync',
    summary: 'Manually flushes a buffered agreement PDF + Audit Certificate into customer Google Drive after token reconnect or quota relief.',
    params: [{ name: 'jobId', type: 'string', required: true, location: 'path', desc: 'VaultLink job identifier (vl_...).' }],
    sampleBody: {},
    responses: {
      ok: { status: '200 OK', latency: '134ms', body: { jobId: 'vl_902', status: 'queued_retry' } },
      bad: { status: '400 Bad Request', latency: '18ms', body: { error: { code: 'ALREADY_SYNCED', message: 'Job vl_902 already confirmed in target folder', requestId: 'req_32v01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_32v02' } } },
    },
  },

  // WEBHOOKS (/v2/webhooks)
  {
    id: 'create-webhook',
    group: 'WEBHOOKS (/v2/webhooks)',
    method: 'POST',
    path: '/v2/webhooks',
    scope: 'Scope: webhooks:write',
    title: 'Register Endpoint',
    summary: 'Registers a public HTTPS (TLS 1.2+) endpoint and generates a whsec_ signing secret used to compute X-Nexgn-Signature.',
    params: [
      { name: 'url', type: 'string (https URL)', required: true, location: 'body', desc: 'Publicly reachable HTTPS listener (private/SSRF ranges rejected).' },
      { name: 'events', type: 'string[]', required: true, location: 'body', desc: 'Event types e.g. ["agreement.completed", "vaultlink.synced"].' },
    ],
    sampleBody: { url: 'https://api.yourapp.com/webhooks/nexgn', events: ['agreement.completed', 'agreement.declined', 'vaultlink.synced'] },
    responses: {
      ok: { status: '201 Created', latency: '79ms', body: { id: 'wh_81k29', status: 'enabled', signingSecret: 'whsec_7193f81d9a04c...' } },
      bad: { status: '400 Bad Request', latency: '19ms', body: { error: { code: 'SSRF_BLOCKED', message: 'Loopback or private IP webhook URLs are forbidden', requestId: 'req_66w01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_66w02' } } },
    },
  },
  {
    id: 'list-webhooks',
    group: 'WEBHOOKS (/v2/webhooks)',
    method: 'GET',
    path: '/v2/webhooks',
    scope: 'Scope: webhooks:read',
    title: 'List Endpoints',
    summary: 'Returns registered webhook listeners, subscribed event filters, and recent delivery success rates.',
    params: [],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '41ms', body: { data: [{ id: 'wh_81k29', url: 'https://api.yourapp.com/webhooks/nexgn', status: 'enabled', successRate24h: 100 }] } },
      bad: { status: '400 Bad Request', latency: '14ms', body: { error: { code: 'INVALID_FILTER', message: 'Invalid status filter', requestId: 'req_67w01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_67w02' } } },
    },
  },
  {
    id: 'test-webhook',
    group: 'WEBHOOKS (/v2/webhooks)',
    method: 'POST',
    path: '/v2/webhooks/{id}/test',
    scope: 'Scope: webhooks:write',
    title: 'Send Test Event',
    summary: 'Dispatches an immediate synthetic event signed with your endpoint secret so you can verify HMAC verification logic.',
    params: [
      { name: 'id', type: 'string', required: true, location: 'path', desc: 'Webhook endpoint ID.' },
      { name: 'event', type: 'string', required: false, location: 'body', desc: 'Event to simulate (defaults to agreement.completed).' },
    ],
    sampleBody: { event: 'agreement.completed' },
    responses: {
      ok: { status: '200 OK', latency: '164ms', body: { deliveredStatusCode: 200, deliveryId: 'dlv_test_48a1f', roundTripMs: 142 } },
      bad: { status: '400 Bad Request', latency: '21ms', body: { error: { code: 'REMOTE_TIMEOUT', message: 'Target listener failed to return 2xx within 5 seconds', requestId: 'req_68w01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_68w02' } } },
    },
  },
  {
    id: 'delete-webhook',
    group: 'WEBHOOKS (/v2/webhooks)',
    method: 'DELETE',
    path: '/v2/webhooks/{id}',
    scope: 'Scope: webhooks:write',
    title: 'Delete Endpoint',
    summary: 'Permanently removes a webhook listener and cancels any pending backoff retries.',
    params: [{ name: 'id', type: 'string', required: true, location: 'path', desc: 'Webhook endpoint ID.' }],
    sampleBody: null,
    responses: {
      ok: { status: '200 OK', latency: '38ms', body: { deleted: true, id: 'wh_81k29' } },
      bad: { status: '400 Bad Request', latency: '15ms', body: { error: { code: 'NOT_FOUND', message: 'Webhook endpoint not found', requestId: 'req_69w01' } } },
      unauth: { status: '401 Unauthorized', latency: '9ms', body: { error: { code: 'UNAUTHORIZED', message: 'Unauthorized key', requestId: 'req_69w02' } } },
    },
  },
].map((ep) => ({
  ...ep,
  snippets: buildLangSnippets(ep.method, ep.path, ep.sampleBody),
}));

export const WEBHOOK_EVENTS = [
  {
    name: 'agreement.sent',
    category: 'Agreement Lifecycle',
    trigger: 'Envelope dispatched immediately or via Scheduler',
    automation: 'Log dispatch timestamp in CRM / ATS',
  },
  {
    name: 'agreement.viewed',
    category: 'Agreement Lifecycle',
    trigger: 'Recipient opens signing link for the first time',
    automation: 'Notify Sales rep on Slack ("Client opened proposal")',
  },
  {
    name: 'agreement.signed',
    category: 'Agreement Lifecycle',
    trigger: 'Individual signer completes their fields (sequential/parallel)',
    automation: 'Update multi-party progress tracker',
  },
  {
    name: 'agreement.completed',
    category: 'Agreement Lifecycle',
    trigger: 'All required signers finished & SHA-256 hash sealed',
    automation: 'Provision SaaS account, trigger invoice, unlock onboarding',
  },
  {
    name: 'agreement.declined',
    category: 'Agreement Lifecycle',
    trigger: 'Any recipient explicitly declines with reason',
    automation: 'Alert deal owner / HR manager immediately',
  },
  {
    name: 'agreement.expired',
    category: 'Agreement Lifecycle',
    trigger: 'Agreement passes expiry window without completion',
    automation: 'Trigger follow-up workflow or extend expiry via API',
  },
  {
    name: 'vaultlink.synced',
    category: 'VaultLink Storage',
    trigger: 'Executed PDF + Audit Cert confirmed in Google Drive / Vault',
    automation: 'Store permanent Drive file URL in internal ERP',
  },
  {
    name: 'vaultlink.failed',
    category: 'VaultLink Storage',
    trigger: 'External OAuth token expired or storage quota reached',
    automation: 'Page ops team while file sits safely in 7-day encrypted buffer',
  },
];

export const SANDBOX_MATRIX_ROWS = [
  { capability: 'API Key Prefix', sandbox: 'nxg_test_', live: 'nxg_live_' },
  { capability: 'Monthly Quota Consumed', sandbox: '0 Envelopes (Unlimited)', live: 'Counts against Workspace Plan' },
  { capability: 'PDF Output & Legality', sandbox: 'Diagonal "SANDBOX — NOT LEGALLY BINDING" watermark', live: 'Clean, legally binding, SHA-256 sealed' },
  { capability: 'Email & SMS OTP Delivery', sandbox: 'Captured in in-app Sandbox Inbox; universal test OTP 123456', live: 'Real Resend email & live SMS OTP dispatch' },
  { capability: 'Webhook Failure Simulator', sandbox: 'Trigger synthetic 200, 429, 500, and timeout events on demand', live: 'Real live lifecycle events only' },
  { capability: 'VaultLink Sync', sandbox: 'Simulates sync payload or writes to /Nexgn_Sandbox test folder', live: 'Production Google Drive / Dedicated Vault' },
  { capability: 'Plan Requirement', sandbox: 'Available on Free, Starter, Business & Custom', live: 'Business (₹1,900/mo) & Custom Enterprise' },
];

export const SANDBOX_MAGIC_VALUES = [
  { input: 'otp: "123456"', behavior: 'Always passes signer OTP verification across Sandbox links.' },
  { input: 'otp: "000000"', behavior: 'Always simulates an invalid OTP challenge for negative QA tests.' },
  { input: 'email: "decline@sandbox.nexgn.cloud"', behavior: 'Auto-triggers an agreement.declined webhook after 5 seconds.' },
  { input: 'email: "expire@sandbox.nexgn.cloud"', behavior: 'Simulates immediate expiry (agreement.expired) for recovery flow tests.' },
];

export const STARTER_KITS = [
  {
    id: 'hr-offer-portal',
    badges: ['Next.js', '@nexgn/node', '@nexgn/react'],
    title: 'HR Offer Letter & Onboarding Portal',
    description:
      'Auto-populates an Offer Letter template, embeds signing inside candidate onboarding, and archives to Google Drive.',
    repoUrl: 'https://github.com/nocapcode/nexgn-starters/tree/main/hr-offer-portal',
    demoRoute: '/developers/embedded',
  },
  {
    id: 'real-estate-lease',
    badges: ['Node.js', 'Webhooks'],
    title: 'Real Estate Sequential Lease Flow',
    description:
      'Demonstrates 3-step sequential signing (Tenant -> Broker CC -> Landlord) with automated expiry alerts.',
    repoUrl: 'https://github.com/nocapcode/nexgn-starters/tree/main/real-estate-lease',
    demoRoute: '/developers/webhooks',
  },
  {
    id: 'freelance-sow-razorpay',
    badges: ['Express', 'Webhooks'],
    title: 'Freelance SOW & Razorpay Milestone Trigger',
    description:
      'Listens for agreement.completed to automatically generate a payment link once a client signs a Statement of Work.',
    repoUrl: 'https://github.com/nocapcode/nexgn-starters/tree/main/freelance-sow-razorpay',
    demoRoute: '/developers/api-reference',
  },
];
