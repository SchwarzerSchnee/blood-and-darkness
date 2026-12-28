//TODO Obsolete tests; most of these are now in Navigation.test.tsx
//Still keeping the file around for now, will test mobile-specific behavior once getting to its implementation.

import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import i18n from '../i18n'

import { navigationItems } from '../navigation/items'
import { MobileHome } from './MobileHome'

describe('MobileHome', () => {
  it('renders all navigation items as links', () => {
    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    )

    for (const item of navigationItems) {
      expect(
        screen.getByRole('link', { name: i18n.t(item.label) }),
      ).toBeInTheDocument()
    }
  })

  it('links to the configured paths', () => {
    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    )

    for (const item of navigationItems) {
      expect(
        screen.getByRole('link', { name: i18n.t(item.label) }),
      ).toHaveAttribute('href', item.path)
    }
  })

  it('marks Home as the current page', () => {
    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('link', { name: 'Home' }),
    ).toHaveAttribute('aria-current', 'page')
  })
})