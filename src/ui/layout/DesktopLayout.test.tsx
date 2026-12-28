import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { DesktopLayout } from './DesktopLayout'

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