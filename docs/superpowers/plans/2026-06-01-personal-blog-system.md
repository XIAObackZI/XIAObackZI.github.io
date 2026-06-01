# Personal Blog System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static-first Astro personal blog system that presents projects and tools while maintaining a searchable knowledge-base core and explicit agent governance.

**Architecture:** Astro owns routing and static generation. Astro Content Collections own all project, tool, writing, and note data through schemas. Documentation, verification scripts, and garbage-collection scripts make the repository maintainable by humans and agents.

**Tech Stack:** Astro, TypeScript, MDX, Markdown, content collections, CSS, Node scripts, npm.

---

## File Structure

- Create `package.json`: npm scripts and dependencies.
- Create `astro.config.mjs`: Astro configuration, MDX integration, sitemap integration.
- Create `tsconfig.json`: TypeScript configuration based on Astro strict defaults.
- Create `src/content/config.ts`: schemas for projects, tools, writing, and notes.
- Create `src/content/projects/*.mdx`: seed project content.
- Create `src/content/tools/*.mdx`: seed tool content.
- Create `src/content/writing/*.mdx`: seed writing content.
- Create `src/content/notes/*.md`: seed note content.
- Create `src/lib/content.ts`: typed query helpers for collections.
- Create `src/lib/search.ts`: build static search records from content.
- Create `src/lib/dates.ts`: date formatting helpers.
- Create `src/layouts/BaseLayout.astro`: document shell, metadata, navigation, footer.
- Create `src/components/navigation/SiteHeader.astro`: global navigation.
- Create `src/components/navigation/SiteFooter.astro`: global footer.
- Create `src/components/cards/ProjectCard.astro`: project summary card.
- Create `src/components/cards/ToolCard.astro`: tool summary card.
- Create `src/components/cards/WritingCard.astro`: writing summary card.
- Create `src/components/content/TagList.astro`: tag display.
- Create `src/components/filters/FilterBar.astro`: static filter links and future client hook.
- Create `src/pages/index.astro`: home page.
- Create `src/pages/projects/index.astro`: project catalog.
- Create `src/pages/projects/[slug].astro`: project detail pages.
- Create `src/pages/tools/index.astro`: tool catalog.
- Create `src/pages/tools/[slug].astro`: tool detail pages.
- Create `src/pages/writing/index.astro`: writing index.
- Create `src/pages/writing/[slug].astro`: writing detail pages.
- Create `src/pages/notes/index.astro`: notes index.
- Create `src/pages/about.astro`: about page.
- Create `src/pages/rss.xml.js`: RSS feed.
- Create `src/pages/search.json.ts`: static search endpoint.
- Create `src/styles/tokens.css`: design tokens.
- Create `src/styles/global.css`: global styles.
- Create `scripts/check-content.mjs`: validates content relationships and draft rules.
- Create `scripts/check-links.mjs`: validates internal doc/site links.
- Create `scripts/gc-report.mjs`: reports orphan assets, old drafts, and duplicate tags.
- Create `README.md`: entry index, quick start, verification, docs links.
- Create `docs/00-index.md`: documentation index.
- Create `docs/01-architecture.md`: architecture rules.
- Create `docs/02-content-model.md`: content schema rules.
- Create `docs/03-agent-harness.md`: agent workflow.
- Create `docs/04-garbage-collection.md`: cleanup policy.
- Modify `docs/decisions/ADR-0001-static-first-astro.md`: mark accepted after implementation begins.

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/env.d.ts`

- [ ] **Step 1: Create npm package metadata and scripts**

Create `package.json`:

```json
{
  "name": "personal-blog",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "check": "astro check && npm run check:content && npm run check:links",
    "check:content": "node scripts/check-content.mjs",
    "check:links": "node scripts/check-links.mjs",
    "gc:report": "node scripts/gc-report.mjs"
  },
  "dependencies": {
    "@astrojs/check": "^0.9.4",
    "@astrojs/mdx": "^4.0.0",
    "@astrojs/rss": "^4.0.11",
    "@astrojs/sitemap": "^3.2.1",
    "astro": "^5.0.0",
    "typescript": "^5.6.0"
  }
}
```

- [ ] **Step 2: Create Astro config**

Create `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://example.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark'
    }
  }
});
```

- [ ] **Step 3: Create TypeScript config**

Create `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

- [ ] **Step 4: Create Astro env declarations**

Create `src/env.d.ts`:

```ts
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
```

- [ ] **Step 5: Install dependencies**

Run: `npm install`

Expected: `package-lock.json` is created and npm exits with code 0.

- [ ] **Step 6: Commit scaffolding**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src/env.d.ts
git commit -m "chore: scaffold astro project"
```

---

### Task 2: Documentation Governance

**Files:**
- Create: `README.md`
- Create: `docs/00-index.md`
- Create: `docs/01-architecture.md`
- Create: `docs/02-content-model.md`
- Create: `docs/03-agent-harness.md`
- Create: `docs/04-garbage-collection.md`
- Modify: `docs/decisions/ADR-0001-static-first-astro.md`

- [ ] **Step 1: Write repository README**

Create `README.md`:

```markdown
# Personal Blog

