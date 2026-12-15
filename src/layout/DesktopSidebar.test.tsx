import { describe, expect, it, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { navigationItems } from '../navigation/items'
import { DesktopSidebar } from './DesktopSidebar'

afterEach(() => {
  cleanup()
})

describe('DesktopSidebar', () => {
  it('renders all navigation items as links', () => {
    render(
        <MemoryRouter>
            <DesktopSidebar />
        </MemoryRouter>
    )

    for (const item of navigationItems) {
        expect(
            screen.getByRole('link', {name: item.label}),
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
            screen.getByRole('link', {name: item.label}),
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