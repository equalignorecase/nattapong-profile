import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    name: z.string(),
    tagline: z.string(),
    subtitle: z.string(),
    year: z.string(),
    role: z.string(),
    summary: z.string(),
    featured: z.boolean().default(true),
    order: z.number(),
    techStack: z.array(z.string()),
    /** สามตัวจาก techStack ที่แสดงเป็นโลโก้ในแถวผลงานหน้าแรก ใช้กับผลงานเด่นเท่านั้น */
    mainTech: z.array(z.string()).length(3).default([]),
    liveUrl: z.string().optional(),
    liveLabel: z.string().optional(),
    repoUrl: z.string().optional(),
    metrics: z.string().optional(),
    highlights: z.array(z.string()),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    coverNote: z.string().optional(),
  }),
});

export const collections = { projects };