Static-first personal blog, project portfolio, tool catalog, and knowledge base.

## Index

- [Architecture](docs/01-architecture.md)
- [Content Model](docs/02-content-model.md)
- [Agent Harness](docs/03-agent-harness.md)
- [Garbage Collection](docs/04-garbage-collection.md)
- [Documentation Index](docs/00-index.md)
- [Initial System Design](docs/superpowers/specs/2026-06-01-personal-blog-system-design.md)

## Quick Start

```bash
npm install
npm run dev
```

## Verification

```bash
npm run check
npm run build
npm run gc:report
```

## Maintenance Contract

Every substantial change must read the documentation index, preserve content schemas, run verification, and update docs when architecture or behavior changes.
```

- [ ] **Step 2: Write docs index**

Create `docs/00-index.md`:

```markdown
# Documentation Index

## Start Here

- [Repository README](../README.md)
- [Initial System Design](superpowers/specs/2026-06-01-personal-blog-system-design.md)

## Architecture

- [Architecture](01-architecture.md)
- [ADR-0001: Static-First Astro Architecture](decisions/ADR-0001-static-first-astro.md)

## Content

- [Content Model](02-content-model.md)

## Agent Workflow

- [Agent Harness](03-agent-harness.md)
- [Garbage Collection](04-garbage-collection.md)

## Research

- [Personal Blog Research](research/2026-06-01-personal-blog-research.md)

## Plans

- [Personal Blog System Implementation Plan](superpowers/plans/2026-06-01-personal-blog-system.md)
```

- [ ] **Step 3: Write architecture doc**

Create `docs/01-architecture.md`:

```markdown
# Architecture

## Stack

- Astro for routing and static generation.
- Astro Content Collections for projects, tools, writing, and notes.
- MDX/Markdown for content.
- CSS tokens and global styles for visual consistency.
- Node scripts for content checks, link checks, and garbage-collection reports.

## Constraints

- Static-first by default.
- No database in the first version.
- No runtime content fetching for core pages.
- Content schemas are the source of truth.
- Components must remain focused on one rendering responsibility.
- Route pages should query content and compose components, not contain complex business logic.

## Data Flow

Content files in `src/content` are validated by `src/content/config.ts`. Pages query collections through `src/lib/content.ts`. Components render typed data. Build scripts verify links, relationships, drafts, and garbage-collection signals.
```

- [ ] **Step 4: Write content model doc**

Create `docs/02-content-model.md`:

```markdown
# Content Model

## Collections

- `projects`: portfolio case studies and built systems.
- `tools`: tools created or curated by the owner.
- `writing`: essays, build logs, tutorials, and long-form notes.
- `notes`: short research notes and evergreen fragments.

## Rules

- Slugs use lowercase kebab-case.
- `draft: true` content is excluded from public indexes.
- Related slugs must point to existing content.
- Tags use lowercase kebab-case.
- Archived projects and deprecated tools must include useful historical context.
```

- [ ] **Step 5: Write agent harness doc**

Create `docs/03-agent-harness.md`:

```markdown
# Agent Harness

## Required Workflow

1. Read `README.md` and `docs/00-index.md`.
2. Read the most relevant architecture, content, or GC doc.
3. Search existing files before adding new ones.
4. Use network research for current framework behavior or external rules.
5. Write or update a spec for substantial changes.
6. Implement in small, verifiable steps.
7. Run `npm run check`, `npm run build`, and `npm run gc:report`.
8. Update docs when architecture, content rules, routes, or scripts change.

## Forbidden Shortcuts

- Do not bypass content schemas.
- Do not leave scratch files.
- Do not add dependencies without documenting why.
- Do not silently change public route meaning.
- Do not leave broken docs links.
```

- [ ] **Step 6: Write garbage collection doc**

Create `docs/04-garbage-collection.md`:

```markdown
# Garbage Collection

## Review Areas

- Draft content older than 90 days.
- Orphaned public images.
- Duplicate tags.
- Broken internal links.
- Unused components.
- Unused dependencies.

## Commands

```bash
npm run gc:report
npm run check:links
npm run check:content
```

GC reports are advisory unless they identify broken links, invalid related slugs, or production-visible drafts.
```

- [ ] **Step 7: Mark ADR accepted**

Modify `docs/decisions/ADR-0001-static-first-astro.md` so the status line reads:

```markdown
Status: Accepted
```

- [ ] **Step 8: Commit documentation governance**

```bash
git add README.md docs
git commit -m "docs: add governance index and agent harness"
```

---

### Task 3: Content Schemas and Seed Content

**Files:**
- Create: `src/content/config.ts`
- Create: `src/content/projects/personal-blog-system.mdx`
- Create: `src/content/tools/agent-harness.mdx`
- Create: `src/content/writing/building-a-maintainable-personal-site.mdx`
- Create: `src/content/notes/static-first-site-architecture.md`

- [ ] **Step 1: Create content collection schemas**

Create `src/content/config.ts`:

```ts
import { defineCollection, reference, z } from 'astro:content';

