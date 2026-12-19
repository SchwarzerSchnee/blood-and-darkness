import { NavLink } from 'react-router'
import { navigationItems } from '../navigation/items'

export function DesktopSidebar() {
  return (
    <nav aria-label="Main navigation">
      {navigationItems.map((item) => (
        <NavLink key={item.path} to={item.path}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}