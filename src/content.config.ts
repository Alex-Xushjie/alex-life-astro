import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date().default(() => new Date()),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().optional(),
    cover: z.string().optional(),
    series: z.string().optional(),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const knowledgeCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge/public' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['Configuration', 'Troubleshooting', 'Design', 'Product Notes']),
    technologies: z.array(z.string()).min(1),
    vendors: z.array(z.string()).default([]),
    reviewedForPublication: z.boolean().default(false),
  }),
});

export const collections = {
  blog: blogCollection,
  knowledge: knowledgeCollection,
};