const slugList = z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]);

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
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
    summary: z.string().max(220),
    status: z.enum(['active', 'experimental', 'deprecated', 'internal']),
    purpose: z.array(z.string()).default([]),
    input: z.string().optional(),
    output: z.string().optional(),
    platform: z.array(z.string()).default([]),
    project: reference('projects').optional(),
    featured: z.boolean().default(false)
  })
});

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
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
```

- [ ] **Step 2: Add seed project**

Create `src/content/projects/personal-blog-system.mdx`:

```mdx
---
title: Personal Blog System
summary: A static-first personal blog, portfolio, tool catalog, and knowledge-base system governed by explicit agent workflow rules.
status: active
type: website
stack:
  - Astro
  - TypeScript
  - MDX
  - Content Collections
year: 2026
featured: true
tools:
  - agent-harness
writing:
  - building-a-maintainable-personal-site
---

## Problem

A personal blog can easily become a loose pile of pages. This project treats the site as a maintainable system with content schemas, documentation indexes, verification scripts, and cleanup rules.

## Result

The first version focuses on a portfolio home page, project and tool catalogs, long-form writing, notes, search data, RSS, and governance documents.
```

- [ ] **Step 3: Add seed tool**

Create `src/content/tools/agent-harness.mdx`:

```mdx
---
title: Agent Harness
summary: A repository workflow that tells agents how to research, plan, implement, verify, document, and clean up changes.
status: active
purpose:
  - development-governance
  - documentation
  - verification
input: Specs, architecture docs, source files, and verification output.
output: Scoped changes, updated docs, verification results, and cleanup reports.
platform:
  - repository
  - codex
project: personal-blog-system
featured: true
---

## Use Case

Use this harness before substantial repository changes so future work remains traceable and consistent.
```

- [ ] **Step 4: Add seed writing**

Create `src/content/writing/building-a-maintainable-personal-site.mdx`:

```mdx
---
title: Building a Maintainable Personal Site
description: Notes on designing a personal site as a portfolio, knowledge base, and governed development system.
publishedAt: 2026-06-01
draft: false
tags:
  - astro
  - personal-site
  - agent-harness
series: Personal Blog System
references:
  - https://docs.astro.build/en/guides/content-collections/
---

## Why structure matters

The site is designed to grow. Projects, tools, posts, and notes are treated as structured content instead of one-off pages.
```

- [ ] **Step 5: Add seed note**

Create `src/content/notes/static-first-site-architecture.md`:

```md
---
title: Static-First Site Architecture
createdAt: 2026-06-01
tags:
  - astro
  - architecture
status: growing
source:
  - https://docs.astro.build/en/guides/content-collections/
---

Static generation keeps the first version simple. The site can add dynamic services later through ADRs when static content stops being enough.
```

- [ ] **Step 6: Validate content schemas**

Run: `npx astro check`

Expected: Astro exits with code 0 and content schema validation passes.

- [ ] **Step 7: Commit schemas and seed content**

```bash
git add src/content
git commit -m "feat: add content schemas and seed entries"
```

---

### Task 4: Content Query Helpers

**Files:**
- Create: `src/lib/dates.ts`
- Create: `src/lib/content.ts`
- Create: `src/lib/search.ts`

- [ ] **Step 1: Create date helpers**

Create `src/lib/dates.ts`:

```ts
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'short',
    day: '2-digit'
  }).format(date);
}

export function sortNewestFirst<T extends { data: { publishedAt?: Date; createdAt?: Date; year?: number } }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const aTime = a.data.publishedAt?.getTime() ?? a.data.createdAt?.getTime() ?? Date.UTC(a.data.year ?? 0, 0, 1);
    const bTime = b.data.publishedAt?.getTime() ?? b.data.createdAt?.getTime() ?? Date.UTC(b.data.year ?? 0, 0, 1);
    return bTime - aTime;
  });
}
```

- [ ] **Step 2: Create typed content helpers**

Create `src/lib/content.ts`:

```ts
import { getCollection, type CollectionEntry } from 'astro:content';
import { sortNewestFirst } from './dates';

export type ProjectEntry = CollectionEntry<'projects'>;
export type ToolEntry = CollectionEntry<'tools'>;
export type WritingEntry = CollectionEntry<'writing'>;
export type NoteEntry = CollectionEntry<'notes'>;

export async function getProjects() {
  const projects = await getCollection('projects');
  return sortNewestFirst(projects);
}

export async function getFeaturedProjects() {
  return (await getProjects()).filter((project) => project.data.featured);
}

