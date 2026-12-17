import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ResponsiveLayout } from './ResponsiveLayout'

describe('ResponsiveLayout', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the desktop layout on desktop', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )

    render(
      <MemoryRouter>
        <ResponsiveLayout
          desktop={<div>Desktop content</div>}
          mobile={<div>Mobile content</div>}
        />
      </MemoryRouter>,
    )

    expect(screen.getByText('Desktop content')).toBeInTheDocument()
    expect(screen.queryByText('Mobile content')).not.toBeInTheDocument()

    expect(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    ).toBeInTheDocument()
  })

  it('renders the mobile layout on mobile', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )

    render(
      <MemoryRouter>
        <ResponsiveLayout
          desktop={<div>Desktop content</div>}
          mobile={<div>Mobile content</div>}
        />
      </MemoryRouter>,
    )

    expect(screen.getByText('Mobile content')).toBeInTheDocument()
    expect(screen.queryByText('Desktop content')).not.toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Main navigation' }),
    ).not.toBeInTheDocument()
  })
})