<script setup>
import { useI18n } from 'vue-i18n'
import { shots } from '../shots'

const { t, tm } = useI18n()
const hasShots = Object.keys(shots).length > 0
</script>

<template>
  <footer id="contact" class="foot">
    <i18n-t keypath="ui.talk.text" tag="h2" class="display foot-title" scope="global">
      <template #em><em>{{ t('ui.talk.em') }}</em></template>
    </i18n-t>

    <div class="links">
      <a v-for="l in tm('contacts')" :key="l.label" :href="l.href" :target="l.href.startsWith('http') ? '_blank' : undefined" rel="noopener" class="contact-link">
        <span class="lab">{{ l.kind }}</span>
        <span>{{ l.label }}</span>
      </a>
    </div>

    <div class="colophon">
      <span v-for="c in tm('ui.colophon')" :key="c">{{ c }}</span>
    </div>
    <p v-if="hasShots" class="rights">{{ t('realScreens.rights') }}</p>
  </footer>
</template>

<style scoped>
/* An orange field in the light theme, a dark one in the dark theme. */
.foot { --band: var(--foot); --rule: color-mix(in srgb, var(--foot-ink) 35%, transparent); --ink-soft: var(--foot-ink); --accent: var(--foot-ink); color: var(--foot-ink); padding: clamp(56px, 7vw, 100px) 0 28px; }
.foot::after { display: none; }
[data-theme="dark"] .foot { --accent: #fe8019; }
.foot-title { overflow-wrap: anywhere; font-size: clamp(3rem, 1.5rem + 6vw, 6rem); margin-bottom: 20px; }
.links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 12px; }
.contact-link { display: flex; flex-wrap: wrap; gap: 0 14px; padding: 12px 0; border-bottom: 1px solid var(--rule); color: inherit; font-size: 1.0625rem; overflow-wrap: anywhere; }
.contact-link:hover { border-color: currentColor; text-decoration: none; }
.lab { min-width: 76px; }
.colophon { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 20px; margin-top: 48px; font-size: 0.875rem; }

.rights { margin-top: 10px; font-size: 0.875rem; }

/* Room for the back-to-top button. */
@media (max-width: 1100px) {
  .foot { padding-bottom: 88px; }
}
@media (max-width: 599px) {
  .links { grid-template-columns: minmax(0, 1fr); }
}
</style>
