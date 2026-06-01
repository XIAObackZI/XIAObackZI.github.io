# Personal Blog System Design

Date: 2026-06-01
Status: Draft for user review
Owner: AAA

## 0. Index

- [1. Goal](#1-goal)
- [2. Research Inputs](#2-research-inputs)
- [3. Product Direction](#3-product-direction)
- [4. Information Architecture](#4-information-architecture)
- [5. Technical Architecture](#5-technical-architecture)
- [6. Content Model](#6-content-model)
- [7. Documentation System](#7-documentation-system)
- [8. Agent Harness](#8-agent-harness)
- [9. Garbage Collection](#9-garbage-collection)
- [10. Verification](#10-verification)
- [11. Out of Scope](#11-out-of-scope)
- [12. Open Decisions](#12-open-decisions)

## 1. Goal

Build a personal blog system that works as both a portfolio and a long-lived knowledge base. The site should present created projects and tools clearly, while keeping writing, notes, documentation, and operational rules structured enough for future agents or humans to maintain.

The system must not be only a visual blog page. It should include:

- A navigable public website.
- Structured project and tool catalogs.
- A searchable writing/knowledge layer.
- Documentation with an index-first layout.
- Architecture constraints for future development.
- A repeatable agent workflow for research, implementation, verification, and cleanup.

## 2. Research Inputs

The design is informed by current static-site and personal portfolio patterns:

- Astro Content Collections: structured content collections with schemas, type safety, and validated Markdown/MDX content.
  - Source: https://docs.astro.build/en/guides/content-collections/
- Astro RSS guide: RSS output for blog-like content and subscriptions.
  - Source: https://docs.astro.build/en/guides/rss/
- Next.js MDX guide: useful alternative when the site needs deeper React integration, server-side features, or app-level routing.
  - Source: https://nextjs.org/docs/app/guides/mdx
- Developer portfolio/blog market pattern: home page as a compact portfolio, project pages as evidence, blog/notes as long-term credibility, and docs/search as retention tools.

These sources support a static-first architecture: local content files, structured schemas, fast builds, simple deployment, and optional islands of interactivity.

## 3. Product Direction

Use a hybrid direction:

- Portfolio shell: the first screen should quickly answer who the owner is, what they build, and which projects/tools matter most.
- Knowledge-base core: internal content should behave like a small docs system with tags, series, indexes, references, and search.

Primary audiences:

- Visitors evaluating the owner's work.
- The owner returning to old notes, tools, and project decisions.
- Future agents maintaining the site under explicit rules.

Success criteria:

- A new project or tool can be added by creating one content file with validated metadata.
- The site can be built statically without a database.
- Important content is discoverable through navigation, tags, and search.
- Project documentation and development rules are visible from the repository root.
- Cleanup rules prevent stale drafts, orphan assets, and undocumented architecture changes.

## 4. Information Architecture

Public routes:

- `/`: home page with identity, selected projects, selected tools, recent writing, and contact links.
- `/projects`: project catalog with filters for status, type, technology, and year.
- `/projects/[slug]`: project detail page with problem, solution, stack, screenshots, links, milestones, and related writing.
- `/tools`: tool catalog with filters for purpose, platform, status, and input/output style.
- `/tools/[slug]`: tool detail page with use case, usage notes, dependencies, examples, and related projects.
- `/writing`: essays, technical posts, build logs, and longer notes.
- `/writing/[slug]`: article detail page.
- `/notes`: shorter evergreen notes and research fragments.
- `/about`: personal introduction, interests, contact, and selected links.
- `/rss.xml`: feed for published writing.
- `/sitemap.xml`: sitemap for indexing.

Repository documentation routes/files:

- `README.md`: repository entry point and maintenance index.
- `docs/00-index.md`: full documentation index.
- `docs/01-architecture.md`: architecture and module boundaries.
- `docs/02-content-model.md`: content schema and frontmatter rules.
- `docs/03-agent-harness.md`: required workflow for agents.
- `docs/04-garbage-collection.md`: cleanup rules.
- `docs/decisions/`: architecture decision records.
- `docs/research/`: research notes and external references.

## 5. Technical Architecture

Recommended stack:

- Framework: Astro.
- Content: Markdown/MDX with Astro Content Collections.
- Styling: CSS modules or scoped Astro styles, with a small token file for color, spacing, type, and elevation.
- Interactivity: Astro islands only where needed, using React or vanilla components for search/filtering.
- Search: static local search index generated at build time.
- Deployment: static hosting such as Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

Default architecture constraints:

- Static-first. Do not add a database unless a feature clearly requires it.
- Schema-first content. Projects, tools, posts, and notes must pass collection schema validation.
- Content and presentation remain separate. Pages render content collections; content files do not embed layout-specific hacks.
- Prefer build-time derivation over runtime fetching.
- Keep components small and route-focused. Shared components belong in `src/components`, route-specific components stay near their page.
- Avoid adding global state unless there is a real cross-page interactive requirement.
- Every new top-level feature must update documentation and verification steps.

Proposed source layout:

```text
src/
  content/
    projects/
    tools/
    writing/
    notes/
  components/
    layout/
    navigation/
    content/
    cards/
    filters/
  pages/
    index.astro
    projects/
    tools/
    writing/
    notes/
    about.astro
  styles/
    tokens.css
    global.css
  lib/
    content.ts
    search.ts
    dates.ts
public/
  images/
    projects/
    tools/
docs/
  decisions/
  research/
```

## 6. Content Model

Projects:

- `title`: required string.
- `summary`: required short string.
- `status`: `active`, `paused`, `archived`, or `experimental`.
- `type`: `app`, `website`, `automation`, `library`, `research`, or `other`.
- `stack`: string array.
- `year`: number.
- `featured`: boolean.
- `repoUrl`: optional URL.
- `demoUrl`: optional URL.
- `cover`: optional image path.
- `tools`: related tool slugs.
- `writing`: related writing slugs.

Tools:

- `title`: required string.
- `summary`: required short string.
- `status`: `active`, `experimental`, `deprecated`, or `internal`.
- `purpose`: string array.
- `input`: optional string.
- `output`: optional string.
- `platform`: string array.
- `project`: optional project slug.
- `featured`: boolean.

Writing:

- `title`: required string.
- `description`: required string.
- `publishedAt`: required date.
- `updatedAt`: optional date.
- `draft`: boolean.
- `tags`: string array.
- `series`: optional string.
- `references`: optional URL array.

Notes:

- `title`: required string.
- `createdAt`: required date.
- `updatedAt`: optional date.
- `tags`: string array.
- `source`: optional URL array.
- `status`: `seed`, `growing`, or `evergreen`.

Naming rules:

- Slugs use lowercase kebab-case.
- Images use the same slug prefix as the content item when possible.
- Drafts must not appear in production indexes.
- Deprecated tools and archived projects remain visible only when they contain useful history.

## 7. Documentation System

All documentation should be index-first. A maintainer should be able to open `README.md` or `docs/00-index.md` and find the correct file without guessing.

Required docs:

- `README.md`
  - Project purpose.
  - Quick start commands.
  - Documentation index.
  - Verification commands.
  - Maintenance checklist.
- `docs/00-index.md`
  - Human-readable table of all docs.
  - Links grouped by architecture, content, development, operations, research, and decisions.
- `docs/01-architecture.md`
  - Stack.
  - Directory responsibilities.
  - Allowed dependencies.
  - Data flow.
  - Boundaries for pages, components, and content helpers.
- `docs/02-content-model.md`
  - Frontmatter schema.
  - Examples.
  - Tagging rules.
  - Draft and archive policy.
- `docs/03-agent-harness.md`
  - Required agent workflow.
  - Research rules.
  - Planning rules.
  - Implementation rules.
  - Verification rules.
  - Documentation update rules.
- `docs/04-garbage-collection.md`
  - Orphan file cleanup.
  - Dead component cleanup.
  - Stale draft review.
  - Duplicate tag cleanup.
  - Broken link cleanup.
- `docs/decisions/ADR-0001-static-first-astro.md`
  - Decision to use Astro and static content collections.
- `docs/research/2026-06-01-personal-blog-research.md`
  - Links and summarized research inputs.

## 8. Agent Harness

Every agent working in this repository must follow this workflow:

1. Research
   - Read `README.md`, `docs/00-index.md`, and the most relevant architecture/content docs.
   - Search existing files before adding new structures.
   - Use network research for framework behavior, security-sensitive claims, accessibility rules, deployment rules, or current package guidance.

2. Spec
   - For substantial changes, write or update a spec before implementation.
   - A spec must include goal, scope, architecture impact, content impact, validation, and cleanup.

3. Plan
   - Create an ordered implementation plan.
   - Each step should have an observable result.

4. Implement
   - Keep changes scoped.
   - Use existing patterns first.
   - Do not introduce a dependency without documenting why it is needed.
   - Update docs in the same change when behavior or architecture changes.

5. Verify
   - Run the relevant commands.
   - At minimum after implementation: install check, lint/typecheck if available, build, and link/content validation.

6. Garbage collect
   - Remove unused files created during the work.
   - Check for orphan assets, duplicated tags, stale drafts, and dead components.

7. Log
   - Update changelog or ADR when the change affects architecture, public behavior, or maintenance rules.

Agent constraints:

- Do not bypass content schemas.
- Do not add hidden runtime dependencies.
- Do not silently change route semantics.
- Do not leave placeholder docs.
- Do not keep generated scratch files unless documented.

## 9. Garbage Collection

Garbage collection is a first-class maintenance activity, not an afterthought.

Run GC after feature work and before major releases:

- Content GC
  - Find drafts older than 90 days and mark them for review.
  - Merge duplicate tags.
  - Remove empty sections.
  - Ensure archived projects explain why they remain visible.

- Asset GC
  - Find images not referenced by content or pages.
  - Remove unused screenshots, temporary exports, and generated drafts.
  - Prefer descriptive asset names tied to content slugs.

- Code GC
  - Remove unused components.
  - Remove dead CSS classes.
  - Remove unused dependencies.
  - Keep helper functions small and referenced.

- Documentation GC
  - Remove stale instructions.
  - Update command examples after package or script changes.
  - Check docs index links.

Suggested future scripts:

- `npm run check:content`
- `npm run check:links`
- `npm run check:orphans`
- `npm run gc:report`

## 10. Verification

The final project should define these commands:

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run check
npm run check:content
npm run check:links
```

Before implementation exists, these are target commands. During implementation, the package scripts should be created so future agents have a stable verification contract.

Acceptance checks:

- Home page renders selected projects, tools, and recent writing.
- Projects, tools, writing, and notes are generated from content collections.
- Invalid frontmatter fails validation.
- Draft writing does not appear in production lists.
- RSS and sitemap are generated.
- Documentation index links to every required governance document.
- GC rules are documented and at least partially scriptable.

## 11. Out of Scope

The first version should not include:

- User accounts.
- CMS admin panel.
- Database-backed comments.
- Newsletter backend.
- E-commerce or payment flow.
- Complex analytics dashboard.
- AI chat interface embedded in the public site.

These can be added later through ADRs if the site grows beyond static content needs.

## 12. Open Decisions

The recommended decisions are:

- Use Astro as the framework.
- Use Markdown/MDX content collections.
- Use static generated pages.
- Use local static search first.
- Use index-first documentation.
- Use the agent harness in this document as the operating policy.

The user has approved the general direction. Before implementation planning, the user should review this written spec and request any changes.
