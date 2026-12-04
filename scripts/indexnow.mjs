/**
 * Tells Bing, Yandex and other IndexNow engines which URLs changed (clears Ahrefs' "Changed pages not
 * submitted to IndexNow"). Runs after the deploy (see .github/workflows/deploy.yml).
 *
 * The key is the name of the file in public/ (public/<key>.txt, whose content is the same key).
 * Reads the LIVE sitemap, so it submits exactly what was published. Never fails the deploy.
 */
const SITE = (process.env.SITE_URL || 'https://nexgn.cloud').replace(/\/+$/, '');
const KEY = process.env.INDEXNOW_KEY || '7u9h24m7ecyw1k9c8wmjbhu9gz6f4bbw';

const main = async () => {
  // the file that proves we own the site must be reachable
  const keyRes = await fetch(`${SITE}/${KEY}.txt`, { signal: AbortSignal.timeout(15000) });
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== KEY) {
    console.warn(`indexnow: ${SITE}/${KEY}.txt is missing or its content is not the key. Skipping.`);
    return;
  }

  const parse = (xml) =>
    [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
      .map((m) => m[1].replace(/&amp;/g, '&'))
      .filter((u) => u.startsWith(SITE) && !/\.(txt|md)$/.test(u));

  // 1) the live sitemap (exactly what was published)
  let urlList = [];
  try {
    const res = await fetch(`${SITE}/sitemap.xml`, {
      headers: { 'User-Agent': 'nexgn-indexnow/1.0', Accept: 'application/xml,text/xml' },
      signal: AbortSignal.timeout(15000),
    });
    const body = await res.text();
    urlList = parse(body);
    if (!urlList.length) {
      console.warn(`indexnow: live sitemap gave no URLs (HTTP ${res.status}, ${res.headers.get('content-type')}): ${body.slice(0, 120).replace(/\s+/g, ' ')}`);
    }
  } catch (err) {
    console.warn(`indexnow: could not fetch live sitemap (${err.message})`);
  }

  // 2) fall back to the sitemap generated in this workflow run (public/sitemap.xml)
  if (!urlList.length) {
    try {
      const { readFile } = await import('node:fs/promises');
      urlList = parse(await readFile('public/sitemap.xml', 'utf8'));
      console.log(`indexnow: using local public/sitemap.xml (${urlList.length} URLs)`);
    } catch {
      /* handled below */
    }
  }
  if (!urlList.length) {
    console.warn('indexnow: no URLs in sitemap, nothing to submit.');
    return;
  }

  const endpointList = ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'];
  const payload = JSON.stringify({
    host: new URL(SITE).hostname,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  });

  for (const endpoint of endpointList) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: payload,
        signal: AbortSignal.timeout(15000),
      });
      const bodyText = await res.text().catch(() => '');
      if (res.ok) {
        console.log(`indexnow: submitted ${urlList.length} URLs to ${endpoint}, response ${res.status}`);
        return;
      }
      console.warn(`indexnow: ${endpoint} returned ${res.status} ${bodyText.slice(0, 200)}`);
    } catch (err) {
      console.warn(`indexnow: ${endpoint} failed (${err.message})`);
    }
  }
};

main().catch((err) => console.warn(`indexnow: ${err.message}`));
