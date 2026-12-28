import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import i18n from '../i18n'

import { navigationItems } from '../navigation/items'
import { MobileHome } from './MobileHome'

beforeEach(() => {
  //mocks mobile behavior
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('MobileHome', () => {
  it('renders all navigation items except Home as links', () => {
    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    )

    for (const item of navigationItems) {
      if (item.category == 'home') {
        expect(
          screen.queryByRole('link', { name: i18n.t(item.label) }),
        ).not.toBeInTheDocument()
      }
      else {
        expect(
          screen.getByRole('link', { name: i18n.t(item.label) }),
        ).toBeInTheDocument()
      }
    }
  })

  it('links to the configured paths', () => {
    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    )

    for (const item of navigationItems) {
      const link = screen.queryByRole('link', { name: i18n.t(item.label) })
      if (link) {
        expect(link).toHaveAttribute('href', item.path)
      }
    }
  })
})