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
