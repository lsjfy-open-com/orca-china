import { describe, expect, it } from 'vitest'
import { createE2EConfig } from './e2e-config'

describe('createE2EConfig', () => {
  it('normalizes supported E2E locales', () => {
    expect(createE2EConfig({ locale: 'en' }).locale).toBe('en')
    expect(createE2EConfig({ locale: 'zh-CN' }).locale).toBe('zh-CN')
  })

  it('ignores unsupported E2E locales', () => {
    expect(createE2EConfig({ locale: 'fr' }).locale).toBeNull()
    expect(createE2EConfig({ locale: '' }).locale).toBeNull()
  })
})
