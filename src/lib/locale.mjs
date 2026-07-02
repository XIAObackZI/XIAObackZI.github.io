export const DEFAULT_LOCALE = 'zh';
export const LOCALE_STORAGE_KEY = 'aaa-locale';

/**
 * @param {unknown} value
 * @returns {'zh' | 'en' | null}
 */
export function normalizeLocale(value) {
  if (typeof value !== 'string') return null;

  const normalized = value.trim().toLowerCase();
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  if (normalized === 'zh' || normalized.startsWith('zh-')) return 'zh';

  return null;
}

/**
 * @param {{
 *   stored?: string | null;
 *   navigatorLanguages?: readonly string[];
 *   navigatorLanguage?: string;
 * }} [options]
 * @returns {'zh' | 'en'}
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
  const safeLocale = normalizeLocale(locale) ?? DEFAULT_LOCALE;
  root.dataset.locale = safeLocale;
  root.setAttribute('lang', safeLocale === 'zh' ? 'zh-Hans' : 'en');
}
