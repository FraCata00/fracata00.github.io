<script setup>
import { mdiClose, mdiOpenInNew } from '@mdi/js'
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import CaseStudy from './CaseStudy.vue'
import PackageLinks from './components/PackageLinks.vue'
import PlacesMap from './components/PlacesMap.vue'
import { keepDots } from './keepDots'
import { loadPlaces, searchPlaces, topRegion } from './places'

const { t, tm, locale } = useI18n()
const study = tm('italianPlaces')
const API = 'https://djangoistat.koyeb.app/comuni_italiani/comuni/?search=roma'

const places = shallowRef([])
const failed = ref(false)
const query = ref('')
const word = computed(() => query.value.trim())
const matches = computed(() => (word.value ? searchPlaces(places.value, word.value) : places.value))

// A place chosen from the list or the map stays alone until the next search.
const chosen = shallowRef(null)
const pointed = shallowRef(null)
const found = computed(() => (chosen.value ? [chosen.value] : matches.value))
function search(text) {
  query.value = text
  chosen.value = pointed.value = null
}
function choose(place) {
  search(place.name)
  chosen.value = place
}

// What was typed before the scripts were ready: Vue empties the field when it starts.
const typed = typeof document === 'undefined' ? '' : document.getElementById('places-search')?.value
onMounted(async () => {
  if (typed) search(typed)
  try {
    places.value = await loadPlaces()
  } catch {
    failed.value = true
  }
})

const ROWS = 4
const number = n => n.toLocaleString(locale.value, { useGrouping: 'always' })
const status = computed(() => {
  const say = (key, values = {}) => t(`italianPlaces.search.${key}`, values)
  if (failed.value) return say('failed')
  if (!word.value) return say('all', { n: number(7894) })
  if (!places.value.length) return say('loading')
  const n = found.value.length
  if (!n) return say('none')
  if (n === 1) return `${found.value[0].name}, ${found.value[0].province.region}`
  // With few results, or spread over the country, the region says nothing.
  const { region, share } = topRegion(found.value)
  return say('many', { n: number(n) }) + (n >= 10 && share >= 40 ? ` ${say('region', { region, share })}` : '')
})
</script>

<template>
  <CaseStudy name="italianPlaces" :from="{ id: 'oss', title: 'openSource' }">
    <template #header>
      <div class="hero">
        <div class="intro">
          <h1 class="display">{{ study.title }}</h1>
          <p class="ctx">{{ keepDots(study.ctx) }}</p>
          <p class="lede">{{ study.summary }}</p>
        </div>

        <div class="search">
          <label for="places-search">{{ study.search.label }}</label>
          <v-text-field id="places-search" type="search" class="field-search" :model-value="query" :placeholder="study.search.placeholder"
            variant="outlined" color="var(--accent2)" base-color="var(--accent2)" hide-details clearable persistent-clear
            autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" @update:model-value="search($event ?? '')">
            <!-- The one of Vuetify has an English label and cannot be reached with the keyboard. -->
            <template #clear="{ props: clear }">
              <button v-bind="clear" type="button" class="clear" tabindex="0" :aria-label="study.search.clear"><v-icon :icon="mdiClose" /></button>
            </template>
          </v-text-field>
          <div class="tries">
            <button v-for="w in study.search.tries" :key="w" type="button" :aria-pressed="query === w" @click="search(query === w ? '' : w)">{{ w }}</button>
          </div>
          <p class="hint">{{ study.search.hint }}</p>
          <p class="status" role="status">{{ status }}</p>
        </div>

        <div class="results">
          <ul v-if="word">
            <li v-for="p in found.slice(0, ROWS)" :key="p.code">
              <button type="button" @click="choose(p)" @pointerenter="pointed = p" @pointerleave="pointed = null" @focus="pointed = p" @blur="pointed = null">
                <b>{{ p.name }}</b><span>{{ p.province.name }} ({{ p.province.sign }})</span><span class="code">{{ p.code }}</span>
              </button>
            </li>
          </ul>
          <p v-if="word && found.length > ROWS" class="small">{{ t('italianPlaces.search.first', { rows: ROWS, n: number(found.length) }) }}</p>
        </div>

        <div class="italy">
          <PlacesMap :places="places" :found="found" :active="pointed ?? chosen" :label="study.search.map" @point="pointed = $event" @pick="choose" />
          <p class="small source">{{ study.search.source }}</p>
        </div>
      </div>
    </template>

    <template #before-how>
      <section>
        <h2 class="display">{{ t('ui.sections.usedIn') }}</h2>
        <p class="claim">{{ study.usedIn.text }}</p>
        <dl class="apps">
          <div v-for="u in study.usedIn.apps" :key="u.name"><dt>{{ u.name }}</dt><dd>{{ u.use }}</dd></div>
        </dl>
      </section>
    </template>

    <template #how>
      <pre tabindex="0" class="run">$ python manage.py import_istat_data
<b lang="it">Comuni creati: 7894, aggiornati: 0</b>

$ python manage.py import_istat_data
<b lang="it">Comuni creati: 0, aggiornati: 7894</b></pre>
      <p class="small">{{ study.runs }}</p>
      <div class="package"><PackageLinks :install="study.install" :actions="study.actions" /></div>
    </template>

    <template #after-decisions>
      <section>
        <h2 class="display">{{ study.api.title }}</h2>
        <div class="api">
          <p>{{ study.api.text }}</p>
          <div>
            <div class="call">
              <a :href="API" target="_blank" rel="noopener"><b>GET</b> /comuni_italiani/comuni/<span>?search=<b>roma</b></span><v-icon :icon="mdiOpenInNew" size="18" /></a>
              <pre tabindex="0">{
  <span class="tt">"denomination"</span>: <span class="ts">"Roma"</span>,
  <span class="tt">"code"</span>: <span class="ts">"058091"</span>,
  <span class="tt">"province"</span>: {
    <span class="tt">"denomination"</span>: <span class="ts">"Roma"</span>,
    <span class="tt">"auto_code"</span>: <span class="ts">"RM"</span>
  }
}</pre>
            </div>
            <p class="small">{{ study.api.note }}</p>
          </div>
        </div>
      </section>
    </template>
  </CaseStudy>
