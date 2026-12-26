<script setup>
import { watch } from 'vue'
import { useTheme } from 'vuetify'
import { useI18n } from 'vue-i18n'
import { otherPage } from '../i18n'
import { useAppTheme } from '../composables/useAppTheme'
import AppBar from './AppBar.vue'
import BackToTop from './BackToTop.vue'

defineProps({
  // Relative path to the home page; empty on the home page itself.
  home: { type: String, default: '' },
})

const { t, locale } = useI18n()

// English pages offer the Italian version to browsers set to Italian.
const suggestItalian = locale.value === 'en' && navigator.language.startsWith('it')

const vuetifyTheme = useTheme()
const { isDark } = useAppTheme()

watch(isDark, dark => {
  vuetifyTheme.change(dark ? 'editorial-dark' : 'editorial')
}, { immediate: true })
</script>

<template>
  <v-app>
    <a href="#main" class="skip-link">{{ t('ui.skip') }}</a>
    <AppBar :home="home" />
    <v-main id="main">
      <p v-if="suggestItalian" class="suggest" lang="it">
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
.suggest { padding: 0 16px; background: var(--paper2); border-bottom: 1px solid var(--rule); text-align: center; font-size: 14.5px; }
.suggest a { display: inline-block; padding: 10px 0; }
</style>
