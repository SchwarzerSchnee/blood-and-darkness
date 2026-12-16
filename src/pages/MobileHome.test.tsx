import { describe, expect, it, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { navigationItems } from '../navigation/items'
import { MobileHome } from './MobileHome'

afterEach(() => {
  cleanup()
})

describe('MobileHome', () => {
  it('renders all navigation items as links', () => {
    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    )

    for (const item of navigationItems) {
      expect(
        screen.getByRole('link', { name: item.label }),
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
        screen.getByRole('link', { name: item.label }),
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