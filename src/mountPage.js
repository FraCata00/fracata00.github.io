import './assets/layers.css'
import { createApp, createSSRApp } from 'vue'
import vuetify from './plugins/vuetify'
import { createPageI18n } from './i18n'
import reveal from './directives/reveal'
import './assets/fonts.css'
import './assets/main.css'

// `findHref` returns the hreflang link of the HTML page for a language.
function createPage(create, page, props, lang, findHref) {
  const otherLang = lang === 'it' ? 'en' : 'it'
  // Only the path of the link is used, so it also works in dev and preview.
  const { pathname } = new URL(findHref(otherLang))
  return create(page, props)
    .use(vuetify)
    .use(createPageI18n(lang))
    .provide('otherPage', { lang: otherLang, href: pathname })
    .directive('reveal', reveal)
}

// In the browser this mounts the page. In the server build it returns the
// function that scripts/prerender.js calls to create the app of each HTML file.
export function mountPage(page, props) {
  if (import.meta.env.SSR) {
    return (lang, findHref) => ({
      app: createPage(createSSRApp, page, props, lang, findHref),
      css: vuetify.theme.styles.value,
    })
  }

  const root = document.getElementById('app')
  // The dev server serves the page empty; the build has the content already.
  const create = root.firstElementChild ? createSSRApp : createApp
  createPage(
    create, page, props, document.documentElement.lang,
    lang => document.querySelector(`link[hreflang="${lang}"]`).href,
  ).mount(root)
}
