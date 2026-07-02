# Personal Blog

Static-first personal blog, project portfolio, tool catalog, and knowledge base.

## Index

- [Architecture](docs/01-architecture.md)
- [Content Model](docs/02-content-model.md)
- [Agent Harness](docs/03-agent-harness.md)
- [Garbage Collection](docs/04-garbage-collection.md)
- [Documentation Index](docs/00-index.md)
- [Initial System Design](docs/superpowers/specs/2026-06-01-personal-blog-system-design.md)
- [Product Context](PRODUCT.md)
- [Design Context](DESIGN.md)

## Quick Start

```bash
npm install
npm run dev
```

## Verification

```bash
npm run check
npm run check:locale
npm run build
npm run gc:report
```

## Maintenance Contract

Every substantial change must read the documentation index, preserve content schemas, run verification, and update docs when architecture or behavior changes.
