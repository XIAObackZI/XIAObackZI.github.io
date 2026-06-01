# UI Upgrade Design

Date: 2026-06-01
Status: Approved by user direction

## Goal

Upgrade the personal blog interface so it feels more polished, spacious, and memorable while preserving the static-first architecture. The UI should support English and Chinese visible copy, include tasteful effects and small easter eggs, use better scrolling treatment, and avoid redundant code or dependency bloat.

## Research Inputs

- Astro View Transitions official docs: use built-in page transitions before adding heavy animation dependencies.
- Astro component ecosystem examples: Starwind UI, Accessible Astro, and Astro Components Kit are useful references for component patterns.
- Motion libraries such as Motion One and GSAP were considered, but the first upgrade should prefer CSS and small native JavaScript to keep the site static, fast, and maintainable.

## Design Direction

The aesthetic direction is an editorial engineering cockpit:

- Confident typography and generous composition.
- Warm technical neutrals with a sharper signal color.
- Bilingual copy presented as a first-class part of the interface, not a translation afterthought.
- Motion that reveals structure: page fade, section reveal, subtle pointer halo, command-line style easter egg.
- Hidden or minimal scrollbars with keyboard and wheel scrolling preserved.

## Architecture Constraints

- Do not add a UI framework or Tailwind unless a later ADR justifies it.
- Do not add a heavy animation library for this pass.
- Keep interactivity in small Astro components or plain scripts.
- Keep shared design tokens in `src/styles/tokens.css`.
- Keep global behavior in `src/styles/global.css` and `src/components/effects/*`.
- Pages must still query content through `src/lib/content.ts`.
- Effects must respect `prefers-reduced-motion`.
- Do not bypass content schemas.

## Planned Files

- `src/components/effects/AmbientEffects.astro`: pointer halo, scroll progress, bilingual command easter egg.
- `src/components/content/LanguagePair.astro`: reusable bilingual text block.
- `src/styles/tokens.css`: expanded tokens for gradients, noise, layers, scrollbar, and motion.
- `src/styles/global.css`: hidden/minimal scrollbar, reveal utilities, richer page surfaces.
- `src/layouts/BaseLayout.astro`: ViewTransitions and global effects.
- Page files under `src/pages`: bilingual hero, richer sections, data rails, easter egg hints.
- Component cards under `src/components/cards`: more expressive metadata and hover states.
- `docs/decisions/ADR-0002-ui-upgrade-static-effects.md`: decision record for static-first effects.

## Effects Policy

Allowed:

- Astro ViewTransitions.
- CSS-only section reveals.
- Pointer halo using CSS variables and one passive pointer listener.
- Scroll progress indicator.
- Small command/easter egg triggered by typing `AAA`.
- Subtle hover transforms using `transform` and `opacity`.

Not allowed:

- Animating layout properties.
- Blocking scroll or keyboard navigation.
- Autoplaying heavy canvas scenes.
- Decorative glassmorphism.
- Gradient text.
- Side-stripe card accents.
- Effects that ignore reduced motion.

## Bilingual Policy

- Navigation can remain concise English, but primary hero and page descriptions should include Chinese.
- Use paired English and Chinese lines for major headings or ledes.
- Do not duplicate every metadata token if it reduces scan quality.
- Keep Chinese copy concise and natural.

## Acceptance Criteria

- `npm run check`, `npm run build`, and `npm run gc:report` pass.
- Playwright desktop and mobile previews have no console errors.
- Home page includes English and Chinese hero copy.
- Scrollbar treatment is visually refined and scrolling remains available.
- At least one easter egg exists and does not block normal use.
- Effects respect reduced motion.
- No heavy animation or UI dependency is added.
- No unused components, generated scratch files, or orphan assets remain.
