import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');

function fail(msg: string): never {
  console.error(`[SEO AUDIT FAILED] ${msg}`);
  process.exit(1);
}

// 1. Check 23 brands
const services = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/services.json'), 'utf8'));
if (!Array.isArray(services) || services.length !== 23) {
  fail(`Expected 23 brands in services.json, got ${services?.length}`);
}
if (services[0].name !== '闪电鼠' || !services[0].isFeatured || services[0].rank !== 1) {
  fail('Rank 1 must be featured 闪电鼠');
}
if (services[6].name !== '极连云' || services[6].rank !== 7) {
  fail('Rank 7 must be 极连云');
}

// Check 23 brand reviews & word counts (>= 1950 CJK chars)
for (const s of services) {
  const reviewPath = path.join(ROOT, 'src/content/articles/brands', `${s.slug}-review.md`);
  if (!fs.existsSync(reviewPath)) fail(`Missing brand review: ${reviewPath}`);
  const cjkCount = (fs.readFileSync(reviewPath, 'utf8').match(/[\u4e00-\u9fff]/g) || []).length;
  if (cjkCount < 2000) fail(`Brand review ${s.slug} too short: ${cjkCount} CJK chars`);
  const brandDist = path.join(DIST_DIR, 'brands', s.slug, 'index.html');
  if (!fs.existsSync(brandDist)) fail(`Missing built brand page: ${brandDist}`);
}

// 2. Check 20 topic sections & articles
const topicDir = path.join(ROOT, 'src/content/articles/topics');
const topicFiles = fs.readdirSync(topicDir).filter((f) => f.endsWith('.md'));
if (topicFiles.length < 20) fail(`Expected >= 20 topic articles, got ${topicFiles.length}`);
for (const tf of topicFiles) {
  const cjkCount = (fs.readFileSync(path.join(topicDir, tf), 'utf8').match(/[\u4e00-\u9fff]/g) || []).length;
  if (cjkCount < 1500) fail(`Topic article ${tf} < 1500 CJK chars (${cjkCount})`);
}

// 3. Check 370+ built HTML files for Title, Description, H1, Canonical, OG, JSON-LD, no direct AFF leaks
function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(DIST_DIR).filter((f) => path.basename(f) !== 'go.html');
const titles = new Set<string>();
const canonicals = new Set<string>();

for (const hf of htmlFiles) {
  const html = fs.readFileSync(hf, 'utf8');
  const titleM = html.match(/<title>([^<]+)<\/title>/);
  if (!titleM) fail(`Missing <title> in ${hf}`);
  if (titles.has(titleM[1])) fail(`Duplicate <title>: ${titleM[1]} in ${hf}`);
  titles.add(titleM[1]);

  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    fail(`Missing meta description in ${hf}`);
  }

  const canonM = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonM) fail(`Missing canonical in ${hf}`);
  if (canonicals.has(canonM[1])) fail(`Duplicate canonical: ${canonM[1]} in ${hf}`);
  canonicals.add(canonM[1]);

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(`Expected 1 <h1> in ${hf}, got ${h1Count}`);

  if (!html.includes('property="og:title"') || !html.includes('application/ld+json')) {
    fail(`Missing OG or JSON-LD in ${hf}`);
  }

  for (const s of services) {
    if (html.includes(s.affiliateUrl)) {
      fail(`Direct AFF URL leak found in ${hf}: ${s.affiliateUrl}`);
    }
  }
}

console.log(`[SEO AUDIT OK] Verified 23 brands, ${topicFiles.length} topic articles, and ${htmlFiles.length} HTML pages (0 errors).`);
