import './assets/layers.css'
import { createApp } from 'vue'
import vuetify from './plugins/vuetify'
import reveal from './directives/reveal'
import './assets/fonts.css'
import './assets/main.css'

export function mountPage(page) {
  createApp(page)
    .use(vuetify)
    .directive('reveal', reveal)
    .mount('#app')
}
