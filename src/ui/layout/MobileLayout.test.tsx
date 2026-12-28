import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MobileLayout } from './MobileLayout'

describe('MobileLayout', () => {
  it('renders its page content', () => {
    render(
      <MobileLayout>
        <div>Page content</div>
      </MobileLayout>,
    )

    expect(screen.getByText('Page content')).toBeInTheDocument()
  })
})