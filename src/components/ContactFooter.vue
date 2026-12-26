<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <footer id="contact" class="foot">
    <i18n-t keypath="ui.talk.text" tag="h2" class="display foot-title" scope="global">
      <template #em><em>{{ t('ui.talk.em') }}</em></template>
    </i18n-t>

    <v-row class="mt-3">
      <v-col v-for="l in tm('contacts')" :key="l.label" cols="12" sm="6">
        <a :href="l.href" :target="l.href.startsWith('http') ? '_blank' : undefined" rel="noopener" class="contact-link">
          <span class="lab">{{ l.kind }}</span>
          <span>{{ l.label }}</span>
        </a>
      </v-col>
    </v-row>

    <div class="colophon">
      <span v-for="c in tm('ui.colophon')" :key="c">{{ c }}</span>
    </div>
  </footer>
</template>

<style scoped>
/* The orange field, the same in both themes. */
.foot { --band: #af3a03; --rule: #fbf1c759; --ink-soft: #fbf1c7; --accent: #fbf1c7; color: #fbf1c7; padding: clamp(56px, 7vw, 100px) 0 28px; }
.foot-title { overflow-wrap: anywhere; font-size: clamp(3rem, 1.5rem + 6vw, 6rem); margin-bottom: 20px; }
.contact-link { display: flex; flex-wrap: wrap; gap: 0 14px; padding: 12px 0; border-bottom: 1px solid var(--rule); color: inherit; font-size: 1.0625rem; overflow-wrap: anywhere; }
.contact-link:hover { border-color: currentColor; text-decoration: none; }
.lab { min-width: 76px; }
.colophon { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 20px; margin-top: 48px; font-size: 0.875rem; }

/* Room for the back-to-top button. */
@media (max-width: 600px) {
  .foot { padding-bottom: 88px; }
}
</style>
