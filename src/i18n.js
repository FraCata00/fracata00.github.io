import { createI18n } from 'vue-i18n'
import * as en from './data/en.js'
import * as it from './data/it.js'

// Each language has its own HTML pages, so the locale never changes in a page.
export function createPageI18n(locale) {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages: { en: { ...en }, it: { ...it } },
  })
}
