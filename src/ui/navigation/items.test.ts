import { describe, expect, it } from 'vitest'
import { navigationItems } from './items'

describe('navigationItems', () => {
  it('contains Home as the first navigation item', () => {
    expect(navigationItems[0]).toEqual({
      label: 'navigation.home',
      path: '/',
      category: 'home',
      isCategoryHeader: true,
    })
  })

  it('contains unique paths', () => {
    const paths = navigationItems.map((item) => item.path)

    expect(new Set(paths).size).toBe(paths.length)
  })
})