import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// `base: './'` keeps asset paths relative so the build works whether it is served
// from a user/organisation page (user.github.io) or a project page (user.github.io/repo/).
export default defineConfig({
  base: './',
  // Every HTML page of the site is an entry point.
  build: {
    rolldownOptions: {
      input: {
        index: 'index.html',
        'interpreting-platform': 'work/interpreting-platform/index.html',
        'monitoring-platform': 'work/monitoring-platform/index.html',
        'it-index': 'it/index.html',
        'it-interpreting-platform': 'it/work/interpreting-platform/index.html',
        'it-monitoring-platform': 'it/work/monitoring-platform/index.html',
      },
    },
  },
  // Only the Composition API of vue-i18n is used: leave the legacy one out of the bundle.
  define: { __VUE_I18N_LEGACY_API__: false },
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
  ],
})
