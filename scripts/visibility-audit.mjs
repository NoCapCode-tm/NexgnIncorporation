/**
 * Built-Site Visibility & Structured Data Auditor (SEO + AEO + GEO + AIO + AXO + Schema).
 * Validates built artifacts in dist/ and public/ manifests without external network requests.
 *
 * Usage:
 *   node scripts/visibility-audit.mjs
 *   node scripts/visibility-audit.mjs --json
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const SITE = (process.env.SITE_URL || 'https://nexgn.cloud').replace(/\/+$/, '');
const JSON_OUTPUT = process.argv.includes('--json');

const DEPRECATED_SCHEMA_TYPES = new Set([
  'HowTo',
  'SpecialAnnouncement',
  'CourseInfo',
  'EstimatedSalary',
  'LearningVideo',
  'ClaimReview',
  'VehicleListing',
]);

const exists = async (p) => {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
};

const collectSchemaNodes = (obj, out = []) => {
  if (!obj || typeof obj !== 'object') return out;
  if (Array.isArray(obj)) {
    for (const item of obj) collectSchemaNodes(item, out);
    return out;
  }
  if (obj['@type']) out.push(obj);
  if (Array.isArray(obj['@graph'])) collectSchemaNodes(obj['@graph'], out);
  for (const [k, v] of Object.entries(obj)) {
    if (k !== '@graph' && v && typeof v === 'object') collectSchemaNodes(v, out);
  }
  return out;
};

const main = async () => {
  const errors = [];
  const warnings = [];
  const stats = {
    sitemapUrls: 0,
    htmlFilesChecked: 0,
    markdownMirrorsPresent: 0,
    markdownMirrorsMissing: 0,
    pagesWithH1: 0,
    pagesWithJsonLd: 0,
    schemaTypesSeen: new Set(),
    aiCatalogEntries: 0,
    llmsLinksChecked: 0,
  };

  if (!(await exists(DIST))) {
    console.error('visibility-audit: dist/ directory not found. Run `npm run build` first.');
    process.exit(1);
  }

  // 1. Validate robots.txt (GEO / AXO / Search crawlers)
  const robotsPath = path.join(DIST, 'robots.txt');
  if (!(await exists(robotsPath))) {
    errors.push('Missing dist/robots.txt');
  } else {
    const robots = await fs.readFile(robotsPath, 'utf8');
    const requiredTokens = [
      'Googlebot',
      'Bingbot',
      'OAI-SearchBot',
      'Claude-SearchBot',
      'PerplexityBot',
      'ChatGPT-User',
      'Claude-User',
      'Google-Agent',
      'Content-Signal:',
      'Agentmap:',
      'Sitemap:',
    ];
    for (const token of requiredTokens) {
      if (!robots.includes(token)) errors.push(`robots.txt missing directive/crawler group: ${token}`);
    }
  }

  // 2. Validate /.well-known/ai-catalog.json (ARD 1.0) & /.well-known/api-catalog (RFC 9727) & security.txt
  const aiCatalogPath = path.join(DIST, '.well-known', 'ai-catalog.json');
  if (!(await exists(aiCatalogPath))) {
    errors.push('Missing dist/.well-known/ai-catalog.json');
  } else {
    try {
      const cat = JSON.parse(await fs.readFile(aiCatalogPath, 'utf8'));
      if (cat.specVersion !== '1.0') errors.push('ai-catalog.json: specVersion should be "1.0"');
      if (cat.collections) warnings.push('ai-catalog.json: avoid top-level "collections" per ARD 1.0');
      if (!Array.isArray(cat.entries) || !cat.entries.length) {
        errors.push('ai-catalog.json: entries array is empty or missing');
      } else {
        stats.aiCatalogEntries = cat.entries.length;
        for (const entry of cat.entries) {
          if (!/^urn:air:[a-z0-9.-]+:[a-z0-9._-]+$/i.test(entry.identifier || '')) {
            errors.push(`ai-catalog.json: invalid ARD identifier "${entry.identifier}"`);
          }
          const qs = entry.representativeQueries || [];
          if (qs.length < 2 || qs.length > 5) {
            warnings.push(`ai-catalog.json (${entry.identifier}): representativeQueries should have 2-5 items (found ${qs.length})`);
          }
          if (entry.url && entry.url.startsWith(SITE)) {
            const rel = entry.url.slice(SITE.length).replace(/^\//, '');
            if (!(await exists(path.join(DIST, rel)))) {
              errors.push(`ai-catalog.json target missing in dist/: ${entry.url}`);
            }
          }
        }
      }
    } catch (e) {
      errors.push(`ai-catalog.json invalid JSON: ${e.message}`);
    }
  }

  const apiCatalogPath = path.join(DIST, '.well-known', 'api-catalog');
  if (!(await exists(apiCatalogPath))) {
    errors.push('Missing dist/.well-known/api-catalog');
  } else {
    try {
      const linkset = JSON.parse(await fs.readFile(apiCatalogPath, 'utf8'));
      if (!Array.isArray(linkset.linkset) || !linkset.linkset.length) {
        errors.push('api-catalog: missing RFC 9727 linkset array');
      }
    } catch (e) {
      errors.push(`api-catalog invalid JSON: ${e.message}`);
    }
  }

  if (!(await exists(path.join(DIST, '.well-known', 'security.txt')))) {
    errors.push('Missing dist/.well-known/security.txt');
  }

  // 3. Validate llms.txt & llms-full.txt
  const llmsPath = path.join(DIST, 'llms.txt');
  const llmsFullPath = path.join(DIST, 'llms-full.txt');
  if (!(await exists(llmsPath)) || !(await exists(llmsFullPath))) {
    errors.push('Missing llms.txt or llms-full.txt in dist/');
  } else {
    const llms = await fs.readFile(llmsPath, 'utf8');
    if (!/^#\s+\S+/m.test(llms) || llms.length < 50) {
      errors.push('llms.txt fails Markdown H1 / minimum length rule');
    }
    const mdLinks = [...llms.matchAll(/\]\((https:\/\/nexgn\.cloud\/[^)]+)\)/g)].map((m) => m[1]);
    stats.llmsLinksChecked = mdLinks.length;
    for (const target of mdLinks) {
      const pathname = new URL(target).pathname.replace(/\/+$/, '');
      if (!pathname) continue;
      if (/\.(txt|md|json)$/i.test(pathname) || pathname.startsWith('/.well-known/')) {
        if (!(await exists(path.join(DIST, pathname.slice(1))))) {
          errors.push(`llms.txt references missing static asset: ${target}`);
        }
      } else if (!(await exists(path.join(DIST, `${pathname.slice(1)}.html`)))) {
        errors.push(`llms.txt references missing HTML route: ${target}`);
      }
    }
  }

  // 4. Validate 404.html strict noindex
  const html404Path = path.join(DIST, '404.html');
  if (!(await exists(html404Path))) {
    errors.push('Missing dist/404.html');
  } else {
    const html404 = await fs.readFile(html404Path, 'utf8');
    if (!/name=["']robots["'][^>]*noindex/i.test(html404)) {
      errors.push('dist/404.html missing noindex directive');
    }
    if (/name=["']robots["'][^>]*content=["']index,/i.test(html404)) {
      errors.push('dist/404.html has conflicting index, follow meta tag');
    }
  }

  // 5. Validate every sitemap URL HTML + Markdown mirror + Meta + Schema
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  if (!(await exists(sitemapPath))) {
    errors.push('Missing dist/sitemap.xml');
  } else {
    const xml = await fs.readFile(sitemapPath, 'utf8');
    const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
    stats.sitemapUrls = urls.length;

    const shortOrLongTitles = [];
    const badDescriptions = [];

    for (const url of urls) {
      const pathname = new URL(url).pathname.replace(/\/+$/, '');
      if (!pathname || /\.(txt|md|xml)$/i.test(pathname)) continue;
      const htmlPath = path.join(DIST, `${pathname.slice(1)}.html`);
      const mdPath = path.join(DIST, `${pathname.slice(1)}.md`);

      if (!(await exists(htmlPath))) {
        errors.push(`Missing built HTML shell for sitemap URL: ${pathname}`);
        continue;
      }
      stats.htmlFilesChecked += 1;

      if (await exists(mdPath)) {
        const mdText = await fs.readFile(mdPath, 'utf8');
        if (mdText.trim().length < 250) {
          warnings.push(`Markdown mirror is thin (<250 bytes): ${pathname}.md`);
        }
        stats.markdownMirrorsPresent += 1;
      } else {
        stats.markdownMirrorsMissing += 1;
        errors.push(`Missing Markdown alternate mirror for route: ${pathname}.md`);
      }

      const html = await fs.readFile(htmlPath, 'utf8');
      const titleMatches = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/gi) || [];
      if (titleMatches.length !== 1) {
        errors.push(`${pathname}: expected 1 <title>, found ${titleMatches.length}`);
      } else {
        const t = titleMatches[0].replace(/<[^>]+>/g, '').trim();
        if (t.length > 68) shortOrLongTitles.push(`${pathname} (${t.length}c)`);
      }

      if (/content=["']noindex/i.test(html)) {
        errors.push(`${pathname}: indexable sitemap page contains noindex`);
      }
      if (!/max-snippet:-1/i.test(html) || !/max-image-preview:large/i.test(html)) {
        errors.push(`${pathname}: missing max-snippet:-1 or max-image-preview:large`);
      }
      if (!/rel=["']canonical["']/i.test(html)) {
        errors.push(`${pathname}: missing canonical link`);
      }
      if (!/rel=["']ai-catalog["']/i.test(html)) {
        errors.push(`${pathname}: missing rel="ai-catalog" link`);
      }
      const mdAlt = html.match(/<link\b[^>]*type=["']text\/markdown["'][^>]*href=["']([^"']+)["']/i);
      if (!mdAlt) {
        errors.push(`${pathname}: missing <link rel="alternate" type="text/markdown">`);
      } else {
        const mdHrefPath = mdAlt[1].startsWith(SITE) ? mdAlt[1].slice(SITE.length) : mdAlt[1];
        if (!(await exists(path.join(DIST, mdHrefPath.replace(/^\//, ''))))) {
          errors.push(`${pathname}: markdown alternate points to missing file ${mdHrefPath}`);
        }
      }

      const hreflangCount = (html.match(/rel=["']alternate["'][^>]*hreflang=/gi) || []).length;
      if (hreflangCount < 4) {
        errors.push(`${pathname}: expected 4 hreflang alternates (en,es,hi,x-default), found ${hreflangCount}`);
      }

      const descMatch = html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
      if (!descMatch || !descMatch[1].trim()) {
        badDescriptions.push(`${pathname} (missing)`);
      } else if (descMatch[1].trim().length > 168) {
        badDescriptions.push(`${pathname} (${descMatch[1].trim().length}c)`);
      }

      if (/<h1[\s>]/i.test(html)) stats.pagesWithH1 += 1;

      const ldBlocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      if (ldBlocks.length > 0) stats.pagesWithJsonLd += 1;
      if (ldBlocks.length !== 1) {
        errors.push(`${pathname}: expected strictly 1 JSON-LD script block, found ${ldBlocks.length}`);
      }
      const seenEntityIds = new Set();
      for (const blk of ldBlocks) {
        let parsed;
        try {
          parsed = JSON.parse(blk[1]);
        } catch (e) {
          errors.push(`${pathname}: invalid JSON-LD block (${e.message})`);
          continue;
        }
        if (parsed['@context'] !== 'https://schema.org') {
          errors.push(`${pathname}: JSON-LD missing "@context": "https://schema.org"`);
        }
        const topNodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const topNode of topNodes) {
          const eid = topNode?.['@id'];
          if (eid) {
            if (seenEntityIds.has(eid)) {
              errors.push(`${pathname}: duplicate schema @id "${eid}" across JSON-LD blocks`);
            }
            seenEntityIds.add(eid);
          }
          const topTypes = Array.isArray(topNode?.['@type']) ? topNode['@type'] : [topNode?.['@type']];
          if (topTypes.includes('Organization') && topNode?.brand) {
            errors.push(`${pathname}: Organization node must not carry duplicate nested brand property`);
          }
        }
        for (const node of collectSchemaNodes(parsed)) {
          const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
          for (const ty of types) {
            stats.schemaTypesSeen.add(ty);
            if (DEPRECATED_SCHEMA_TYPES.has(ty)) {
              errors.push(`${pathname}: uses deprecated Schema.org type "${ty}"`);
            }
          }
        }
      }
    }

    if (shortOrLongTitles.length) {
      warnings.push(`${shortOrLongTitles.length} pages have long titles (>68 chars): ${shortOrLongTitles.slice(0, 5).join(', ')}`);
    }
    if (badDescriptions.length) {
      warnings.push(`${badDescriptions.length} pages have missing or >168c descriptions: ${badDescriptions.slice(0, 5).join(', ')}`);
    }
    if (stats.pagesWithH1 === 0) {
      warnings.push(
        '0/261 HTML shells contain rendered <h1> tags (expected when built locally without headless Chromium; CI prerender populates rendered <h1> + route-level Schema.org graphs).'
      );
    }
  }

  const summary = {
    passed: errors.length === 0,
    errors,
    warnings,
    stats: {
      ...stats,
      schemaTypesSeen: Array.from(stats.schemaTypesSeen).sort(),
    },
  };

  if (JSON_OUTPUT) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log('\n=== Nexgn Visibility Audit (SEO + AEO + GEO + AIO + AXO + Schema) ===');
    console.log(`Sitemap URLs checked      : ${stats.sitemapUrls}`);
    console.log(`Built HTML shells checked : ${stats.htmlFilesChecked}`);
    console.log(`Markdown (.md) mirrors    : ${stats.markdownMirrorsPresent} present (${stats.markdownMirrorsMissing} missing)`);
    console.log(`Pages with static <h1>    : ${stats.pagesWithH1}/${stats.htmlFilesChecked}`);
    console.log(`Pages with JSON-LD        : ${stats.pagesWithJsonLd}/${stats.htmlFilesChecked}`);
    console.log(`ARD ai-catalog entries    : ${stats.aiCatalogEntries}`);
    console.log(`llms.txt local links      : ${stats.llmsLinksChecked} verified`);
    console.log(`Schema.org types active   : ${summary.stats.schemaTypesSeen.join(', ')}`);
    if (warnings.length) {
      console.warn('\nWarnings:');
      for (const w of warnings) console.warn(`  - ${w}`);
    }
    if (errors.length) {
      console.error('\nErrors:');
      for (const e of errors) console.error(`  - ${e}`);
    } else {
      console.log('\nAudit status: PASSED (0 hard errors).');
    }
  }

  if (errors.length) process.exit(1);
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
