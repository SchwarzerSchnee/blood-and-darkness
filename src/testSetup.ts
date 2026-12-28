import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import '@testing-library/jest-dom/vitest'

import { i18nReady } from './ui/i18n'

await i18nReady

afterEach(() => {
  cleanup()
})