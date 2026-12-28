import { Fragment } from 'react'
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'

import { useIsMobile } from '../hooks/useIsMobile'

import { navigationCategories, navigationItems, type NavigationCategory, type NavigationItem } from './items'
import './Navigation.css'

export function Navigation() {
  const { t: tCommon } = useTranslation('common')
  const isMobile = useIsMobile()

  const categoriesWithItems = Object.entries(navigationCategories).map(([id, category]) => {
    const categoryItems = navigationItems.filter((item) => item.category === id)
    return {
      id,
      ...category,
      items: categoryItems,
    }
  })

  function renderItem(item: NavigationItem) {
    if (item.isCategoryHeader) {
      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className='greek-column__link'
        >
          <strong>{tCommon(item.label)}</strong>
        </NavLink>
      )
    }
    else {
      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className='greek-column__link'
        >
          {tCommon(item.label)}
        </NavLink>
      )
    }
  }

  function renderCategory(category: NavigationCategory, items: NavigationItem[]) {
    if (isMobile && category.isCategoryHiddenOnMobile) return null;

    //TODO styling for category label
    return (
      <>
        {category.isLabelHidden === false && <strong>{tCommon(category.label)}</strong>}
        {items.map((item) => renderItem(item))}
      </>
    )
  }

  return (
    <nav className='greek-column' aria-label={tCommon('navigation.ariaLabel')}>
      <div className='greek-column__capital'>
        {/* Branding */}
      </div>

      <div className='greek-column__shaft'>
        <div className='greek-column__navigation'>
          {categoriesWithItems.map((category) => 
            <Fragment key={category.id}>
              {renderCategory(category, category.items)}
            </Fragment>
          )}
        </div>
      </div>

      <div className='greek-column__base'>
        {/* Ornament */}
      </div>
    </nav>
  )
}