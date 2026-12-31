/**
 * Multi-Engine Visibility & Indexing Broadcaster (IndexNow + Bing + Naver + Yandex + Live Checks).
 *
 * Flags:
 *   --dry-run       Inspect endpoints, verify sitemap/catalog files, and print planned payload without POSTing.
 *   --changed-only  Prioritize URLs affected by files modified between HEAD~1 and HEAD (falls back to all).
 *   --url <url>     Ping a single specific URL instead of all sitemap URLs.
 *   --json          Emit structured JSON output.
 */
import { promises as fs } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

const SITE = (process.env.SITE_URL || 'https://nexgn.cloud').replace(/\/+$/, '');
const KEY = process.env.INDEXNOW_KEY || '7u9h24m7ecyw1k9c8wmjbhu9gz6f4bbw';
const ARGS = process.argv.slice(2);
const DRY_RUN = ARGS.includes('--dry-run');
const CHANGED_ONLY = ARGS.includes('--changed-only');
const JSON_OUTPUT = ARGS.includes('--json');

const getArgValue = (flag) => {
  const idx = ARGS.indexOf(flag);
  return idx !== -1 && ARGS[idx + 1] ? ARGS[idx + 1] : null;
};

const TARGET_URL = getArgValue('--url');

const INDEXNOW_ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://searchadvisor.naver.com/indexnow',
  'https://yandex.com/indexnow',
];

const CRITICAL_DISCOVERY_URLS = [
  `${SITE}/robots.txt`,
  `${SITE}/sitemap.xml`,
  `${SITE}/llms.txt`,
  `${SITE}/llms-full.txt`,
  `${SITE}/.well-known/ai-catalog.json`,
  `${SITE}/.well-known/api-catalog`,
  `${SITE}/openapi.json`,
  `${SITE}/${KEY}.txt`,
];

