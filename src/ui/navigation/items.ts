import type { ParseKeys } from 'i18next';

export type NavigationCategory = {
  label: ParseKeys<'common'>;
  isLabelHidden: boolean;
  isCategoryHiddenOnMobile: boolean;
}

export const navigationCategories = {
  home: {
    label: 'navigation.home',
    isLabelHidden: true,
    isCategoryHiddenOnMobile: true,
  },
  hades: {
    label: 'navigation.hades.category',
    isLabelHidden: false,
    isCategoryHiddenOnMobile: false,
  },
  hades2: {
    label: 'navigation.hades2.category',
    isLabelHidden: false,
    isCategoryHiddenOnMobile: false,
  },
} as const satisfies Record<string, NavigationCategory>

type NavigationCategoryId = keyof typeof navigationCategories

export interface NavigationItem {
  label: ParseKeys<'common'>;
  path: string;
  category: NavigationCategoryId;
  isCategoryHeader: boolean;
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'navigation.home',
    path: '/',
    category: 'home',
    isCategoryHeader: true,
  }, {
    label: 'navigation.hades.companion',
    path: '/hades/companion',
    category: 'hades',
    isCategoryHeader: false,
  }, {
    label: 'navigation.hades.boonData',
    path: '/hades/boons',
    category: 'hades',
    isCategoryHeader: false,
  }, {
    label: 'navigation.hades2.companion',
    path: '/hades2/companion',
    category: 'hades2',
    isCategoryHeader: false,
  },
]