export async function getTools() {
  const tools = await getCollection('tools');
  return tools.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getFeaturedTools() {
  return (await getTools()).filter((tool) => tool.data.featured);
}

export async function getPublishedWriting() {
  const writing = await getCollection('writing', ({ data }) => !data.draft);
  return sortNewestFirst(writing);
}

export async function getNotes() {
  const notes = await getCollection('notes');
  return sortNewestFirst(notes);
}
```

- [ ] **Step 3: Create search record builder**

Create `src/lib/search.ts`:

```ts
import type { ProjectEntry, ToolEntry, WritingEntry, NoteEntry } from './content';

export type SearchRecord = {
  type: 'project' | 'tool' | 'writing' | 'note';
  title: string;
  summary: string;
  href: string;
  tags: string[];
};

export function projectToSearchRecord(project: ProjectEntry): SearchRecord {
  return {
    type: 'project',
    title: project.data.title,
    summary: project.data.summary,
    href: `/projects/${project.slug}/`,
    tags: [...project.data.stack, project.data.status, project.data.type]
  };
}

export function toolToSearchRecord(tool: ToolEntry): SearchRecord {
  return {
    type: 'tool',
    title: tool.data.title,
    summary: tool.data.summary,
    href: `/tools/${tool.slug}/`,
    tags: [...tool.data.purpose, ...tool.data.platform, tool.data.status]
  };
}

export function writingToSearchRecord(post: WritingEntry): SearchRecord {
  return {
    type: 'writing',
    title: post.data.title,
    summary: post.data.description,
    href: `/writing/${post.slug}/`,
    tags: post.data.tags
  };
}

export function noteToSearchRecord(note: NoteEntry): SearchRecord {
  return {
    type: 'note',
    title: note.data.title,
    summary: `${note.data.status} note`,
    href: `/notes/#${note.slug}`,
    tags: note.data.tags
  };
}
```

- [ ] **Step 4: Run type check**

Run: `npx astro check`

Expected: TypeScript and Astro checks pass.

- [ ] **Step 5: Commit content helpers**

```bash
git add src/lib
git commit -m "feat: add content query helpers"
```

---

### Task 5: Layout, Navigation, and Styles

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/components/navigation/SiteHeader.astro`
- Create: `src/components/navigation/SiteFooter.astro`
- Create: `src/layouts/BaseLayout.astro`

- [ ] **Step 1: Create design tokens**

Create `src/styles/tokens.css`:

```css
:root {
  color-scheme: light;
  --color-page: #f7f4ee;
  --color-surface: #fffaf1;
  --color-text: #171717;
  --color-muted: #63615c;
  --color-border: #d8d1c3;
  --color-accent: #0f766e;
  --color-accent-strong: #134e4a;
  --color-ink: #202020;
  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-serif: Georgia, "Times New Roman", serif;
  --space-page: clamp(20px, 5vw, 72px);
  --max-width: 1120px;
  --radius: 8px;
}
```

- [ ] **Step 2: Create global styles**

Create `src/styles/global.css`:

```css
@import "./tokens.css";

* {
  box-sizing: border-box;
}

html {
  background: var(--color-page);
  color: var(--color-text);
  font-family: var(--font-sans);
}

body {
  margin: 0;
}

a {
  color: inherit;
  text-decoration-color: color-mix(in srgb, var(--color-accent), transparent 45%);
  text-underline-offset: 0.18em;
}

img {
  display: block;
  max-width: 100%;
}

.page-shell {
  margin: 0 auto;
  max-width: var(--max-width);
  padding: 0 var(--space-page);
}

.section {
  padding: clamp(40px, 7vw, 96px) 0;
}

.eyebrow {
  color: var(--color-accent-strong);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
}

.grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 20px;
}

.muted {
  color: var(--color-muted);
}
```

- [ ] **Step 3: Create site header**

Create `src/components/navigation/SiteHeader.astro`:

```astro
---
const links = [
  { href: '/projects/', label: 'Projects' },
  { href: '/tools/', label: 'Tools' },
  { href: '/writing/', label: 'Writing' },
  { href: '/notes/', label: 'Notes' },
  { href: '/about/', label: 'About' }
];
---

<header class="site-header">
  <a class="brand" href="/">AAA</a>
  <nav aria-label="Primary navigation">
    {links.map((link) => <a href={link.href}>{link.label}</a>)}
  </nav>
</header>

<style>
  .site-header {
    align-items: center;
    display: flex;
    gap: 24px;
    justify-content: space-between;
    padding: 24px 0;
  }

  .brand {
    font-weight: 800;
    text-decoration: none;
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  nav a {
    color: var(--color-muted);
    font-size: 0.95rem;
    text-decoration: none;
  }
</style>
```

- [ ] **Step 4: Create site footer**

Create `src/components/navigation/SiteFooter.astro`:

```astro
<footer class="site-footer">
  <p>Built as a static-first portfolio and knowledge base.</p>
  <a href="/rss.xml">RSS</a>
</footer>

<style>
  .site-footer {
    align-items: center;
    border-top: 1px solid var(--color-border);
    color: var(--color-muted);
    display: flex;
    gap: 16px;
    justify-content: space-between;
    padding: 28px 0 40px;
  }
</style>
```

- [ ] **Step 5: Create base layout**

Create `src/layouts/BaseLayout.astro`:

```astro
---
import '../styles/global.css';
import SiteHeader from '../components/navigation/SiteHeader.astro';
import SiteFooter from '../components/navigation/SiteFooter.astro';

type Props = {
  title: string;
  description?: string;
};

const { title, description = 'Personal blog, project portfolio, tool catalog, and knowledge base.' } = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <title>{title}</title>
  </head>
  <body>
    <div class="page-shell">
      <SiteHeader />
      <main>
        <slot />
      </main>
      <SiteFooter />
    </div>
  </body>
</html>
```

- [ ] **Step 6: Run build check**

Run: `npm run build`

Expected: build completes after pages exist. If this task is executed before pages exist, run `npx astro check` and expect success.

- [ ] **Step 7: Commit layout system**

```bash
git add src/styles src/components/navigation src/layouts
git commit -m "feat: add layout and navigation"
```

---

### Task 6: Cards and Listing Components

**Files:**
- Create: `src/components/content/TagList.astro`
- Create: `src/components/cards/ProjectCard.astro`
- Create: `src/components/cards/ToolCard.astro`
- Create: `src/components/cards/WritingCard.astro`
- Create: `src/components/filters/FilterBar.astro`

- [ ] **Step 1: Create tag list component**

Create `src/components/content/TagList.astro`:

```astro
---
type Props = {
  tags: string[];
};

const { tags } = Astro.props;
---

{tags.length > 0 && (
  <ul class="tags" aria-label="Tags">
    {tags.map((tag) => <li>{tag}</li>)}
  </ul>
)}

<style>
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
    margin: 14px 0 0;
    padding: 0;
  }

  li {
    border: 1px solid var(--color-border);
    border-radius: 999px;
    color: var(--color-muted);
    font-size: 0.78rem;
    padding: 4px 8px;
  }
</style>
```

- [ ] **Step 2: Create project card**

Create `src/components/cards/ProjectCard.astro`:

```astro
---
import type { ProjectEntry } from '../../lib/content';
import TagList from '../content/TagList.astro';

type Props = {
  project: ProjectEntry;
};

const { project } = Astro.props;
---

<article class="card project-card">
  <p class="eyebrow">{project.data.status} / {project.data.year}</p>
  <h2><a href={`/projects/${project.slug}/`}>{project.data.title}</a></h2>
  <p class="muted">{project.data.summary}</p>
  <TagList tags={project.data.stack} />
</article>
```

- [ ] **Step 3: Create tool card**

Create `src/components/cards/ToolCard.astro`:

```astro
---
import type { ToolEntry } from '../../lib/content';
import TagList from '../content/TagList.astro';

type Props = {
  tool: ToolEntry;
};

const { tool } = Astro.props;
---

<article class="card tool-card">
  <p class="eyebrow">{tool.data.status}</p>
  <h2><a href={`/tools/${tool.slug}/`}>{tool.data.title}</a></h2>
  <p class="muted">{tool.data.summary}</p>
  <TagList tags={[...tool.data.purpose, ...tool.data.platform]} />
</article>
```

- [ ] **Step 4: Create writing card**

Create `src/components/cards/WritingCard.astro`:

```astro
---
import type { WritingEntry } from '../../lib/content';
import { formatDate } from '../../lib/dates';
import TagList from '../content/TagList.astro';

type Props = {
  post: WritingEntry;
};

const { post } = Astro.props;
---

<article class="card writing-card">
  <p class="eyebrow">{formatDate(post.data.publishedAt)}</p>
  <h2><a href={`/writing/${post.slug}/`}>{post.data.title}</a></h2>
  <p class="muted">{post.data.description}</p>
  <TagList tags={post.data.tags} />
</article>
```

- [ ] **Step 5: Create static filter bar component with real links**

Create `src/components/filters/FilterBar.astro`:

```astro
---
type Props = {
  label: string;
  items: string[];
};

const { label, items } = Astro.props;
---

<nav class="filter-bar" aria-label={label}>
  <span>{label}</span>
  {items.map((item) => <a href={`#${item}`}>{item}</a>)}
</nav>

<style>
  .filter-bar {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 20px 0;
  }

  span {
    color: var(--color-muted);
    font-size: 0.85rem;
  }

  a {
    border: 1px solid var(--color-border);
    border-radius: 999px;
    padding: 6px 10px;
    text-decoration: none;
  }
</style>
```

- [ ] **Step 6: Run type check**

Run: `npx astro check`

Expected: check passes.

- [ ] **Step 7: Commit components**

```bash
git add src/components
git commit -m "feat: add content cards"
```

---

### Task 7: Public Pages

**Files:**
- Create: `src/pages/index.astro`
- Create: `src/pages/projects/index.astro`
- Create: `src/pages/projects/[slug].astro`
- Create: `src/pages/tools/index.astro`
- Create: `src/pages/tools/[slug].astro`
- Create: `src/pages/writing/index.astro`
- Create: `src/pages/writing/[slug].astro`
- Create: `src/pages/notes/index.astro`
- Create: `src/pages/about.astro`

- [ ] **Step 1: Create home page**

Create `src/pages/index.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import ProjectCard from '../components/cards/ProjectCard.astro';
import ToolCard from '../components/cards/ToolCard.astro';
import WritingCard from '../components/cards/WritingCard.astro';
import { getFeaturedProjects, getFeaturedTools, getPublishedWriting } from '../lib/content';

const projects = await getFeaturedProjects();
const tools = await getFeaturedTools();
const writing = (await getPublishedWriting()).slice(0, 3);
---

<BaseLayout title="AAA - Personal Blog">
  <section class="section hero">
    <p class="eyebrow">Portfolio / Tools / Notes</p>
    <h1>Building useful projects, practical tools, and durable notes.</h1>
    <p class="muted">A personal system for showing work, documenting decisions, and keeping knowledge searchable.</p>
  </section>

  <section class="section">
    <p class="eyebrow">Featured Projects</p>
    <div class="grid">{projects.map((project) => <ProjectCard project={project} />)}</div>
  </section>

  <section class="section">
    <p class="eyebrow">Tools</p>
    <div class="grid">{tools.map((tool) => <ToolCard tool={tool} />)}</div>
  </section>

  <section class="section">
    <p class="eyebrow">Latest Writing</p>
    <div class="grid">{writing.map((post) => <WritingCard post={post} />)}</div>
  </section>
</BaseLayout>

<style>
  .hero h1 {
    font-family: var(--font-serif);
    font-size: clamp(3rem, 9vw, 7.5rem);
    line-height: 0.95;
    margin: 12px 0 20px;
    max-width: 980px;
  }

  .hero p:last-child {
    font-size: 1.15rem;
    max-width: 660px;
  }
</style>
```

- [ ] **Step 2: Create project index**

Create `src/pages/projects/index.astro`:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ProjectCard from '../../components/cards/ProjectCard.astro';
import FilterBar from '../../components/filters/FilterBar.astro';
import { getProjects } from '../../lib/content';

const projects = await getProjects();
const types = [...new Set(projects.map((project) => project.data.type))];
---

<BaseLayout title="Projects - AAA">
  <section class="section">
    <p class="eyebrow">Project Catalog</p>
    <h1>Projects</h1>
    <p class="muted">Built systems, experiments, and active work.</p>
    <FilterBar label="Types" items={types} />
    <div class="grid">{projects.map((project) => <ProjectCard project={project} />)}</div>
  </section>
</BaseLayout>
```

- [ ] **Step 3: Create project detail page**

Create `src/pages/projects/[slug].astro`:

```astro
---
import { getCollection, render } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';
import TagList from '../../components/content/TagList.astro';

export async function getStaticPaths() {
  const projects = await getCollection('projects');
  return projects.map((project) => ({ params: { slug: project.slug }, props: { project } }));
}

const { project } = Astro.props;
const { Content } = await render(project);
---

<BaseLayout title={`${project.data.title} - AAA`} description={project.data.summary}>
  <article class="section">
    <p class="eyebrow">{project.data.status} / {project.data.year}</p>
    <h1>{project.data.title}</h1>
    <p class="muted">{project.data.summary}</p>
    <TagList tags={project.data.stack} />
    <Content />
  </article>
</BaseLayout>
```

- [ ] **Step 4: Create tool index**

Create `src/pages/tools/index.astro`:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ToolCard from '../../components/cards/ToolCard.astro';
import FilterBar from '../../components/filters/FilterBar.astro';
import { getTools } from '../../lib/content';

const tools = await getTools();
const purposes = [...new Set(tools.flatMap((tool) => tool.data.purpose))];
---

<BaseLayout title="Tools - AAA">
  <section class="section">
    <p class="eyebrow">Tool Catalog</p>
    <h1>Tools</h1>
    <p class="muted">Utilities, workflows, and reusable systems.</p>
    <FilterBar label="Purposes" items={purposes} />
    <div class="grid">{tools.map((tool) => <ToolCard tool={tool} />)}</div>
  </section>
</BaseLayout>
```

- [ ] **Step 5: Create tool detail page**

Create `src/pages/tools/[slug].astro`:

```astro
---
import { getCollection, render } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';
import TagList from '../../components/content/TagList.astro';

export async function getStaticPaths() {
  const tools = await getCollection('tools');
  return tools.map((tool) => ({ params: { slug: tool.slug }, props: { tool } }));
}

const { tool } = Astro.props;
const { Content } = await render(tool);
---

<BaseLayout title={`${tool.data.title} - AAA`} description={tool.data.summary}>
  <article class="section">
    <p class="eyebrow">{tool.data.status}</p>
    <h1>{tool.data.title}</h1>
    <p class="muted">{tool.data.summary}</p>
    <TagList tags={[...tool.data.purpose, ...tool.data.platform]} />
    <Content />
  </article>
</BaseLayout>
```

- [ ] **Step 6: Create writing index**

Create `src/pages/writing/index.astro`:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import WritingCard from '../../components/cards/WritingCard.astro';
import { getPublishedWriting } from '../../lib/content';

const writing = await getPublishedWriting();
---

<BaseLayout title="Writing - AAA">
  <section class="section">
    <p class="eyebrow">Writing</p>
    <h1>Writing</h1>
    <p class="muted">Essays, build logs, tutorials, and technical notes.</p>
    <div class="grid">{writing.map((post) => <WritingCard post={post} />)}</div>
  </section>
</BaseLayout>
```

- [ ] **Step 7: Create writing detail page**

Create `src/pages/writing/[slug].astro`:

```astro
---
import { getCollection, render } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';
import TagList from '../../components/content/TagList.astro';
import { formatDate } from '../../lib/dates';

export async function getStaticPaths() {
  const writing = await getCollection('writing', ({ data }) => !data.draft);
  return writing.map((post) => ({ params: { slug: post.slug }, props: { post } }));
}

const { post } = Astro.props;
const { Content } = await render(post);
---

<BaseLayout title={`${post.data.title} - AAA`} description={post.data.description}>
  <article class="section">
    <p class="eyebrow">{formatDate(post.data.publishedAt)}</p>
    <h1>{post.data.title}</h1>
    <p class="muted">{post.data.description}</p>
    <TagList tags={post.data.tags} />
    <Content />
  </article>
</BaseLayout>
```

- [ ] **Step 8: Create notes index**

Create `src/pages/notes/index.astro`:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import TagList from '../../components/content/TagList.astro';
import { getNotes } from '../../lib/content';
import { formatDate } from '../../lib/dates';

const notes = await getNotes();
---

<BaseLayout title="Notes - AAA">
  <section class="section">
    <p class="eyebrow">Knowledge Base</p>
    <h1>Notes</h1>
    <div class="grid">
      {notes.map((note) => (
        <article class="card" id={note.slug}>
          <p class="eyebrow">{note.data.status} / {formatDate(note.data.createdAt)}</p>
          <h2>{note.data.title}</h2>
          <TagList tags={note.data.tags} />
        </article>
      ))}
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 9: Create about page**

Create `src/pages/about.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="About - AAA">
  <section class="section">
    <p class="eyebrow">About</p>
    <h1>AAA</h1>
    <p class="muted">A builder collecting projects, tools, and technical notes in one maintainable system.</p>
  </section>
</BaseLayout>
```

- [ ] **Step 10: Run build**

Run: `npm run build`

Expected: Astro builds all pages successfully.

- [ ] **Step 11: Commit public pages**

```bash
git add src/pages
git commit -m "feat: add public site pages"
```

---

### Task 8: RSS and Search Data

**Files:**
- Create: `src/pages/rss.xml.js`
- Create: `src/pages/search.json.ts`

- [ ] **Step 1: Create RSS feed**

Create `src/pages/rss.xml.js`:

```js
import rss from '@astrojs/rss';
import { getPublishedWriting } from '../lib/content';

export async function GET(context) {
  const posts = await getPublishedWriting();

  return rss({
    title: 'AAA',
    description: 'Projects, tools, writing, and notes.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: `/writing/${post.slug}/`
    }))
  });
}
```

- [ ] **Step 2: Create search JSON endpoint**

Create `src/pages/search.json.ts`:

```ts
import type { APIRoute } from 'astro';
import { getNotes, getProjects, getPublishedWriting, getTools } from '../lib/content';
import { noteToSearchRecord, projectToSearchRecord, toolToSearchRecord, writingToSearchRecord } from '../lib/search';

export const GET: APIRoute = async () => {
  const [projects, tools, writing, notes] = await Promise.all([
    getProjects(),
    getTools(),
    getPublishedWriting(),
    getNotes()
  ]);

  const records = [
    ...projects.map(projectToSearchRecord),
    ...tools.map(toolToSearchRecord),
    ...writing.map(writingToSearchRecord),
    ...notes.map(noteToSearchRecord)
  ];

  return new Response(JSON.stringify(records, null, 2), {
    headers: {
      'content-type': 'application/json; charset=utf-8'
    }
  });
};
```

- [ ] **Step 3: Run build and inspect generated assets**

Run: `npm run build`

Expected: build succeeds and `dist/rss.xml` plus `dist/search.json` exist.

- [ ] **Step 4: Commit RSS and search**

```bash
git add src/pages/rss.xml.js src/pages/search.json.ts
git commit -m "feat: add rss and search data"
```

---

### Task 9: Verification and Garbage-Collection Scripts

**Files:**
- Create: `scripts/check-content.mjs`
- Create: `scripts/check-links.mjs`
- Create: `scripts/gc-report.mjs`

- [ ] **Step 1: Create content relationship checker**

Create `scripts/check-content.mjs`:

```js
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentRoot = path.join(root, 'src', 'content');

function listSlugs(collection) {
  const dir = path.join(contentRoot, collection);
  if (!fs.existsSync(dir)) return new Set();
  return new Set(
    fs.readdirSync(dir)
      .filter((file) => /\.(md|mdx)$/.test(file))
      .map((file) => file.replace(/\.(md|mdx)$/, ''))
  );
}

function readFiles(collection) {
  const dir = path.join(contentRoot, collection);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((file) => /\.(md|mdx)$/.test(file))
    .map((file) => ({ file, text: fs.readFileSync(path.join(dir, file), 'utf8') }));
}

const projectSlugs = listSlugs('projects');
const toolSlugs = listSlugs('tools');
const writingSlugs = listSlugs('writing');
const errors = [];

for (const { file, text } of readFiles('projects')) {
  for (const match of text.matchAll(/^\s*-\s+([a-z0-9]+(?:-[a-z0-9]+)*)\s*$/gm)) {
    const slug = match[1];
    const inKnownRelation = text.includes('tools:') || text.includes('writing:');
    if (inKnownRelation && !toolSlugs.has(slug) && !writingSlugs.has(slug)) {
      errors.push(`projects/${file} references unknown related slug: ${slug}`);
    }
  }
}

for (const { file, text } of readFiles('tools')) {
  const projectMatch = text.match(/^project:\s+([a-z0-9]+(?:-[a-z0-9]+)*)\s*$/m);
  if (projectMatch && !projectSlugs.has(projectMatch[1])) {
    errors.push(`tools/${file} references unknown project: ${projectMatch[1]}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Content relationships look good.');
```

- [ ] **Step 2: Create internal link checker**

Create `scripts/check-links.mjs`:

```js
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const markdownFiles = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    if (entry.isFile() && /\.(md|mdx)$/.test(entry.name)) markdownFiles.push(fullPath);
  }
}

