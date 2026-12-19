import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next';

import { navigationItems } from '../navigation/items'

export function MobileHome() {
  const { t: tCommon } = useTranslation('common');

  return (
    <nav aria-label={tCommon('navigation.ariaLabel')}>
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path}>
              {tCommon(item.label)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}