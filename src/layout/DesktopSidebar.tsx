import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next';

import { navigationItems } from '../navigation/items'

export function DesktopSidebar() {
  const { t: translate } = useTranslation('common');

  return (
    <nav aria-label={translate('navigation.ariaLabel')}>
      {navigationItems.map((item) => (
        <NavLink key={item.path} to={item.path}>
          {translate(item.label)}
        </NavLink>
      ))}
    </nav>
  )
}