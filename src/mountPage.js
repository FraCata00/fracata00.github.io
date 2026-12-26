import './assets/layers.css'
import { createApp, createSSRApp } from 'vue'
import { createPageVuetify } from './plugins/vuetify'
import { createPageI18n } from './i18n'
import reveal from './directives/reveal'
import './assets/fonts.css'
import './assets/main.css'

// `lang` and `otherPage` come from the HTML page: its `lang` and its hreflang links.
function createPage(create, page, props, { lang, otherPage }) {
  const vuetify = createPageVuetify()
  const app = create(page, props)
    .use(vuetify)
    .use(createPageI18n(lang))
    .provide('otherPage', otherPage)
    .directive('reveal', reveal)
  return { app, vuetify }
}

// In the browser this mounts the page. In the server build it returns the
// function that scripts/prerender.js calls to write the page into its HTML file.
export function mountPage(page, props) {
  if (import.meta.env.SSR) {
    return async (context) => {
      const { renderToString } = await import('vue/server-renderer')
      const { app, vuetify } = createPage(createSSRApp, page, props, context)
      const ssr = {}
      const html = await renderToString(app, ssr)
      return { html, body: ssr.teleports?.body ?? '', css: vuetify.theme.styles.value }
    }
  }

  const root = document.getElementById('app')
  const lang = document.documentElement.lang
  const otherLang = lang === 'it' ? 'en' : 'it'
  // Only the path of the link is used, so it also works in dev and preview.
  const { href } = document.querySelector(`link[hreflang="${otherLang}"]`)
  // The dev server serves the page empty; the build has the content already.
  const create = root.firstElementChild ? createSSRApp : createApp
  createPage(create, page, props, {
    lang,
    otherPage: { lang: otherLang, href: new URL(href).pathname },
  }).app.mount(root)
}