const parseSitemapUrls = (xml) =>
  [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((m) => m[1].replace(/&amp;/g, '&'))
    .filter((u) => u.startsWith(SITE) && !/\.(txt|md|xml)$/i.test(u));

const loadSitemapUrls = async () => {
  if (!DRY_RUN) {
    try {
      const res = await fetch(`${SITE}/sitemap.xml`, {
        headers: { 'User-Agent': 'nexgn-visibility-ping/1.0', Accept: 'application/xml,text/xml' },
        signal: AbortSignal.timeout(15000),
      });
      if (res.ok) {
        const urls = parseSitemapUrls(await res.text());
        if (urls.length) return { source: 'live', urls };
      }
    } catch {
      /* fallback to local */
    }
  }
  for (const rel of ['dist/sitemap.xml', 'public/sitemap.xml']) {
    try {
      const xml = await fs.readFile(path.resolve(rel), 'utf8');
      const urls = parseSitemapUrls(xml);
      if (urls.length) return { source: rel, urls };
    } catch {
      /* next fallback */
    }
  }
  return { source: 'none', urls: [] };
};

const filterChangedUrls = (urls) => {
  try {
    const raw = execSync('git diff --name-only HEAD~1 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    if (!raw) return urls;
    const files = raw.split('\n').map((s) => s.trim()).filter(Boolean);
    const matches = [];
    for (const f of files) {
      if (/Home\.jsx$/i.test(f)) matches.push('/en', '/es', '/hi');
      if (/Pricing\.jsx$/i.test(f)) matches.push('/pricing');
      if (/Legality\.jsx$/i.test(f)) matches.push('/trust/legality');
      if (/Security\.jsx$/i.test(f)) matches.push('/trust/security');
      if (/AlternativeCompare|competitorsData/i.test(f)) matches.push('/alternatives');
      if (/blogsData|Blog\.jsx/i.test(f)) matches.push('/blog');
      if (/HelpCenter\.jsx/i.test(f)) matches.push('/help');
      if (/developers/i.test(f)) matches.push('/developers');
    }
    if (!matches.length) return urls;
    const filtered = urls.filter((u) => matches.some((m) => u.includes(m)));
    return filtered.length ? filtered : urls;
  } catch {
    return urls;
  }
};

const chunkArray = (arr, size) => {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};

const main = async () => {
  const report = {
    site: SITE,
    dryRun: DRY_RUN,
    source: '',
    urlCount: 0,
    keyVerified: null,
    discoveryChecks: [],
    indexNowResults: [],
    bingApiResult: null,
  };

  let { source, urls } = TARGET_URL
    ? { source: 'cli-flag', urls: [TARGET_URL] }
    : await loadSitemapUrls();

  if (CHANGED_ONLY && !TARGET_URL) {
    urls = filterChangedUrls(urls);
    source = `${source} (changed-only filter)`;
  }

  report.source = source;
  report.urlCount = urls.length;

  if (!urls.length) {
    console.warn('visibility-ping: no target URLs found in sitemap or CLI args.');
    if (JSON_OUTPUT) console.log(JSON.stringify(report, null, 2));
    return;
  }

  if (DRY_RUN) {
    const localKeyPath = path.resolve('public', `${KEY}.txt`);
    try {
      const localKey = (await fs.readFile(localKeyPath, 'utf8')).trim();
      report.keyVerified = localKey === KEY;
    } catch {
      report.keyVerified = false;
    }

    if (!JSON_OUTPUT) {
      console.log('\n=== Nexgn Visibility Ping (Dry Run) ===');
      console.log(`Site URL        : ${SITE}`);
      console.log(`Key File Valid  : ${report.keyVerified} (public/${KEY}.txt)`);
      console.log(`URL Source      : ${source}`);
      console.log(`URLs Prepared   : ${urls.length}`);
      console.log(`Sample URLs     : ${urls.slice(0, 5).join(', ')}`);
      console.log(`IndexNow Hosts  : ${INDEXNOW_ENDPOINTS.join(', ')}`);
      console.log(`Bing API Key    : ${process.env.BING_WEBMASTER_API_KEY ? 'configured' : 'not set (optional)'}`);
      console.log('Discovery Endpoints to Verify on Live Deploy:');
      for (const d of CRITICAL_DISCOVERY_URLS) console.log(`  - ${d}`);
    } else {
      console.log(JSON.stringify(report, null, 2));
    }
    return;
  }

  // Live ownership verification before pinging external engines
  try {
    const keyRes = await fetch(`${SITE}/${KEY}.txt`, { signal: AbortSignal.timeout(15000) });
    const keyBody = (await keyRes.text()).trim();
    report.keyVerified = keyRes.ok && keyBody === KEY;
  } catch {
    report.keyVerified = false;
  }

  if (!report.keyVerified) {
    console.warn(`visibility-ping: ${SITE}/${KEY}.txt verification failed. Skipping IndexNow POST.`);
    if (JSON_OUTPUT) console.log(JSON.stringify(report, null, 2));
    return;
  }

  // Verify live critical discovery manifests (HEAD/GET health checks)
  const checks = await Promise.all(
    CRITICAL_DISCOVERY_URLS.map(async (u) => {
      try {
        const res = await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(10000) });
        return { url: u, status: res.status, ok: res.ok };
      } catch (err) {
        return { url: u, status: 0, ok: false, error: err.message };
      }
    })
  );
  report.discoveryChecks = checks;

  // Batch URLs per IndexNow limit (max 10,000 per POST)
  const batches = chunkArray(urls, 10000);
  for (const batch of batches) {
    const payload = JSON.stringify({
      host: new URL(SITE).hostname,
      key: KEY,
      keyLocation: `${SITE}/${KEY}.txt`,
      urlList: batch,
    });

    for (const endpoint of INDEXNOW_ENDPOINTS) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: payload,
          signal: AbortSignal.timeout(15000),
        });
        const text = await res.text().catch(() => '');
        report.indexNowResults.push({ endpoint, count: batch.length, status: res.status, ok: res.ok, note: text.slice(0, 120) });
      } catch (err) {
        report.indexNowResults.push({ endpoint, count: batch.length, status: 0, ok: false, note: err.message });
      }
    }
  }

  // Optional direct Bing Webmaster URL Submission API (if configured via CI secret)
  const bingApiKey = process.env.BING_WEBMASTER_API_KEY;
  if (bingApiKey) {
    try {
      const bingRes = await fetch(
        `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${encodeURIComponent(bingApiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ siteUrl: `${SITE}/`, urlList: urls.slice(0, 500) }),
          signal: AbortSignal.timeout(15000),
        }
      );
      report.bingApiResult = { status: bingRes.status, ok: bingRes.ok };
    } catch (err) {
      report.bingApiResult = { status: 0, ok: false, error: err.message };
    }
  }

  if (JSON_OUTPUT) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`\nvisibility-ping: submitted ${urls.length} URLs from ${source}`);
    for (const r of report.indexNowResults) {
      console.log(`  - ${r.endpoint}: HTTP ${r.status} (${r.ok ? 'OK' : r.note || 'warn'})`);
    }
    const failedLive = report.discoveryChecks.filter((c) => !c.ok);
    if (failedLive.length) {
      console.warn(`  - Discovery endpoints returning non-2xx: ${failedLive.map((c) => `${c.url} (${c.status})`).join(', ')}`);
    } else {
      console.log(`  - Verified ${report.discoveryChecks.length}/${report.discoveryChecks.length} discovery endpoints returning 2xx.`);
    }
  }
};

main().catch((err) => {
  console.warn(`visibility-ping: ${err.message}`);
});
