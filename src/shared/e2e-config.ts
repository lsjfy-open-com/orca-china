import type { I18nLocale } from './i18n'

export type E2EConfig = {
  enabled: boolean
  headless: boolean
  exposeStore: boolean
  userDataDir: string | null
  locale: I18nLocale | null
}

type E2EConfigInput = {
  headless?: boolean
  exposeStore?: boolean
  userDataDir?: string | null
  locale?: string | null
}

function normalizeLocale(locale: string | null | undefined): I18nLocale | null {
  return locale === 'en' || locale === 'zh-CN' ? locale : null
}

export function createE2EConfig(input: E2EConfigInput): E2EConfig {
  const userDataDir = input.userDataDir?.trim() || null
  const headless = Boolean(input.headless)
  const exposeStore = Boolean(input.exposeStore)
  const locale = normalizeLocale(input.locale)

  return {
    enabled: headless || exposeStore || userDataDir !== null,
    headless,
    exposeStore,
    userDataDir,
    locale
  }
}
