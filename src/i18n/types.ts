import 'i18next';

import type common from './locales/en/common.json';
//import type characters from './locales/en/characters.json';
//import type campaigns from './locales/en/campaigns.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';

    resources: {
      common: typeof common;
      //characters: typeof characters;
      //campaigns: typeof campaigns;
    };
  }
}