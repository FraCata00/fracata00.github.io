<script setup>
import { mdiClose } from '@mdi/js'
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import CaseStudy from './CaseStudy.vue'
import PackageLinks from './components/PackageLinks.vue'
import PlacesMap from './components/PlacesMap.vue'
import { keepDots } from './keepDots'
import { cleanQuery, loadPlaces, searchPlaces, topRegion } from './places'

const { t, tm, locale } = useI18n()
const study = tm('italianPlaces')
const API = 'https://djangoistat.koyeb.app/comuni_italiani/comuni/'

const places = shallowRef([])
const failed = ref(false)
const query = ref('')
const word = computed(() => cleanQuery(query.value))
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

onMounted(async () => {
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
  if (!places.value.length || !word.value) return say('all', { n: number(7896) })
  const n = found.value.length
  if (!n) return say('none')
  if (n === 1) return `${found.value[0].name}, ${found.value[0].province.region}`
  // With few results, or spread over the country, the region says nothing.
  const { region, share } = topRegion(found.value)
  return say('many', { n: number(n) }) + (n >= 10 && share >= 40 ? ` ${say('region', { region, share })}` : '')
})

// The answer of the API to the same search, or to "roma" before there is one.
const ROMA = { name: 'Roma', code: '058091', province: { name: 'Roma', sign: 'RM' } }
const answer = computed(() => {
  const searching = places.value.length && word.value
  const text = searching ? word.value : 'roma'
  const first = searching ? chosen.value ?? matches.value[0] : ROMA
  return {
    path: `/comuni_italiani/comuni/?search=${text}`,
    href: `${API}?search=${encodeURIComponent(text)}`,
    json: JSON.stringify({
      count: searching ? matches.value.length : 42,
      results: first ? [{
        denomination: first.name,
        code: first.code,
        province: { denomination: first.province.name, auto_code: first.province.sign },
      }] : [],
    }, null, 2),
  }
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
          <p class="status" role="status">{{ status }}</p>
          <p v-if="!word" class="hint">{{ study.search.hint }}</p>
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
      <div class="runs">
        <figure v-for="r in study.runs.items" :key="r.title">
          <figcaption>{{ r.title }}</figcaption>
          <pre tabindex="0" class="run">$ python manage.py import_istat_data --force
Downloading ISTAT data...
Parsed 7896 records
Regioni: 20
Province: 107
<b>Comuni creati: {{ r.created }}, aggiornati: {{ r.updated }}</b>
Import completato.</pre>
        </figure>
      </div>
      <p class="small">{{ study.runs.note }}</p>
      <div class="package"><PackageLinks :install="study.install" :actions="study.actions" /></div>
    </template>

    <template #after-decisions>
      <section>
        <h2 class="display">{{ study.api.title }}</h2>
        <div class="api">
          <div>
            <p>{{ study.api.text }}</p>
          </div>
          <div>
            <pre tabindex="0"><span class="tk">GET</span> {{ answer.path }}

{{ answer.json }}</pre>
            <p class="small">{{ study.api.note }} <a :href="answer.href" target="_blank" rel="noopener">{{ study.api.open }}</a></p>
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
.clear { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -8px; border: 0; background: none; color: var(--ink-soft); cursor: pointer; }
.clear:hover { color: var(--accent2); }
.tries { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.tries button { min-height: 44px; padding: 0 14px; border: 1px solid var(--rule); border-radius: 8px; background: none; color: var(--ink); cursor: pointer; transition: border-color 0.2s; }
.tries button:hover { border-color: var(--accent2); }
.tries [aria-pressed='true'] { border-color: var(--accent2); background: var(--accent2); color: var(--paper); }
.status { margin-top: 16px; font-weight: 600; }
.hint { color: var(--ink-soft); }
/* Room for all the rows: what is below does not move while typing. */
.results { min-height: 14rem; }
.results ul { margin-top: 6px; padding: 0; list-style: none; }
.results button { display: grid; grid-template-columns: 1.3fr 1fr auto; gap: 12px; align-items: center; width: 100%; min-height: 2.875rem; padding: 4px 0; border: 0; border-top: 1px solid var(--rule); background: none; color: var(--ink); font-size: 1rem; line-height: 1.3; text-align: left; cursor: pointer; }
.results button:hover b { color: var(--accent2); }
.results b { font-weight: 600; }
.results span { color: var(--ink-soft); }
.code { font-variant-numeric: tabular-nums; }
.small { margin-top: 12px; font-size: 0.875rem; color: var(--ink-soft); }
.small a { text-decoration: underline; text-underline-offset: 3px; }

.runs { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: 24px; margin-top: 36px; }
.runs figure { min-width: 0; margin: 0; }
figcaption { margin-bottom: 10px; font-weight: 600; }
pre { overflow-x: auto; padding: 18px 20px; border-radius: 10px; background: var(--code-bg); color: var(--code-fg); font: 0.8438rem/1.65 'JetBrains Mono', monospace; font-variant-ligatures: none; }

/* Only the line that changes stands out. */
.run { color: #a89984; }
.run b { color: var(--code-fg); font-weight: 400; }

h2 { margin-bottom: 32px; }
.claim { font-size: clamp(1.1875rem, 2.4vw, 1.5rem); font-weight: 500; line-height: 1.4; }
.api { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 32px clamp(28px, 5vw, 4rem); }
.api pre { min-height: 17.5rem; }
.package { max-width: 40rem; margin-top: 24px; }
.apps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr)); gap: 24px clamp(28px, 5vw, 4rem); margin-top: 24px; }
.apps dt { font-family: var(--serif); font-size: 1.5rem; font-weight: 500; line-height: 1.2; text-wrap: balance; }
.apps dd { margin: 8px 0 0; }

@media (max-width: 860px) {
  .hero { grid-template: none / minmax(0, 1fr); grid-template-areas: 'intro' 'search' 'italy' 'results' 'source'; }
  /* The map and its note are apart, with the results between them. */
  .italy { display: contents; }
  .map { grid-area: italy; width: 100%; max-width: 29rem; margin: 16px auto; }
  .source { grid-area: source; }
  .results { min-height: 0; }
  .api { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 600px) {
  pre { padding: 14px; font-size: 0.75rem; }
}
</style>
