import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ResponsiveHome } from './ResponsiveHome'

describe('ResponsiveHome', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('renders the desktop home page on desktop', () => {
        vi.stubGlobal(
            'matchMedia',
            vi.fn().mockReturnValue({
                matches: false,
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            }),
        )

        render(<ResponsiveHome />)

        expect(
            screen.getByRole('heading', { name: 'Blood and Darkness' }),
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('navigation', { name: 'Main navigation' }),
        ).not.toBeInTheDocument()
    })

    it('renders the mobile home page on mobile', () => {
        vi.stubGlobal(
            'matchMedia',
            vi.fn().mockReturnValue({
                matches: true,
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            }),
        )

        render(<MemoryRouter><ResponsiveHome /></MemoryRouter>)

        expect(
            screen.queryByRole('heading', { name: 'Blood and Darkness' }),
        ).not.toBeInTheDocument()

        expect(
            screen.getByRole('navigation', { name: 'Main navigation' }),
        ).toBeInTheDocument()
    })
})