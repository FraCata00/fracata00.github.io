<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { contactsCode } from '../data/code'
import { highlight } from '../highlight'

const { t, tm } = useI18n()
const query = highlight(contactsCode)

// The bright colours of gruvbox, in a row as a terminal shows its palette.
const palette = ['#fb4934', '#fe8019', '#fabd2f', '#b8bb26', '#8ec07c', '#83a598', '#d3869b']

// The prerendered page has the year of the build: the browser updates it after hydration.
const year = ref(__BUILD_YEAR__)
onMounted(() => { year.value = new Date().getFullYear() })
</script>

<template>
  <footer id="contact" class="foot">
    <i18n-t keypath="ui.talk.text" tag="h2" class="display foot-title" scope="global">
      <template #em><em>{{ t('ui.talk.em') }}</em></template>
    </i18n-t>

    <!-- Like the first screen, the code and what people see, but it does not move:
         the contacts are always in sight. -->
    <div class="split">
      <pre aria-hidden="true"><code><span v-for="(p, i) in query" :key="i" :class="p.type">{{ p.text }}</span></code></pre>
      <div class="contacts">
        <a v-for="l in tm('contacts')" :key="l.label" :href="l.href" :target="l.href.startsWith('http') ? '_blank' : undefined" rel="noopener">
          <span>{{ l.kind }}</span> <b>{{ l.label }}</b>
        </a>
      </div>
    </div>

    <div class="colophon tw:mt-8 tw:flex tw:flex-wrap tw:items-center tw:gap-x-6">
      <p>© {{ year }} Francesco Cataldo</p>
      <p>{{ t('ui.colophon.stack') }} Vue, Vuetify, Tailwind</p>
      <a class="tw:inline-flex tw:min-h-11 tw:items-center tw:gap-2.5" href="https://github.com/morhetz/gruvbox" target="_blank" rel="noopener">
        <span>{{ t('ui.colophon.colours') }} <u>gruvbox</u></span>
        <span class="palette" aria-hidden="true"><i v-for="c in palette" :key="c" :style="{ background: c }" /></span>
      </a>
    </div>
    <p class="colophon">{{ t('realScreens.rights') }}</p>
  </footer>
</template>

<style scoped>
/* An orange field in the light theme, a dark one in the dark theme. */
.foot { --band: var(--foot); --handle: #fe8019; --rule: color-mix(in srgb, var(--foot-ink) 35%, transparent); --ink-soft: var(--foot-ink); --accent: var(--foot-ink); color: var(--foot-ink); padding: clamp(56px, 7vw, 100px) 0 28px; }
.foot::after { display: none; }
[data-theme="dark"] .foot { --accent: #fe8019; }
.foot-title { overflow-wrap: anywhere; font-size: clamp(3rem, 1.5rem + 6vw, 6rem); margin-bottom: clamp(24px, 4vw, 3rem); }

.split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); overflow: hidden; border: 1px solid var(--rule); border-radius: 8px; background: var(--code-bg); }
.split pre { overflow: hidden; display: flex; align-items: center; padding: 18px clamp(18px, 3vw, 2.25rem); color: var(--code-fg); font: clamp(0.75rem, 0.65rem + 0.36vw, 0.9375rem)/1.75 'JetBrains Mono', monospace; font-variant-ligatures: none; }
.split code { all: unset; }

.contacts { padding: 12px clamp(18px, 3vw, 2.25rem); border-left: 3px solid var(--handle); background: var(--paper); color: var(--ink); }
.contacts a { display: flex; flex-wrap: wrap; align-items: center; min-height: 3.625rem; padding-block: 6px; color: inherit; overflow-wrap: anywhere; }
.contacts a + a { border-top: 1px solid color-mix(in srgb, var(--ink) 18%, transparent); }
.contacts a:hover { text-decoration: none; }
.contacts a:hover b { text-decoration: underline; text-underline-offset: 0.25em; }
.contacts a:focus-visible { outline-color: currentColor; outline-offset: 2px; }
.contacts span { width: 6.5rem; color: color-mix(in srgb, var(--ink) 80%, var(--paper)); }
.contacts b { font-weight: 500; }

.colophon { font-size: 0.875rem; text-wrap: balance; }
.colophon a { color: inherit; }
.colophon u { text-underline-offset: 0.25em; }
/* On dark in both themes: two of the colours are close to the orange of the field. */
.palette { display: flex; padding: 4px; border-radius: 5px; background: var(--code-bg); forced-color-adjust: none; }
.palette i { width: 0.875rem; height: 0.875rem; }

/* The back-to-top button is in the corner: the text stays beside it. */
@media (max-width: 1100px) {
  .foot { padding-bottom: calc(28px + env(safe-area-inset-bottom)); }
  .colophon { padding-right: 64px; }
}
/* Not enough room side by side: the code goes above. */
@media (max-width: 860px) {
  .split { grid-template-columns: minmax(0, 1fr); }
  .contacts { border-top: 3px solid var(--handle); border-left: 0; }
}
@media (max-width: 600px) {
  .contacts { padding: 6px 14px; }
  .split pre { padding-inline: 14px; }
  .contacts a { min-height: 52px; }
  .contacts span { width: 4.75rem; }
}
</style>
