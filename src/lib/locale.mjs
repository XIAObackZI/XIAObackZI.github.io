import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  SUPPORTED_LOCALES
} from '../config/locales.mjs';

export { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, SUPPORTED_LOCALES };

export const SUPPORTED_LOCALE_CODES = SUPPORTED_LOCALES.map((locale) => locale.code);

const LOCALES_BY_CODE = new Map(SUPPORTED_LOCALES.map((locale) => [locale.code, locale]));

function cleanLocale(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function escapeCssAttribute(value) {
  return String(value).replaceAll('\\', '\\\\').replaceAll('"', '\\"');
}

/**
 * @param {unknown} value
 * @returns {string | null}
 */
export function normalizeLocale(value) {
  const normalized = cleanLocale(value);
  if (!normalized) return null;

  for (const locale of SUPPORTED_LOCALES) {
    if (normalized === locale.code || normalized.startsWith(`${locale.code}-`)) {
      return locale.code;
    }

    if (locale.aliases?.some((alias) => cleanLocale(alias) === normalized)) {
      return locale.code;
    }
  }

  return null;
}

/**
 * @param {unknown} value
 * @returns {(typeof SUPPORTED_LOCALES)[number] | null}
 */
export function getLocaleConfig(value) {
  const locale = normalizeLocale(value);
  return locale ? LOCALES_BY_CODE.get(locale) ?? null : null;
}

/**
 * @param {unknown} value
 * @returns {number}
 */
export function getLocaleIndex(value) {
  const locale = normalizeLocale(value) ?? DEFAULT_LOCALE;
  const index = SUPPORTED_LOCALES.findIndex((item) => item.code === locale);
  return index >= 0 ? index : 0;
}

export function getDefaultLocaleConfig() {
  return getLocaleConfig(DEFAULT_LOCALE) ?? SUPPORTED_LOCALES[0];
}

/**
 * @param {{
 *   stored?: string | null;
 *   navigatorLanguages?: readonly string[];
 *   navigatorLanguage?: string;
 * }} [options]
 * @returns {string}
 */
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

/**
 * @param {{ dataset: { locale?: string }; setAttribute(name: string, value: string): void }} root
 * @param {unknown} locale
 * @returns {void}
 */
export function applyLocale(root, locale) {
  const localeConfig = getLocaleConfig(locale) ?? getDefaultLocaleConfig();
  root.dataset.locale = localeConfig.code;
  root.setAttribute('lang', localeConfig.htmlLang);
  root.style?.setProperty('--active-locale-index', String(getLocaleIndex(localeConfig.code)));
}

export function createLocaleVisibilityCss() {
  const activeSelectors = SUPPORTED_LOCALES.map((locale) => {
    const code = escapeCssAttribute(locale.code);
    return `html[data-locale="${code}"] [data-lang="${code}"]`;
  }).join(',\n');

  return `
[data-lang] {
  display: revert;
}

html[data-locale] [data-lang] {
  display: none !important;
}

${activeSelectors} {
  display: revert !important;
}

html.locale-is-switching ${activeSelectors} {
  animation: locale-copy-in var(--duration-base, 220ms) var(--ease-out, ease) both;
}

@keyframes locale-copy-in {
  from {
    filter: blur(3px);
    opacity: 0;
    transform: translate3d(0, 0.35rem, 0);
  }

  to {
    filter: blur(0);
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  html.locale-is-switching [data-lang] {
    animation: none !important;
  }
}
`;
}
