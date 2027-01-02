<script setup>
import { computed, h, inject, ref, watch } from 'vue'
import { mdiClose, mdiContentCopy, mdiMagnify, mdiThemeLightDark, mdiTranslate, mdiWeatherNight, mdiWeatherSunny } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import { useAppTheme } from '../composables/useAppTheme'
import { highlight } from '../highlight'
import { keepDots } from '../keepDots'
import { createSearch, mark } from '../search'

const props = defineProps({
  // Relative path to the home page; empty on the home page itself.
  home: { type: String, default: '' },
})
const open = defineModel({ type: Boolean })

const { t, tm } = useI18n()
const otherPage = inject('otherPage')
const { setMode } = useAppTheme()

const icons = { light: mdiWeatherSunny, dark: mdiWeatherNight, system: mdiThemeLightDark, lang: mdiTranslate, email: mdiContentCopy }

const search = createSearch(tm, props.home, otherPage.lang)
const query = ref('')
const input = ref(null)
// The button of the word disappears: without the focus in the field, the arrows would do nothing.
function tryWord(word) {
  query.value = word
  input.value.focus()
}
// The answer of a command, until the next word.
const done = ref('')
watch([query, open], () => { done.value = '' })

const results = computed(() => search(query.value).map(e => ({
  ...e,
  // The palette keeps the chosen result if it finds its value again. With the query
  // in the value, a new word always chooses the first one.
  value: `${e.id} ${query.value}`,
  onClick: event => select(e, event),
})))
const status = computed(() => {
  if (done.value) return done.value
  if (!query.value.trim()) return ''
  const n = results.value.length
  return n ? (n === 1 ? t('ui.search.one') : t('ui.search.many', { n })) : t('ui.search.none')
})

async function select({ command, href }, event) {
  if (command === 'lang') location.href = otherPage.href
  else if (command === 'email') {
    const { email } = tm('profile')
    try {
      await navigator.clipboard.writeText(email)
      done.value = t('ui.search.copied')
    } catch {
      done.value = t('ui.search.notCopied', { email })
    }
  }
  else if (command) setMode(command)
  // A click follows the link by itself. Enter is pressed in the field.
  else if (event.type === 'keydown') window.open(href, href.startsWith('http') ? '_blank' : '_self', 'noopener')
}
// After a command the search stays open: the page changes behind it. Not for the other
// language, or going back would show the search still open.
function onSelect({ item, preventDefault }) {
  if (item.command && item.command !== 'lang') preventDefault()
}

// The search as a query, in the language of the songs and of the footer. A command has its own.
function toSql(chosen) {
  if (chosen?.sql) return highlight(chosen.sql)
  const words = query.value.trim().split(/\s+/).filter(Boolean)
  const where = words.map(w => `text ILIKE '%${w.replaceAll("'", "''")}%'`).join(' AND ')
  return highlight(`SELECT title FROM portfolio WHERE ${where || "kind = 'project'"};`)
}
// Inside the palette, to know which result is chosen.
const QueryLine = {
  setup() {
    const { selectedIndex } = inject(Symbol.for('vuetify:command-palette'))
    return () => h('pre', { 'class': 'sql', 'aria-hidden': 'true' }, h('code',
      toSql(results.value[selectedIndex.value]).map(p => h('span', { class: p.type }, p.text))))
  },
}
</script>

<template>
  <!-- Its own way to block the page would undo the jump to a result of the same page: see the style. -->
  <v-command-palette v-model="open" v-model:search="query" :items="results" no-filter max-width="44rem"
    offset-top="min(12vh, 7rem)" z-index="2460" scroll-strategy="none" :aria-label="t('ui.search.label')"
    :list-props="{ role: 'listbox', 'aria-label': t('ui.search.label'), bgColor: 'transparent' }" @before-select="onSelect">
    <template #input="{ props: field }">
      <div class="search-bar">
        <v-icon :icon="mdiMagnify" />
        <input ref="input" v-bind="field" v-model="query" type="text" :aria-label="t('ui.search.label')" :placeholder="t('ui.search.placeholder')"
          autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
        <button type="button" class="close" :aria-label="t('ui.search.clear')" @click="open = false"><v-icon :icon="mdiClose" /></button>
      </div>
    </template>

    <template #list.prepend>
      <p class="status" role="status">{{ status }}</p>
      <div v-if="!results.length || !query.trim()" class="tries">
        <span>{{ t('ui.search.try') }}</span>
        <button v-for="w in tm('ui.search.tries')" :key="w" type="button" @click="tryWord(w)">{{ w }}</button>
      </div>
    </template>
    <!-- The status says it. -->
    <template #no-data><span /></template>

    <template #item="{ item: r, props: row }">
      <v-list-item :index="row.index" :value="r.value" role="option" :href="r.href" :target="r.href?.startsWith('http') ? '_blank' : undefined" rel="noopener"
        :class="r.hue && `hue-${r.hue}`" @click="row.onClick">
        <span class="top">
          <v-icon v-if="r.command" :icon="icons[r.command]" size="18" /><i v-else class="dot" />
          <b :lang="r.command === 'lang' ? otherPage.lang : undefined"><component :is="p.hit ? 'mark' : 'span'" v-for="(p, i) in mark(r.title, r.terms)" :key="i">{{ p.text }}</component></b>
          <span class="kind">{{ t(`ui.search.kinds.${r.kind}`) }}</span>
        </span>
        <span v-if="r.note" class="note">{{ keepDots(r.note) }}</span>
        <span v-if="r.excerpt" class="excerpt"><component :is="p.hit ? 'mark' : 'span'" v-for="(p, i) in mark(r.excerpt, r.terms)" :key="i">{{ p.text }}</component></span>
      </v-list-item>
    </template>

    <template #append><QueryLine /></template>
  </v-command-palette>
