import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { DesktopLayout } from './DesktopLayout'

beforeEach(() => {
  //mocks desktop behavior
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

describe('DesktopLayout', () => {
  it('renders the desktop navigation', () => {
    render(
      <MemoryRouter>
        <DesktopLayout>
          <div>Page content</div>
        </DesktopLayout>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    ).toBeInTheDocument()
  })

  it('renders its page content', () => {
    render(
      <MemoryRouter>
        <DesktopLayout>
          <div>Page content</div>
        </DesktopLayout>
      </MemoryRouter>,
    )

    expect(screen.getByText('Page content')).toBeInTheDocument()
  })
})