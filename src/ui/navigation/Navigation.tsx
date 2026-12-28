import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'

import { navigationItems } from './items'
import './Navigation.css'

export function Navigation() {
  const { t: tCommon } = useTranslation('common')

  return (
    <nav className='greek-column' aria-label={tCommon('navigation.ariaLabel')}>
      <div className='greek-column__capital'>
        {/* Branding */}
      </div>

      <div className='greek-column__shaft'>
        <div className='greek-column__navigation'>
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className='greek-column__link'
            >
              {tCommon(item.label)}
            </NavLink>
          ))}
        </div>
      </div>

      <div className='greek-column__base'>
        {/* Ornament */}
      </div>
    </nav>
  )
}