</template>

<!-- Not scoped: the palette is at the end of the document, and most of it is from Vuetify. -->
<style>
/* The page fades into its own background. */
.v-command-palette > .v-overlay__scrim { background: var(--paper); opacity: 0.82; }
html:has(.v-command-palette.v-overlay--active) { overflow: hidden; scrollbar-gutter: stable; }

.v-command-palette {
  > .v-overlay__content > .v-sheet { overflow: hidden; border: 1px solid var(--rule); border-radius: 10px; background: var(--paper); color: var(--ink); font-family: var(--sans); box-shadow: 0 18px 50px rgb(0 0 0 / 0.22); }
  .v-command-palette__input-container { padding: 0; }
  .v-command-palette__content { flex: 1; overscroll-behavior: contain; }
  .v-command-palette__no-data { padding: 6px; }

  .search-bar { display: flex; align-items: center; gap: 12px; padding: 0 8px 0 18px; border-bottom: 1px solid var(--rule); color: var(--accent); }
  .search-bar input { flex: 1; min-width: 0; min-height: 3.75rem; border: 0; background: none; color: var(--ink); font: 1.25rem var(--sans); outline: none; }
  .search-bar input::placeholder { color: var(--ink-soft); opacity: 1; }
  .search-bar:has(input:focus) { box-shadow: inset 0 -2px var(--accent); }
  .close { display: grid; place-items: center; width: 44px; height: 44px; border: 0; background: none; color: var(--ink-soft); cursor: pointer; }
  .close:hover { color: var(--accent); }

  .status:not(:empty) { padding: 14px 18px 0; font-size: 0.875rem; color: var(--ink-soft); }
  .tries { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 14px 18px 0; font-size: 0.9375rem; }
  .tries span { color: var(--ink-soft); }
  .tries button { min-height: 44px; padding: 0 12px; border: 1px solid var(--rule); border-radius: 8px; background: none; color: var(--ink); font: inherit; cursor: pointer; }
  .tries button:hover { border-color: var(--accent); }

  .v-list.v-list { padding: 8px 0 12px; background: none; overflow: visible; color: var(--ink); }
  .v-list-item { min-height: 48px; padding: 12px 18px; border-radius: 0; color: var(--ink); text-decoration: none; }
  .v-list-item + .v-list-item { border-top: 1px solid var(--rule); }
  .v-list-item__overlay, .v-list-item.v-list-item::after { display: none; }
  .v-list-item:hover, .v-list-item--focus-visible { background: var(--paper2); }
  .v-list-item--focus-visible .kind::after { content: ' ↵'; content: ' ↵' / ''; color: var(--accent); }
  .v-list-item__content > span { display: block; }

  .v-list-item__content > .top { display: flex; align-items: baseline; }
  /* The colour of the project; the rest of the site has the one of the brand. */
  .dot { flex: none; width: 0.75rem; height: 0.75rem; margin-right: 1rem; border-radius: 3px; background: var(--accent); }
  .top .v-icon { align-self: center; margin-inline: -3px 0.75rem; color: var(--accent); }
  /* A long word with large text must not push the kind out. */
  .top b { flex: 1; min-width: 0; overflow-wrap: anywhere; font: 500 1.1875rem/1.3 var(--serif); letter-spacing: -0.01em; }
  .kind { flex: none; margin-left: 16px; font-size: 0.8125rem; color: var(--ink-soft); }
  .note, .excerpt { margin: 2px 0 0 1.75rem; overflow-wrap: anywhere; line-height: 1.5; }
  .note { font-size: 0.875rem; color: var(--ink-soft); }
  .excerpt { font-size: 0.9375rem; color: var(--ink-soft); }
  mark { background: none; color: var(--ink); font-weight: 600; text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: 2px; text-underline-offset: 0.2em; }
  .top mark { font-weight: inherit; }
  [class*="hue-"] {
    .dot { background: var(--accent2); }
    .note { color: var(--accent2); }
    mark { text-decoration-color: var(--accent2); }
  }

  .sql { flex: none; margin: 0; padding: 12px 18px; overflow: hidden; background: var(--code-bg); color: var(--code-fg); font: 0.8125rem/1.5 'JetBrains Mono', monospace; font-variant-ligatures: none; text-overflow: ellipsis; white-space: nowrap; }
  .sql code { all: unset; }
}

@media (max-width: 600px) {
  .v-command-palette {
    > .v-overlay__content { width: 100vw; max-width: none; height: 100dvh; max-height: none; }
    > .v-overlay__content > .v-sheet { height: 100%; max-height: none; margin-block-start: 0; border: 0; border-radius: 0; }
    .sql { white-space: pre-wrap; padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
  }
}
/* A phone with very large text: the title needs the whole line, and the results the space of the query. */
@media (max-width: 16em) {
  .v-command-palette {
    .v-list-item__content > .top { flex-wrap: wrap; }
    .top b { flex-basis: calc(100% - 1.75rem); }
    .kind { margin-left: 1.75rem; }
    .sql { display: none; }
  }
}
</style>
