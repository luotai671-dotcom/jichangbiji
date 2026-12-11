import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://jichangbj.top';

function fail(msg: string): never {
  console.error(`[SITEMAP VALIDATION FAILED] ${msg}`);
  process.exit(1);
}

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  fail('dist/ directory does not exist. Run astro build first.');
}

// 1 & 2 & 3 & 4: Only one sitemap.xml, no sitemap-index.xml, no child sitemaps
const allDistFiles = walkFiles(DIST_DIR);
const sitemapFiles = allDistFiles.filter((f) =>
  /sitemap/i.test(path.basename(f))
);

if (sitemapFiles.length !== 1) {
  fail(`Expected exactly 1 sitemap file in dist/, found ${sitemapFiles.length}: ${sitemapFiles.join(', ')}`);
}

const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
if (path.resolve(sitemapFiles[0]) !== path.resolve(sitemapPath)) {
  fail(`Only sitemap allowed is dist/sitemap.xml, found ${sitemapFiles[0]}`);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const bytes = Buffer.byteLength(xml, 'utf8');
if (bytes > 50 * 1024 * 1024) {
  fail(`sitemap.xml exceeds 50MB limit (${bytes} bytes)`);
}

if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
  fail('sitemap.xml missing UTF-8 XML declaration');
}
if (!xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') || !xml.includes('</urlset>')) {
  fail('sitemap.xml missing valid <urlset> namespace or closing tag');
}
if (xml.includes('<sitemapindex')) {
  fail('sitemap.xml must not be a sitemapindex');
}
if (xml.includes('<changefreq>') || xml.includes('<priority>')) {
  fail('sitemap.xml must not include <changefreq> or <priority>');
}

// Parse <url> blocks
const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
if (urlBlocks.length === 0) {
  fail('sitemap.xml contains 0 URLs');
}
if (urlBlocks.length > 50000) {
  fail(`sitemap.xml exceeds 50,000 URL limit (${urlBlocks.length})`);
}

const seenUrls = new Set<string>();
for (const block of urlBlocks) {
  const locMatch = block.match(/<loc>([^<]+)<\/loc>/);
  const lastmodMatch = block.match(/<lastmod>([^<]+)<\/lastmod>/);
  if (!locMatch) fail('Found <url> block without <loc>');
  if (!lastmodMatch || Number.isNaN(Date.parse(lastmodMatch[1]))) {
    fail(`Invalid or missing <lastmod> for ${locMatch[1]}`);
  }

  const loc = locMatch[1].trim();
  // 5. Duplicate check
  if (seenUrls.has(loc)) {
    fail(`Duplicate URL in sitemap.xml: ${loc}`);
  }
  seenUrls.add(loc);

  // 6. Official domain check
  if (!loc.startsWith(`${SITE_URL}/`)) {
    fail(`Non-official domain URL in sitemap.xml: ${loc}`);
  }

  // 7 & 8. Exclude 404 / noindex / redirect pages
  const relPath = loc.slice(SITE_URL.length);
  if (relPath.includes('/404') || relPath.includes('/search') || relPath.includes('/go')) {
    fail(`Forbidden route in sitemap.xml: ${loc}`);
  }

  // 9. Verify file exists in dist/ and has matching canonical + no noindex
  const decodedRel = decodeURIComponent(relPath).replace(/^\/+/, '');
  const htmlPath = path.join(DIST_DIR, decodedRel, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    fail(`Sitemap URL target HTML not found in dist/: ${htmlPath} (for ${loc})`);
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
    fail(`Sitemap includes noindex page: ${loc}`);
  }
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch) {
    fail(`Missing canonical on ${loc}`);
  }
  const expectedCanon = loc;
  const actualCanon = canonMatch[1];
  if (decodeURIComponent(actualCanon) !== decodeURIComponent(expectedCanon)) {
    fail(`Canonical mismatch on ${loc}: got ${actualCanon}`);
  }
}

// 10. robots.txt check
const robotsPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  fail('dist/robots.txt missing');
}
const robots = fs.readFileSync(robotsPath, 'utf8');
const sitemapDirectives = robots
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => /^Sitemap:/i.test(l));

if (sitemapDirectives.length !== 1 || sitemapDirectives[0] !== `Sitemap: ${SITE_URL}/sitemap.xml`) {
  fail(`robots.txt must declare exactly "Sitemap: ${SITE_URL}/sitemap.xml", found: ${JSON.stringify(sitemapDirectives)}`);
}

console.log(`[SITEMAP OK] Single sitemap.xml verified: ${urlBlocks.length} URLs, ${bytes} bytes, 0 duplicates, 0 errors.`);
