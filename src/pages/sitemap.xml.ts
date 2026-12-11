import { getCollection } from 'astro:content';
import fs from 'node:fs';
import path from 'node:path';
import { SITE } from '@data/site';
import { SERVICES } from '@data/services';

function isoDateFromFile(relPath: string, fallback: string): string {
  try {
    const full = path.join(process.cwd(), relPath);
    return fs.statSync(full).mtime.toISOString();
  } catch {
    return fallback;
  }
}

export async function GET() {
  const siteUrl = SITE.domain.replace(/\/+$/, '');
  const fallbackDate = isoDateFromFile('src/data/services.json', '2026-12-11T00:00:00.000Z');

  const urlMap = new Map<string, string>();

  function addUrl(routePath: string, lastmod: string) {
    const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
    if (
      normalized.includes('/404') ||
      normalized.includes('/search') ||
      normalized.includes('/go')
    ) {
      return;
    }
    const fullUrl = `${siteUrl}${normalized}`;
    if (!urlMap.has(fullUrl)) {
      urlMap.set(fullUrl, lastmod);
    }
  }

  // 1. Core static pages with real source file mtime
  const staticPages: Array<[string, string]> = [
    ['/', 'src/pages/index.astro'],
    ['/recommendations/', 'src/pages/recommendations.astro'],
    ['/rankings/', 'src/pages/rankings.astro'],
    ['/reviews/', 'src/pages/reviews.astro'],
    ['/pricing/', 'src/pages/pricing.astro'],
    ['/tech/', 'src/pages/tech.astro'],
    ['/guides/', 'src/pages/guides.astro'],
    ['/clients/', 'src/pages/clients.astro'],
    ['/ai-tools/', 'src/pages/ai-tools/index.astro'],
    ['/faq/', 'src/pages/faq.astro'],
    ['/security/', 'src/pages/security.astro'],
    ['/protocols/', 'src/pages/protocols.astro'],
    ['/multipliers/', 'src/pages/multipliers.astro'],
    ['/scenarios/', 'src/pages/scenarios.astro'],
    ['/brands/', 'src/pages/brands/index.astro'],
    ['/topics/', 'src/pages/topics/index.astro'],
    ['/about/', 'src/pages/about.astro'],
    ['/disclosure/', 'src/pages/disclosure.astro'],
    ['/seo-map/', 'src/pages/seo-map.astro'],
    ['/articles/', 'src/pages/articles/index.astro'],
  ];

  for (const [route, file] of staticPages) {
    addUrl(route, isoDateFromFile(file, fallbackDate));
  }

  // 2. 23 Brand profile pages
  const brandsLastmod = isoDateFromFile('src/data/services.json', fallbackDate);
  for (const s of SERVICES) {
    addUrl(`/brands/${s.slug}/`, brandsLastmod);
  }

  // 3. Articles (reviews, topics, faq, tech, guides, etc.)
  const articles = await getCollection('articles');
  for (const a of articles) {
    const lm = (a.data.updatedDate ?? a.data.pubDate).toISOString();
    addUrl(`/articles/${a.id}/`, lm);
  }

  // Article pagination pages
  const PAGE_SIZE = 6;
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  for (let p = 1; p <= totalPages; p++) {
    addUrl(`/articles/page/${p}/`, isoDateFromFile('src/pages/articles/page/[page].astro', fallbackDate));
  }

  // Tag archive pages (case-insensitive deduplicated for cross-platform safety)
  const tagMap = new Map<string, string>();
  for (const a of articles) {
    for (const tag of a.data.tags) {
      const key = tag.toLowerCase();
      if (!tagMap.has(key)) tagMap.set(key, tag);
    }
  }
  for (const tag of tagMap.values()) {
    addUrl(`/tags/${encodeURIComponent(tag)}/`, fallbackDate);
  }

  // 4. 13 Client tutorial pages
  const clients = await getCollection('clients');
  for (const c of clients) {
    addUrl(`/clients/${c.id}/`, c.data.pubDate.toISOString());
  }

  // 5. 10 AI tool pages
  const aiTools = await getCollection('aiTools');
  for (const t of aiTools) {
    addUrl(`/ai-tools/${t.id}/`, t.data.pubDate.toISOString());
  }

  const entries = Array.from(urlMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([loc, lastmod]) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
