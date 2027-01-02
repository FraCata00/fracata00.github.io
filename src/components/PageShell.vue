<script setup>
import { defineAsyncComponent, inject, ref, watch } from 'vue'
import { useHotkey } from 'vuetify'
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

// Loaded the first time it opens: most visits do without.
const searching = ref(false)
const searched = ref(false)
// A failed download, or a file deleted by a new version of the site: the browser does
// not ask for it again, so the next click reloads the page.
let broken = false
const SiteSearch = defineAsyncComponent({
  loader: () => import('./SiteSearch.vue'),
  onError(error, retry, fail) {
    broken = true
    searching.value = searched.value = false
    fail()
  },
})
watch(searching, (open) => {
  if (open && broken) location.reload()
  else if (open) searched.value = true
})
// Ctrl+K where there is no ⌘. On an Italian keyboard the slash needs Shift.
useHotkey('cmd+k', () => { searching.value = !searching.value }, { inputs: true })
for (const key of ['/', 'shift+/']) useHotkey(key, () => { searching.value = true })
</script>

<template>
  <v-app>
    <a href="#main" class="skip-link">{{ t('ui.skip') }}</a>
    <AppBar :home="home" :about="about" :searching="searching" @search="searching = true" />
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
    <SiteSearch v-if="searched" v-model="searching" :home="home" />
  </v-app>
</template>

<style scoped>
.suggest { display: none; padding: 0 16px; background: var(--paper2); border-bottom: 1px solid var(--rule); text-align: center; font-size: 0.9062rem; }
[data-suggest-it] .suggest { display: block; }
.suggest a { display: inline-block; padding: 10px 0; }
</style>
