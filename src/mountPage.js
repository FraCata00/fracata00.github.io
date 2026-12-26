import './assets/layers.css'
import { createApp } from 'vue'
import vuetify from './plugins/vuetify'
import i18n from './i18n'
import reveal from './directives/reveal'
import './assets/fonts.css'
import './assets/main.css'

export function mountPage(page, props) {
  createApp(page, props)
    .use(vuetify)
    .use(i18n)
    .directive('reveal', reveal)
    .mount('#app')
}
