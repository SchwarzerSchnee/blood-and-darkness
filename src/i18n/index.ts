import i18n, { type Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';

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

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: Object.keys(resources.en ?? {}),
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;