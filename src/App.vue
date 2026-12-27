<script setup>
import PageShell from './components/PageShell.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ToolboxSection from './components/ToolboxSection.vue'
import OpenSource from './components/OpenSource.vue'
import AboutMe from './components/AboutMe.vue'
import ContactFooter from './components/ContactFooter.vue'
</script>

<template>
  <PageShell>
    <HeroSection />
    <ProjectsSection />
    <ToolboxSection />
    <OpenSource />
    <AboutMe />
    <ContactFooter />
  </PageShell>
</template>