walk(path.join(root, 'docs'));
walk(path.join(root, 'src', 'content'));

for (const file of markdownFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const href = match[1];
    if (/^(https?:|#|mailto:)/.test(href)) continue;
    const cleanHref = href.split('#')[0];
    const target = path.resolve(path.dirname(file), cleanHref);
    if (!fs.existsSync(target)) {
      errors.push(`${path.relative(root, file)} links to missing file: ${href}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Internal documentation links look good.');
```

- [ ] **Step 3: Create GC report**

Create `scripts/gc-report.mjs`:

```js
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const sourceDirs = [path.join(root, 'src'), path.join(root, 'docs')];
const report = [];

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(fullPath));
    if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

const sourceText = sourceDirs
  .flatMap(walkFiles)
  .filter((file) => /\.(astro|ts|js|md|mdx|css)$/.test(file))
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');

for (const asset of walkFiles(publicDir)) {
  const relative = path.relative(publicDir, asset).replaceAll(path.sep, '/');
  if (!sourceText.includes(relative)) {
    report.push(`Possibly orphan asset: public/${relative}`);
  }
}

const now = Date.now();
const ninetyDays = 90 * 24 * 60 * 60 * 1000;
for (const file of walkFiles(path.join(root, 'src', 'content', 'writing'))) {
  const text = fs.readFileSync(file, 'utf8');
  if (text.includes('draft: true')) {
    const stat = fs.statSync(file);
    if (now - stat.mtimeMs > ninetyDays) {
      report.push(`Draft older than 90 days: ${path.relative(root, file)}`);
    }
  }
}

if (report.length === 0) {
  console.log('GC report is clean.');
} else {
  console.log(report.join('\n'));
}
```

- [ ] **Step 4: Run verification scripts**

Run: `npm run check`

Expected: Astro check, content relationship check, and link check pass.

Run: `npm run gc:report`

Expected: command exits with code 0 and prints either `GC report is clean.` or advisory findings.

- [ ] **Step 5: Commit verification scripts**

```bash
git add scripts package.json
git commit -m "chore: add verification and gc scripts"
```

---

### Task 10: Final Verification and Review

**Files:**
- Modify: `docs/superpowers/plans/2026-06-01-personal-blog-system.md`

- [ ] **Step 1: Run full check**

Run: `npm run check`

Expected: exits with code 0.

- [ ] **Step 2: Run production build**

Run: `npm run build`

Expected: exits with code 0 and creates `dist`.

- [ ] **Step 3: Run GC report**

Run: `npm run gc:report`

Expected: exits with code 0.

- [ ] **Step 4: Inspect git status**

Run: `git status --short`

Expected: no uncommitted files except the plan checkbox updates if execution tracking is committed at the end.

- [ ] **Step 5: Commit completed plan tracking**

```bash
git add docs/superpowers/plans/2026-06-01-personal-blog-system.md
git commit -m "docs: complete personal blog implementation plan"
```

---

## Self-Review

- Spec coverage: This plan covers static Astro scaffolding, content schemas, portfolio routes, tool catalog, writing, notes, RSS, search JSON, documentation index, architecture docs, agent harness docs, verification, and garbage-collection reporting.
- Completeness scan: No task relies on deferred details or unspecified follow-up implementation.
- Type consistency: Collection names, route names, helper names, and component prop types are consistent across tasks.
- Scope check: The plan intentionally excludes accounts, CMS, comments, analytics dashboards, newsletter backend, and embedded AI chat from the first version.
