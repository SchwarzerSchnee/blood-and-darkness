import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next';

import { navigationItems } from '../navigation/items'

export function MobileHome() {
  const { t } = useTranslation('common');

  return (
    <nav aria-label={t('navigation.aria-label')}>
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path}>
              {t(item.label)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}