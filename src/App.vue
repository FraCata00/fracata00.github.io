<script setup>
import { watch } from 'vue'
import { useTheme } from 'vuetify'
import { useAppTheme } from './composables/useAppTheme'
import AppBar from './components/AppBar.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import MoreWork from './components/MoreWork.vue'
import ToolboxSection from './components/ToolboxSection.vue'
import OpenSource from './components/OpenSource.vue'
import ContactFooter from './components/ContactFooter.vue'
import BackToTop from './components/BackToTop.vue'

const vuetifyTheme = useTheme()
const { isDark } = useAppTheme()

watch(isDark, dark => {
  vuetifyTheme.change(dark ? 'editorial-dark' : 'editorial')
}, { immediate: true })
</script>

<template>
  <v-app>
    <a href="#main" class="skip-link">Skip to content</a>
    <AppBar />
    <v-main id="main">
      <v-container class="content page">
        <HeroSection />
        <ProjectsSection />
        <MoreWork />
        <ToolboxSection />
        <OpenSource />
        <ContactFooter />
      </v-container>
    </v-main>
    <BackToTop />
  </v-app>
</template>
