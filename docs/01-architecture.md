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
