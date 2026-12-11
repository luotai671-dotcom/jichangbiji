import { getCollection } from 'astro:content';
import { PRIMARY_NAV } from '@data/navigation';
import { SERVICES } from '@data/services';
import { HOMEPAGE_PORTAL_SECTIONS } from '@data/homepage-sections';

export async function GET() {
  const articles = await getCollection('articles');
  const clients = await getCollection('clients');
  const aiTools = await getCollection('aiTools');

  const entries = [
    ...SERVICES.map((s) => ({
      title: `${s.name}（Rank #${s.rank} · ${s.startingPrice}）`,
      description: `${s.routeType} · ${s.protocol}${s.couponCode ? ` · 优惠码 ${s.couponCode}` : ''}`,
      url: `/brands/${s.slug}/`,
      category: `品牌档案 · ${s.priceTier}`,
      tags: [s.name, s.routeType, s.protocol, ...(s.couponCode ? [s.couponCode] : [])],
    })),
    ...clients.map((c) => ({
      title: c.data.title,
      description: c.data.description,
      url: `/clients/${c.id}/`,
      category: `客户端教程 · ${c.data.platform}`,
      tags: [c.data.name, c.data.platform, c.data.core, ...c.data.keywords],
    })),
    ...aiTools.map((t) => ({
      title: t.data.title,
      description: t.data.description,
      url: `/ai-tools/${t.id}/`,
      category: `AI工具专题 · ${t.data.vendor}`,
      tags: [t.data.toolName, t.data.vendor, ...t.data.keywords],
    })),
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      url: `/articles/${a.id}/`,
      category: `文章 · ${a.data.categoryName}`,
      tags: [...a.data.tags, ...a.data.keywords],
    })),
    ...PRIMARY_NAV.slice(1).map((n) => ({
      title: `${n.label}（${n.primaryKeyword}）`,
      description: n.description,
      url: n.href,
      category: '核心专栏',
      tags: [n.primaryKeyword, ...n.subItems.map((s) => s.label)],
    })),
    ...HOMEPAGE_PORTAL_SECTIONS.map((s) => ({
      title: `${s.code} ${s.title}`,
      description: s.subtitle,
      url: s.articleUrl,
      category: '首页核心专题',
      tags: [s.categoryLabel, ...s.subsections.map((sub) => sub.title)],
    })),
  ];

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
