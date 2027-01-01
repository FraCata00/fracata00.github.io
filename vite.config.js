import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// The case studies: work/<slug>/, it/work/<slug>/ and src/<slug>.js.
const caseStudies = ['interpreting-platform', 'interpreter-app', 'monitoring-platform', 'call-recordings', 'italian-places']

// Every HTML page of the site is an entry point.
const pages = ['', 'it/'].flatMap(lang => [
  `${lang}index.html`,
  `${lang}about/index.html`,
  ...caseStudies.map(slug => `${lang}work/${slug}/index.html`),
])

// The scripts of those pages, built a second time for scripts/prerender.js.
const scripts = ['main', 'about', ...caseStudies].map(name => `src/${name}.js`)

export default defineConfig(({ isSsrBuild }) => ({
  build: {
    rolldownOptions: { input: isSsrBuild ? scripts : pages },
    copyPublicDir: !isSsrBuild,
    // Inside the CSS, the small fonts of other alphabets would load on every page.
    assetsInlineLimit: 0,
  },
  ssr: { noExternal: ['vuetify'] },
  // Only the Composition API of vue-i18n is used: leave the legacy one out of the bundle.
  // The year in the footer is fixed at build time, so that the first render matches the prerendered HTML.
  define: { __VUE_I18N_LEGACY_API__: false, __BUILD_YEAR__: new Date().getFullYear() },
  plugins: [
    tailwindcss(),
    vue(),
    vuetify({ autoImport: true }),
  ],
}))
