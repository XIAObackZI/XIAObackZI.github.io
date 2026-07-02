import { defineCollection, reference, z } from 'astro:content';

const slugList = z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]);

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    summary: z.string().max(220),
    summaryZh: z.string().max(220).optional(),
    scopeZh: z.string().optional(),
    implementationZh: z.string().optional(),
    status: z.enum(['active', 'paused', 'archived', 'experimental']),
    type: z.enum(['app', 'website', 'automation', 'library', 'research', 'other']),
    stack: z.array(z.string()).default([]),
    year: z.number().int(),
    featured: z.boolean().default(false),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    cover: z.string().optional(),
    tools: slugList,
    writing: slugList
  })
});

const tools = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    summary: z.string().max(220),
    summaryZh: z.string().max(220).optional(),
    status: z.enum(['active', 'experimental', 'deprecated', 'internal']),
    purpose: z.array(z.string()).default([]),
    input: z.string().optional(),
    inputZh: z.string().optional(),
    output: z.string().optional(),
    outputZh: z.string().optional(),
    useCaseZh: z.string().optional(),
    platform: z.array(z.string()).default([]),
    project: reference('projects').optional(),
    featured: z.boolean().default(false)
  })
});

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    description: z.string().max(260),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    draft: z.boolean().default(false),
    tags: slugList,
    series: z.string().optional(),
    references: z.array(z.string().url()).default([])
  })
});

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    createdAt: z.date(),
    updatedAt: z.date().optional(),
    tags: slugList,
    source: z.array(z.string().url()).default([]),
    status: z.enum(['seed', 'growing', 'evergreen'])
  })
});

export const collections = {
  projects,
  tools,
  writing,
  notes
};
