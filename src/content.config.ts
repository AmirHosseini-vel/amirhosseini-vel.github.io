import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: () => z.object({
    order: z.number(), title: z.string(), summary: z.string(), tags: z.array(z.string()),
    repo: z.url(), video: z.url().optional(), image: z.string().url(), alt: z.string(),
    accent: z.enum(['cyan', 'violet', 'teal', 'coral', 'amber']),
    flow: z.array(z.string()), shots: z.array(z.object({ src: z.string().url(), caption: z.string() })),
  }),
});
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(), description: z.string(), date: z.coerce.date(),
    tags: z.array(z.string()).default([]), draft: z.boolean().default(false),
  }),
});
export const collections = { projects, articles };
