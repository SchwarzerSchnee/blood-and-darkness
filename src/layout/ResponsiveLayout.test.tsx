import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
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
        <Routes>
            <Route element={<ResponsiveLayout />}>
                <Route index element={<div>Desktop content</div>} />
            </Route>
        </Routes>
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
        <Routes>
            <Route element={<ResponsiveLayout />}>
                <Route index element={<div>Mobile content</div>} />
            </Route>
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('Mobile content')).toBeInTheDocument()
    expect(screen.queryByText('Desktop content')).not.toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Main navigation' }),
    ).not.toBeInTheDocument()
  })
})