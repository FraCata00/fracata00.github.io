<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

// The bright colours of gruvbox, in a row as a terminal shows its palette.
const palette = ['#fb4934', '#fe8019', '#fabd2f', '#b8bb26', '#8ec07c', '#83a598', '#d3869b']
</script>

<template>
  <footer id="contact" class="foot">
    <i18n-t keypath="ui.talk.text" tag="h2" class="display foot-title" scope="global">
      <template #em><em>{{ t('ui.talk.em') }}</em></template>
    </i18n-t>

    <div class="tw:mt-3 tw:grid tw:grid-cols-1 tw:gap-6 tw:min-[600px]:grid-cols-2">
      <a
        v-for="l in tm('contacts')" :key="l.label" :href="l.href" :target="l.href.startsWith('http') ? '_blank' : undefined" rel="noopener"
        class="tw:flex tw:flex-wrap tw:gap-x-3.5 tw:border-b tw:border-rule tw:py-3 tw:text-[1.0625rem] tw:wrap-anywhere tw:text-inherit tw:hover:border-current tw:hover:no-underline"
      >
        <span class="tw:min-w-[4.75rem]">{{ l.kind }}</span>
        <span>{{ l.label }}</span>
      </a>
    </div>

    <div class="colophon tw:mt-12 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-x-5 tw:gap-y-1.5 tw:text-[0.875rem]">
      <span v-for="c in tm('ui.colophon')" :key="c">{{ c }}</span>
      <a class="gruvbox" href="https://github.com/morhetz/gruvbox" target="_blank" rel="noopener">
        <span>{{ t('ui.colours') }} <b>gruvbox</b></span>
        <span class="palette" aria-hidden="true"><i v-for="c in palette" :key="c" :style="{ background: c }" /></span>
      </a>
    </div>
    <p class="colophon tw:mt-2.5 tw:text-[0.875rem]">{{ t('realScreens.rights') }}</p>
  </footer>
</template>

<style scoped>
/* An orange field in the light theme, a dark one in the dark theme. */
.foot { --band: var(--foot); --rule: color-mix(in srgb, var(--foot-ink) 35%, transparent); --ink-soft: var(--foot-ink); --accent: var(--foot-ink); color: var(--foot-ink); padding: clamp(56px, 7vw, 100px) 0 28px; }
.foot::after { display: none; }
[data-theme="dark"] .foot { --accent: #fe8019; }
.foot-title { overflow-wrap: anywhere; font-size: clamp(3rem, 1.5rem + 6vw, 6rem); margin-bottom: 20px; }

/* Dark in both themes, like the code. */
.gruvbox { display: inline-flex; align-items: center; gap: 12px; min-height: 36px; padding: 0 12px; border: 1px solid var(--rule); border-radius: 6px; background: var(--code-bg); color: var(--code-fg); font: 0.8125rem 'JetBrains Mono', monospace; }
.gruvbox:hover { border-color: currentColor; }
.gruvbox b { font-weight: inherit; color: #fabd2f; }
.palette { display: flex; forced-color-adjust: none; }
.palette i { width: 0.875rem; height: 0.875rem; }
.palette i:first-child { border-radius: 3px 0 0 3px; }
.palette i:last-child { border-radius: 0 3px 3px 0; }

/* Room for the back-to-top button. */
@media (max-width: 1100px) {
  .foot { padding-bottom: 88px; }
}
/* With the menu of the phone the last lines are one column, and the button stays beside them. */
@media (max-width: 53.75em) {
  .foot { padding-bottom: calc(28px + env(safe-area-inset-bottom)); }
  .colophon { flex-direction: column; align-items: flex-start; padding-right: 64px; text-wrap: balance; }
  .gruvbox { margin-block: 6px; }
}
</style>
