import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import App from './App'

describe('App', () => {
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
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      document.querySelector('[data-layout="desktop"]'),
    ).not.toBeNull()

    expect(
      document.querySelector('[data-layout="mobile"]'),
    ).toBeNull()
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
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      document.querySelector('[data-layout="mobile"]'),
    ).not.toBeNull()

    expect(
      document.querySelector('[data-layout="desktop"]'),
    ).toBeNull()
  })

  function LocationDisplay() {
    const location = useLocation()

    return <output data-testid='location'>{location.pathname}</output>
  }

  it('redirects unknown routes to root', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )
    
    render(
      <MemoryRouter initialEntries={['/this/route/does/not/exist']}>
        <App />
        <LocationDisplay />
      </MemoryRouter>,
    )

    expect(screen.getByTestId('location')).toHaveTextContent('/')
  })
})