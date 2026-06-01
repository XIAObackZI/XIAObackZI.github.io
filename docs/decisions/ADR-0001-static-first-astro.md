# ADR-0001: Static-First Astro Architecture

Date: 2026-06-01
Status: Proposed

## Context

The personal blog needs to show projects, tools, writing, notes, and documentation. Most content is authored by the site owner and can be generated at build time. The system should be easy for future agents to maintain and should avoid unnecessary backend complexity.

## Decision

Use Astro as the primary framework with Markdown/MDX content collections. Generate the site statically by default. Add islands of interactivity only where they improve filtering, search, or content navigation.

## Consequences

Benefits:

- Fast static pages.
- Simple deployment.
- Structured content with schema validation.
- Good fit for portfolio and knowledge-base content.
- Lower maintenance burden than a database-backed app.

Trade-offs:

- Dynamic features require extra design work.
- Complex authenticated workflows are out of scope for the first version.
- Search should start as a generated local index instead of a server-backed search service.

## Alternatives Considered

- Next.js App Router with MDX: more flexible for app-like features, but heavier for a mostly static personal site.
- Docs-first system such as Starlight or Fumadocs: strong documentation experience, but weaker for a personal portfolio homepage and project showcase.
