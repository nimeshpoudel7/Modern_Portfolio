import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().min(120).max(160),
    summary: z.string(),
    role: z.string(),
    period: z.string(),
    categories: z.array(z.enum(['AI', 'Full-Stack', 'Fintech', 'Accessibility', 'Real-time', 'E-commerce'])),
    stack: z.array(z.string()),
    languages: z.array(z.string()),
    repo: z.url().optional(),
    repoNote: z.string().optional(),
    highlights: z.array(z.object({ value: z.string(), label: z.string() })).max(4),
    order: z.number(),
    featured: z.boolean().default(false),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().min(120).max(160),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()),
    project: z.string().optional(),
    tldr: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
