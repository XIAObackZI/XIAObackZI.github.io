# Browser Language Toggle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add static-first Chinese/English language detection and switching based on browser language and user choice.

**Architecture:** A pure `src/lib/locale.mjs` module owns locale resolution and DOM application. A small Astro controller installs browser event handling, while CSS and `data-lang` attributes control visibility. Header buttons are the only user-facing controls.

**Tech Stack:** Astro, plain JavaScript ESM, Node check scripts, CSS data attributes.

---

### Task 1: Locale Resolver Test

**Files:**
- Create: `scripts/check-locale.mjs`
- Modify: `package.json`

- [ ] **Step 1: Write the failing check script**

```js
import assert from 'node:assert/strict';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  applyLocale,
  normalizeLocale,
  resolveInitialLocale
} from '../src/lib/locale.mjs';

assert.equal(DEFAULT_LOCALE, 'zh');
assert.equal(LOCALE_STORAGE_KEY, 'aaa-locale');
assert.equal(normalizeLocale('en-US'), 'en');
assert.equal(normalizeLocale('zh-Hans'), 'zh');
assert.equal(normalizeLocale('fr-FR'), null);

assert.equal(resolveInitialLocale({ stored: 'en', navigatorLanguages: ['zh-CN'] }), 'en');
assert.equal(resolveInitialLocale({ stored: 'bad', navigatorLanguages: ['en-US'] }), 'en');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguages: ['zh-CN'] }), 'zh');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguages: ['fr-FR'] }), 'zh');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguage: 'en-GB' }), 'en');

const root = {
  dataset: {},
  attributes: {},
  setAttribute(name, value) {
    this.attributes[name] = value;
  }
};

applyLocale(root, 'en');
assert.equal(root.dataset.locale, 'en');
assert.equal(root.attributes.lang, 'en');

applyLocale(root, 'zh');
assert.equal(root.dataset.locale, 'zh');
assert.equal(root.attributes.lang, 'zh-Hans');

console.log('Locale behavior looks good.');
```

- [ ] **Step 2: Add `check:locale` to `package.json` and include it in `check`**

```json
"check": "astro check && npm run check:content && npm run check:links && npm run check:locale",
"check:locale": "node scripts/check-locale.mjs"
```

- [ ] **Step 3: Run red check**

Run: `npm run check:locale`

Expected: fails because `src/lib/locale.mjs` does not exist.

### Task 2: Locale Resolver Module

**Files:**
- Create: `src/lib/locale.mjs`

- [ ] **Step 1: Implement the minimal resolver**

```js
export const DEFAULT_LOCALE = 'zh';
export const LOCALE_STORAGE_KEY = 'aaa-locale';

export function normalizeLocale(value) {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  if (normalized === 'zh' || normalized.startsWith('zh-')) return 'zh';
  return null;
}

export function resolveInitialLocale({ stored, navigatorLanguages = [], navigatorLanguage = '' } = {}) {
  const storedLocale = normalizeLocale(stored);
  if (storedLocale) return storedLocale;

  const languages = Array.isArray(navigatorLanguages) ? navigatorLanguages : [];
  for (const language of languages) {
    const locale = normalizeLocale(language);
    if (locale) return locale;
  }

  return normalizeLocale(navigatorLanguage) ?? DEFAULT_LOCALE;
}

export function applyLocale(root, locale) {
  const safeLocale = normalizeLocale(locale) ?? DEFAULT_LOCALE;
  root.dataset.locale = safeLocale;
  root.setAttribute('lang', safeLocale === 'zh' ? 'zh-Hans' : 'en');
}
```

- [ ] **Step 2: Run green check**

Run: `npm run check:locale`

Expected: `Locale behavior looks good.`

### Task 3: Browser Controller and Header Control

**Files:**
- Create: `src/components/effects/LocaleController.astro`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/components/navigation/SiteHeader.astro`
- Modify: `src/styles/global.css`

- [ ] **Step 1: Create the controller**

The controller imports locale functions, reads `localStorage`, falls back to browser language, delegates clicks from `[data-locale-option]`, updates `aria-pressed`, and listens for `astro:page-load`.

- [ ] **Step 2: Mount controller before the page shell**

Import `LocaleController` in `BaseLayout.astro`, set `<html lang="zh-Hans" data-locale="zh">`, and render `<LocaleController />` before `<SiteHeader />`.

- [ ] **Step 3: Add header buttons**

Add a `language-switch` group with two buttons: `中文` and `EN`, each with `data-locale-option`.

- [ ] **Step 4: Add global language visibility CSS**

Add rules that hide inactive `[data-lang]` content and preserve reduced-motion behavior.

### Task 4: Bilingual Markup

**Files:**
- Modify: `src/components/content/LanguagePair.astro`
- Modify: `src/components/navigation/SiteHeader.astro`
- Modify: `src/components/navigation/SiteFooter.astro`
- Modify: `src/pages/index.astro`
- Modify: listing pages as needed

- [ ] **Step 1: Make `LanguagePair` render paired headings**

Render English and Chinese headings with matching levels when `titleZh` exists, using `data-lang`.

- [ ] **Step 2: Add `data-lang` pairs to UI labels**

Add pairs for navigation, footer copy, hero console hint, section headings, and primary links.

### Task 5: Verification

**Files:**
- Modify: `README.md`
- Modify: `docs/00-index.md`

- [ ] **Step 1: Update docs**

Link the spec and mention `check:locale` under verification.

- [ ] **Step 2: Run full verification**

Run:

```bash
npm run check
npm run build
npm run gc:report
```

Expected: all exit 0.

- [ ] **Step 3: Browser verify**

Open local preview and verify:

- default `data-locale="zh"` for non-English browser or no stored value
- English browser simulation resolves to `en`
- buttons toggle `data-locale` and `aria-pressed`
- Astro navigation preserves selected locale
- mobile viewport has no horizontal overflow
