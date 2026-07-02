# Browser Language Toggle Design

## Goal

Add a bilingual interface control for Chinese and English. The site defaults to Chinese, switches to English automatically only when the browser language is clearly English, and preserves explicit user choice across pages.

## Scope

- Support only `zh` and `en`.
- Do not use IP lookup, geolocation, external APIs, or server-side language detection.
- Do not create localized routes.
- Keep the Astro site static-first and compatible with `ClientRouter`.
- Preserve accessibility, keyboard navigation, reduced-motion behavior, and no-horizontal-overflow mobile layouts.

## Behavior

1. On first load, read the stored locale from `localStorage`.
2. If stored locale is `zh` or `en`, use it.
3. If there is no valid stored locale, inspect `navigator.languages` and `navigator.language`.
4. If the first supported browser language starts with `en`, use English.
5. In all other cases, use Chinese.
6. Clicking the header language control sets `data-locale` on `<html>`, updates `<html lang>`, updates button pressed states, and persists the choice.
7. On Astro client-side navigation, re-apply the stored or resolved locale and refresh button states.

## UI

- Add a compact segmented control to the header with `中文` and `EN`.
- Use real buttons, `aria-pressed`, and an accessible group label.
- Hide inactive localized content with `html[data-locale="zh"] [data-lang="en"]` and `html[data-locale="en"] [data-lang="zh"]`.
- Bilingual components render paired headings and body text only when both language values exist; untranslated content remains visible in both modes.

## Testing

- Add a pure locale resolver module and a Node check script.
- Verify stored locale wins.
- Verify English browser language resolves to `en`.
- Verify Chinese and unsupported browser languages resolve to `zh`.
- Verify invalid stored values fall back to browser/default logic.
- Verify `applyLocale` sets `data-locale` and the correct HTML `lang` value.

## Documentation

- Link this spec from `docs/00-index.md`.
- Add the locale check command to README verification if it is included in `npm run check`.
