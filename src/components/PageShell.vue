<script setup>
import { watch } from 'vue'
import { useTheme } from 'vuetify'
import { useAppTheme } from '../composables/useAppTheme'
import AppBar from './AppBar.vue'
import BackToTop from './BackToTop.vue'

defineProps({
  // Relative path to the home page; empty on the home page itself.
  home: { type: String, default: '' },
})

const vuetifyTheme = useTheme()
const { isDark } = useAppTheme()

watch(isDark, dark => {
  vuetifyTheme.change(dark ? 'editorial-dark' : 'editorial')
}, { immediate: true })
</script>

<template>
  <v-app>
    <a href="#main" class="skip-link">Skip to content</a>
    <AppBar :home="home" />
    <v-main id="main">
      <v-container class="content page">
        <slot />
      </v-container>
    </v-main>
    <BackToTop />
  </v-app>
</template>
