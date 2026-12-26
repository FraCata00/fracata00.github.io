import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// Every HTML page of the site is an entry point.
const pages = {
  index: 'index.html',
  'interpreting-platform': 'work/interpreting-platform/index.html',
  'monitoring-platform': 'work/monitoring-platform/index.html',
  'it-index': 'it/index.html',
  'it-interpreting-platform': 'it/work/interpreting-platform/index.html',
  'it-monitoring-platform': 'it/work/monitoring-platform/index.html',
}

// The scripts of those pages, built a second time for scripts/prerender.js.
const scripts = {
  main: 'src/main.js',
  'interpreting-platform': 'src/interpreting-platform.js',
  'monitoring-platform': 'src/monitoring-platform.js',
}

export default defineConfig(({ isSsrBuild }) => ({
  build: {
    rolldownOptions: { input: isSsrBuild ? scripts : pages },
    copyPublicDir: !isSsrBuild,
  },
  ssr: { noExternal: ['vuetify'] },
  // Only the Composition API of vue-i18n is used: leave the legacy one out of the bundle.
  define: { __VUE_I18N_LEGACY_API__: false },
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
  ],
}))
