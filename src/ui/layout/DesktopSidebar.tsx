import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next';

import { navigationItems } from '../navigation/items'

export function DesktopSidebar() {
  const { t: tCommon } = useTranslation('common');

  return (
    <nav aria-label={tCommon('navigation.ariaLabel')}>
      {navigationItems.map((item) => (
        <NavLink key={item.path} to={item.path}>
          {tCommon(item.label)}
        </NavLink>
      ))}
    </nav>
  )
}