import assert from 'node:assert/strict';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  SUPPORTED_LOCALE_CODES,
  createLocaleVisibilityCss,
  applyLocale,
  getLocaleConfig,
  getLocaleIndex,
  normalizeLocale,
  resolveInitialLocale
} from '../src/lib/locale.mjs';

assert.equal(DEFAULT_LOCALE, 'zh');
assert.equal(LOCALE_STORAGE_KEY, 'aaa-locale');
assert.deepEqual(SUPPORTED_LOCALE_CODES, ['zh', 'en']);
assert.equal(getLocaleConfig('zh')?.htmlLang, 'zh-Hans');
assert.equal(getLocaleConfig('en-US')?.code, 'en');
assert.equal(getLocaleIndex('zh'), 0);
assert.equal(getLocaleIndex('en'), 1);
assert.equal(getLocaleIndex('invalid'), 0);
assert.equal(normalizeLocale('en-US'), 'en');
assert.equal(normalizeLocale('zh-Hans'), 'zh');
assert.equal(normalizeLocale('fr-FR'), null);
assert.equal(normalizeLocale(''), null);
assert.equal(normalizeLocale(null), null);

assert.equal(resolveInitialLocale({ stored: 'en', navigatorLanguages: ['zh-CN'] }), 'en');
assert.equal(resolveInitialLocale({ stored: 'bad', navigatorLanguages: ['en-US'] }), 'en');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguages: ['zh-CN'] }), 'zh');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguages: ['fr-FR'] }), 'zh');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguage: 'en-GB' }), 'en');
assert.equal(resolveInitialLocale({ stored: null, navigatorLanguages: [] }), 'zh');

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

applyLocale(root, 'invalid');
assert.equal(root.dataset.locale, 'zh');
assert.equal(root.attributes.lang, 'zh-Hans');

const visibilityCss = createLocaleVisibilityCss();
assert.match(visibilityCss, /html\[data-locale="zh"\] \[data-lang="zh"\]/);
assert.match(visibilityCss, /html\[data-locale="en"\] \[data-lang="en"\]/);
assert.doesNotMatch(visibilityCss, /html\[data-locale="zh"\] \[data-lang="en"\],\s*html\[data-locale="en"\] \[data-lang="zh"\]/);

console.log('Locale behavior looks good.');
