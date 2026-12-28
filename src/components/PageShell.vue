<script setup>
import { inject } from 'vue'
import { useI18n } from 'vue-i18n'
import AppBar from './AppBar.vue'
import BackToTop from './BackToTop.vue'

defineProps({
  // Relative path to the home page; empty on the home page itself.
  home: { type: String, default: '' },
  // On the About page.
  about: Boolean,
})

const { t } = useI18n()
const otherPage = inject('otherPage')
</script>

<template>
  <v-app>
    <a href="#main" class="skip-link">{{ t('ui.skip') }}</a>
    <AppBar :home="home" :about="about" />
    <v-main id="main">
      <!-- Shown by theme-init.js to browsers set to Italian. -->
      <p v-if="otherPage.lang === 'it'" class="suggest" lang="it">
        <a :href="otherPage.href">Questa pagina è disponibile anche in italiano →</a>
      </p>
      <v-container class="content page">
        <slot />
      </v-container>
    </v-main>
    <BackToTop />
  </v-app>
</template>

<style scoped>
.suggest { display: none; padding: 0 16px; background: var(--paper2); border-bottom: 1px solid var(--rule); text-align: center; font-size: 0.9062rem; }
[data-suggest-it] .suggest { display: block; }
.suggest a { display: inline-block; padding: 10px 0; }
</style>
