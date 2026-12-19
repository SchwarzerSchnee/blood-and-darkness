import { describe, expect, it } from 'vitest'
import { render, screen, } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import i18n from '../i18n'

import { navigationItems } from '../navigation/items'
import { DesktopSidebar } from './DesktopSidebar'

describe('DesktopSidebar', () => {
  it('renders all navigation items as links', () => {
    render(
        <MemoryRouter>
            <DesktopSidebar />
        </MemoryRouter>
    )

    for (const item of navigationItems) {
        expect(
            screen.getByRole('link', {name: i18n.t(item.label)}),
        ).toBeInTheDocument()
    }
  })

  it('links to the configured paths', () => {
    render(
        <MemoryRouter>
            <DesktopSidebar />
        </MemoryRouter>
    )

    for (const item of navigationItems) {
        expect(
            screen.getByRole('link', {name: i18n.t(item.label)}),
        ).toHaveAttribute('href', item.path)
    }
  })

  it('marks the current route as active', () => {
    render(
        <MemoryRouter initialEntries={['/hades/companion']}>
            <DesktopSidebar />
        </MemoryRouter>
    )

    expect(
        screen.getByRole('link', {name: 'Hades'}),
    ).toHaveAttribute('aria-current', 'page')
  })

  it('marks Home as active when on the root path', () => {
    render(
        <MemoryRouter initialEntries={['/']}>
            <DesktopSidebar />
        </MemoryRouter>
    )

    expect(
        screen.getByRole('link', {name: 'Home'}),
    ).toHaveAttribute('aria-current', 'page')
  })

})