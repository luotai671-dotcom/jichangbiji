import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: `${SITE.brandName} (${SITE.englishBrand})`,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.domain,
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.pubDate,
      description: article.data.description,
      link: `/articles/${article.id}/`,
      categories: [article.data.categoryName, ...article.data.tags],
    })),
    customData: '<language>zh-cn</language>',
  });
}
