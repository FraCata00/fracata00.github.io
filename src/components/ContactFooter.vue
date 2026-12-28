<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

// The bright colours of gruvbox, in a row as a terminal shows its palette.
const palette = ['#fb4934', '#fe8019', '#fabd2f', '#b8bb26', '#8ec07c', '#83a598', '#d3869b']
</script>

<template>
  <footer id="contact" class="foot">
    <div class="tw:grid tw:grid-cols-1 tw:gap-x-14 tw:gap-y-6 tw:min-[861px]:grid-cols-[1fr_1.35fr]">
      <i18n-t keypath="ui.talk.text" tag="h2" class="display foot-title" scope="global">
        <template #em><em>{{ t('ui.talk.em') }}</em></template>
      </i18n-t>

      <div class="tw:border-t tw:border-rule">
        <a v-for="l in tm('contacts')" :key="l.label" class="row" :href="l.href" :target="l.href.startsWith('http') ? '_blank' : undefined" rel="noopener">
          <span class="key">{{ l.kind }}</span> <b>{{ l.label }}</b>
        </a>
        <p class="row"><span class="key">{{ t('ui.colophon.stack') }}</span> <span>Vue, Vuetify, Tailwind</span></p>
        <a class="row" href="https://github.com/morhetz/gruvbox" target="_blank" rel="noopener">
          <span class="key">{{ t('ui.colophon.colours') }}</span> <b>gruvbox</b>
          <span class="palette" aria-hidden="true"><i v-for="c in palette" :key="c" :style="{ background: c }" /></span>
        </a>
      </div>
    </div>

    <p class="rights">{{ t('realScreens.rights') }}</p>
  </footer>
</template>

<style scoped>
/* An orange field in the light theme, a dark one in the dark theme. */
.foot { --band: var(--foot); --rule: color-mix(in srgb, var(--foot-ink) 35%, transparent); --ink-soft: var(--foot-ink); --accent: var(--foot-ink); color: var(--foot-ink); padding: clamp(56px, 7vw, 100px) 0 28px; }
.foot::after { display: none; }
[data-theme="dark"] .foot { --accent: #fe8019; }
.foot-title { overflow-wrap: anywhere; font-size: clamp(3rem, 1.5rem + 6vw, 5.25rem); }

.row { display: flex; flex-wrap: wrap; align-items: center; min-height: 48px; padding-block: 6px; border-bottom: 1px solid var(--rule); color: inherit; overflow-wrap: anywhere; }
a.row:hover { border-color: currentColor; text-decoration: none; }
.row b { font-weight: 500; }
.key { width: 5rem; }
/* On dark in both themes: two of the colours are close to the orange of the field. */
.palette { display: flex; margin-left: auto; padding: 4px; border-radius: 5px; background: var(--code-bg); forced-color-adjust: none; }
.palette i { width: 0.875rem; height: 0.875rem; }

.rights { margin-top: 28px; font-size: 0.875rem; text-wrap: balance; }

@media (min-width: 600px) {
  .key { width: 8rem; }
}
/* The back-to-top button is in the corner: the text stays beside it. */
@media (max-width: 1100px) {
  .foot { padding-bottom: calc(28px + env(safe-area-inset-bottom)); }
  .rights { padding-right: 64px; }
}
</style>
