import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useIsMobile } from './useIsMobile'

describe('useIsMobile', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('returns true when the viewport is narrower than 768px', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(true)
  })

  it('returns false when the viewport is at least 768px wide', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(false)
  })

  it('updates when the viewport crosses the breakpoint', () => {
    let changeListener: ((event: MediaQueryListEvent) => void) | undefined

    vi.stubGlobal(
        'matchMedia',
        vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn((_event, listener) => {
            changeListener = listener
        }),
        removeEventListener: vi.fn(),
        }),
    )

    const { result } = renderHook(() => useIsMobile())

    expect(result.current).toBe(false)

    act(() => {
        changeListener?.({ matches: true } as MediaQueryListEvent)
    })

    expect(result.current).toBe(true)
  })

  it('removes the event listener when unmounted', () => {
    const removeEventListener = vi.fn()

    vi.stubGlobal(
        'matchMedia',
        vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener,
        }),
    )

    const { unmount } = renderHook(() => useIsMobile())

    unmount()

    expect(removeEventListener).toHaveBeenCalledWith(
        'change',
        expect.any(Function),
    )
  })
})