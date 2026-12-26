import { createI18n } from 'vue-i18n'
import * as en from './data/en.js'
import * as it from './data/it.js'

// Each language has its own HTML pages, so `lang` on <html> sets the locale.
const locale = document.documentElement.lang === 'it' ? 'it' : 'en'

export default createI18n({
  legacy: false,
  locale,
  fallbackLocale: 'en',
  messages: { en: { ...en }, it: { ...it } },
})

// The same page in the other language, from the hreflang links of the page.
// Only the path is used, so the link also works in dev and preview.
const otherLang = locale === 'it' ? 'en' : 'it'
export const otherPage = {
  lang: otherLang,
  href: new URL(document.querySelector(`link[hreflang="${otherLang}"]`).href).pathname,
}
