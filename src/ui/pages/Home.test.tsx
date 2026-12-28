import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Home } from './Home'

describe('Home', () => {
  it('renders the application title', () => {
    render(<Home />)

    expect(
      screen.getByRole('heading', { name: 'Blood and Darkness' }),
    ).toBeInTheDocument()
  })

  it('renders a welcome message', () => {
    render(<Home />)

    expect(
      screen.getByText('In the name of Hades: Olympus, I accept this message!'),
    ).toBeInTheDocument()
  })
})