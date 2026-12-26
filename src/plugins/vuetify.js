import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'

// SVG icon set: only the paths actually imported (from @mdi/js) ship in the bundle,
// instead of the full ~3.6 MB Material Design Icons webfont.
export default createVuetify({
  ssr: true,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: 'editorial',
    themes: {
      // The dark colours are in src/assets/main.css, under [data-theme="dark"].
      editorial: {
        dark: false,
        colors: {
          background: '#f9f5d7',
          surface: '#f2e5bc',
          primary: '#af3a03',
          secondary: '#076678',
          'on-primary': '#f9f5d7',
          'on-background': '#3c3836',
          'on-surface': '#3c3836',
        },
      },
    },
  },
})
