import { NavLink } from 'react-router'
import { navigationItems } from '../navigation/items'

export function MobileHome() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}