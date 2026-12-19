import i18n, { type Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const translationFiles = import.meta.glob<Resource[string][string]>(
  './locales/*/*.json',
  {
    eager: true,
    import: 'default',
  },
);

const resources: Resource = {};

for (const [path, translations] of Object.entries(translationFiles)) {
  const match = path.match(/^\.\/locales\/([^/]+)\/([^/]+)\.json$/);

  if (!match) {
    continue;
  }

  const [, locale, filename] = match;
  const namespace = filename.replace(/\.json$/, '');

  resources[locale] ??= {};
  resources[locale][namespace] = translations;
}

const isTest = import.meta.env.MODE === 'test';

export const i18nReady = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: isTest ? 'en' : undefined,
    fallbackLng: 'en',
    supportedLngs: ['en', 'de'],
    defaultNS: 'common',
    ns: Object.keys(resources.en ?? {}),
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;