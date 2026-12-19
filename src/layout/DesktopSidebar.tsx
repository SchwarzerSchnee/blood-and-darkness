import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next';

import { navigationItems } from '../navigation/items'

export function DesktopSidebar() {
  const { t } = useTranslation('common');

  return (
    <nav aria-label={t('navigation.aria-label')}>
      {navigationItems.map((item) => (
        <NavLink key={item.path} to={item.path}>
          {t(item.label)}
        </NavLink>
      ))}
    </nav>
  )
}