</template>

<style scoped>
.hero { display: grid; grid-template: auto auto 1fr / minmax(0, 1fr) minmax(0, 29rem); grid-template-areas: 'intro italy' 'search italy' 'results italy'; column-gap: clamp(28px, 5vw, 4rem); }
.intro { grid-area: intro; }
.search { grid-area: search; margin-top: 28px; }
.results { grid-area: results; }
.italy { grid-area: italy; align-self: start; }
h1 { font-size: clamp(2.0625rem, 1.0625rem + 4.3vw, 3.5rem); line-height: 1.04; text-wrap: balance; }

label { display: block; margin-bottom: 6px; font-weight: 600; }
.field-search :deep(.v-field__outline) { --v-field-border-width: 2px; --v-field-border-opacity: 1; }
.field-search :deep(.v-field) { border-radius: 8px; background: var(--screen); color: var(--ink); font-size: 1.25rem; }
.field-search :deep(.v-field--focused) { outline: 3px solid color-mix(in srgb, var(--accent2) 35%, transparent); }
.field-search :deep(input) { opacity: 1; caret-color: var(--accent2); }
.field-search :deep(input::placeholder) { color: var(--ink-soft); opacity: 1; }
.field-search :deep(.v-field__clearable) { overflow: visible; }
.clear { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -8px; border: 0; background: none; color: var(--ink-soft); cursor: pointer; }
.clear:hover { color: var(--accent2); }
.tries { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.tries button { min-height: 44px; padding: 0 14px; border: 1px solid var(--rule); border-radius: 8px; background: none; color: var(--ink); cursor: pointer; transition: border-color 0.2s; }
.tries button:hover { border-color: var(--accent2); }
.tries [aria-pressed='true'] { border-color: var(--accent2); background: var(--accent2); color: var(--paper); }
.status { margin-top: 16px; font-weight: 600; }
.hint { margin-top: 12px; color: var(--ink-soft); }
/* Room for all the rows: what is below does not move while typing. */
.results { min-height: 14rem; }
.results ul { margin-top: 6px; padding: 0; list-style: none; }
.results button { display: grid; grid-template-columns: 1.3fr 1fr auto; gap: 12px; align-items: center; width: 100%; min-height: 2.875rem; padding: 4px 0; border: 0; border-top: 1px solid var(--rule); background: none; color: var(--ink); font-size: 1rem; line-height: 1.3; text-align: left; cursor: pointer; }
.results button:hover b { color: var(--accent2); }
.results b { font-weight: 600; }
.results span { color: var(--ink-soft); }
.code { font-variant-numeric: tabular-nums; }
.small { margin-top: 12px; font-size: 0.875rem; color: var(--ink-soft); }

pre { overflow-x: auto; padding: 18px 20px; border-radius: 10px; background: var(--code-bg); color: var(--code-fg); font: 0.8438rem/1.65 'JetBrains Mono', monospace; font-variant-ligatures: none; }

/* Only the results stand out. */
.run { max-width: 40rem; margin-top: 24px; color: #a89984; }
.run b { color: var(--code-fg); font-weight: 400; }

h2 { margin-bottom: 32px; }
.claim { font-size: clamp(1.1875rem, 2.4vw, 1.5rem); font-weight: 500; line-height: 1.4; }
.api { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr)); gap: 24px clamp(28px, 5vw, 4rem); }
/* The address and, under it, its answer. */
.call { border-radius: 10px; background: var(--code-bg); }
.call a { display: block; position: relative; padding: 14px 48px 14px 20px; border-radius: 10px 10px 0 0; border-bottom: 1px solid #3c3836; color: var(--code-fg); font: 0.8438rem/1.65 'JetBrains Mono', monospace; font-variant-ligatures: none; text-decoration: none; }
.call :focus-visible { outline-color: #fabd2f; outline-offset: -3px; }
.call a:hover { background: #282828; }
.call a span { display: inline-block; }
.call b { color: #b8bb26; font-weight: 400; }
.call .v-icon { position: absolute; top: 16px; right: 18px; color: #a89984; }
.package { max-width: 40rem; margin-top: 24px; }
.apps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr)); gap: 24px clamp(28px, 5vw, 4rem); margin-top: 24px; }
.apps dt { font-family: var(--serif); font-size: 1.5rem; font-weight: 500; line-height: 1.2; text-wrap: balance; }
.apps dd { margin: 8px 0 0; text-wrap: pretty; }

/* In rem, so that it also works with a larger text in the browser. */
@media (max-width: 67rem) {
  .hero { grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); }
}
@media (max-width: 62rem) {
  .hero { grid-template: none / minmax(0, 1fr); grid-template-areas: 'intro' 'search' 'italy' 'results' 'source'; }
  /* The map and its note are apart, with the results between them. */
  .italy { display: contents; }
  .map { grid-area: italy; width: 100%; max-width: 29rem; margin: 16px auto; }
  .source { grid-area: source; }
  .results { min-height: 0; }
  /* One or two lines, the map stays where it is. */
  .status { min-height: 2lh; }
}
@media (max-width: 600px) {
  pre { padding: 14px; font-size: 0.8125rem; }
  .call a { padding-left: 14px; font-size: 0.8125rem; }
}
</style>
