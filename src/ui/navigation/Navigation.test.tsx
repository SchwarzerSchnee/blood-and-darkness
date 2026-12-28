import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import i18n from '../i18n'

import { navigationItems } from './items'
import { Navigation } from './Navigation'

beforeEach(() => {
    //Assume we are on desktop for these tests; unique mobile behavior will be tested in MobileHome.test.tsx
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('Navigation', () => {
  it('renders all navigation items as links', () => {
    render(
        <MemoryRouter>
            <Navigation />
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
            <Navigation />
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
            <Navigation />
        </MemoryRouter>
    )

    expect(
        screen.getByRole('link', {name: 'Companion'}),
    ).toHaveAttribute('aria-current', 'page')
  })

  it('marks Home as active when on the root path', () => {
    render(
        <MemoryRouter initialEntries={['/']}>
            <Navigation />
        </MemoryRouter>
    )

    expect(
        screen.getByRole('link', {name: 'Home'}),
    ).toHaveAttribute('aria-current', 'page')
  })

})