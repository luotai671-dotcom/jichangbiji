import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'recommendations',
      'rankings',
      'reviews',
      'pricing',
      'tech',
      'guides',
      'clients',
      'faq',
      'security',
    ]),
    categoryName: z.string(),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    author: z.string().default('机场笔记编辑部'),
    readingTime: z.string().default('8 分钟'),
    featured: z.boolean().default(false),
    brandSlug: z.string().optional(),
  }),
});

const clients = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/clients' }),
  schema: z.object({
    title: z.string(),
    name: z.string(),
    platform: z.enum(['Windows', 'macOS', 'iOS', 'Android']),
    core: z.string(),
    license: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    readingTime: z.string().default('10 分钟'),
  }),
});

const aiTools = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ai-tools' }),
  schema: z.object({
    title: z.string(),
    toolName: z.string(),
    vendor: z.string(),
    platforms: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    order: z.number().default(10),
  }),
});

export const collections = { articles, clients, aiTools };
