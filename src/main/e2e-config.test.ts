import { afterEach, describe, expect, it } from 'vitest'
import { getMainE2EConfig } from './e2e-config'

const originalLocale = process.env.ORCA_E2E_LOCALE

describe('getMainE2EConfig', () => {
  afterEach(() => {
    if (originalLocale === undefined) {
      delete process.env.ORCA_E2E_LOCALE
      return
    }
    process.env.ORCA_E2E_LOCALE = originalLocale
  })

  it('reads the E2E locale from the main process environment', () => {
    process.env.ORCA_E2E_LOCALE = 'en'

    expect(getMainE2EConfig().locale).toBe('en')
  })
})
