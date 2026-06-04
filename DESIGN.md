# Design Context

## Direction

Editorial engineering cockpit. The interface should feel like a precise technical desk: warm materials, sharp rules, live signals, bilingual labels, and controlled motion.

## Color

- Strategy: full palette with restrained surface usage.
- Base: tinted warm canvas and raised surfaces.
- Primary signal: rust red for decisive actions and metadata.
- Secondary signal: cool cyan for focus, selection, and ambient motion.
- Neutrals must be OKLCH-tinted, not pure black or pure white.

## Typography

- Use locally available system families for stability.
- Serif headings can carry identity, but the layout must avoid generic magazine tropes.
- Mono is reserved for metadata, signals, and command-style UI.
- Letter spacing is always 0.
- Body measure should stay around 65 to 75 characters.

## Layout

- Prefer asymmetric grids and split sections.
- Cards are allowed only for repeated content items.
- Avoid nested cards.
- Use visible rules, rails, and metadata bands to create structure.
- Mobile layouts must stack cleanly without horizontal overflow.

## Motion

- Use Astro view transitions, CSS transitions, and small native scripts.
- Animate transform and opacity, not layout dimensions.
- Respect `prefers-reduced-motion`.
- Include one non-blocking easter egg triggered by typing `AAA`.

## Components

- Navigation remains explicit and text-based.
- Bilingual copy uses paired English and Chinese blocks.
- Ambient effects belong in `src/components/effects`.
- Visual tokens belong in `src/styles/tokens.css`.
