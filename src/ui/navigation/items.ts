import type { ParseKeys } from 'i18next';

export interface NavigationItem {
  label: ParseKeys<'common'>;
  path: string;
}

export const navigationItems: NavigationItem[] = [
  { label: 'navigation.home', path: '/' },
  { label: 'navigation.hades', path: '/hades/companion' },
  { label: 'navigation.hades2', path: '/hades2/companion' },
];