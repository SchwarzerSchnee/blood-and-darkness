import 'i18next';

import type common from './locales/en/common.json';
import type hades from './locales/en/hades.json';
//import type campaigns from './locales/en/campaigns.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';

    resources: {
      common: typeof common;
      hades: typeof hades;
      //campaigns: typeof campaigns;
    };
  }
}