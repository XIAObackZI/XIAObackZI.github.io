export const LOCALE_STORAGE_KEY = 'aaa-locale';
export const DEFAULT_LOCALE = 'zh';

export const SUPPORTED_LOCALES = [
  {
    code: 'zh',
    htmlLang: 'zh-Hans',
    label: '中文',
    switchLabel: '中文',
    ariaLabel: '切换到中文',
    aliases: ['zh-hans', 'zh-cn', 'zh-sg']
  },
  {
    code: 'en',
    htmlLang: 'en',
    label: 'English',
    switchLabel: 'EN',
    ariaLabel: 'Switch to English',
    aliases: ['en-us', 'en-gb', 'en-ca', 'en-au']
  }
];
