# ADR-0002: Static-First UI Effects

Date: 2026-06-01
Status: Accepted

## Context

The site needs a more polished and memorable interface with bilingual copy, tasteful effects, better scrollbar treatment, and small easter eggs. The existing architecture is static-first Astro with local content collections and a small CSS token system.

## Decision

Use Astro ViewTransitions, CSS, and small native browser scripts for the UI upgrade. Do not add a heavy animation library or UI framework in this pass. Use external component libraries as references for accessible component structure rather than as direct dependencies.

## Consequences

Benefits:

- Keeps the project fast and easy to deploy.
- Preserves the current architecture.
- Avoids dependency bloat.
- Makes effects easier to audit for accessibility and reduced motion.

Trade-offs:

- Complex animation timelines are intentionally out of scope.
- Components remain custom rather than imported from a library.
- Future richer interactions may require a separate ADR and dependency review.
