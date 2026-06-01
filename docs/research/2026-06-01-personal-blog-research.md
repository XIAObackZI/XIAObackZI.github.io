# Personal Blog Research

Date: 2026-06-01

## Index

- [Sources](#sources)
- [Findings](#findings)
- [Implications](#implications)

## Sources

- Astro Content Collections: https://docs.astro.build/en/guides/content-collections/
- Astro RSS: https://docs.astro.build/en/guides/rss/
- Next.js MDX: https://nextjs.org/docs/app/guides/mdx

## Findings

- Personal developer sites work best when the home page quickly exposes identity, selected projects, selected tools, and current writing.
- Long-lived blogs benefit from structured content collections instead of ad hoc Markdown folders.
- Project and tool catalogs should be treated as content databases with metadata, not as manually duplicated cards.
- Static generation is a good default for personal sites because it reduces hosting complexity and improves performance.
- MDX is useful for rich long-form pages, but it should not become a place for layout-specific hacks.
- Search, RSS, sitemap, and documentation index pages increase long-term usefulness.

## Implications

- Use Astro content collections for projects, tools, writing, and notes.
- Add schema validation early.
- Keep public content and repository documentation separate but cross-linked.
- Define an agent harness before implementation so future development remains consistent.
- Make garbage collection explicit: stale drafts, orphan assets, dead components, duplicate tags, and broken links should be reviewed regularly.
