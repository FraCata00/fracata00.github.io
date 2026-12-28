<script setup>
import { mdiArrowLeft } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import PageShell from './components/PageShell.vue'
import StoryScreen from './components/StoryScreen.vue'
import FlightMap from './components/FlightMap.vue'
import MusicQuery from './components/MusicQuery.vue'
import ContactFooter from './components/ContactFooter.vue'

const { t, tm } = useI18n()
const story = tm('story')
const home = '../'
</script>

<template>
  <PageShell :home="home" about>
    <header class="tw:pt-[clamp(16px,3vw,2rem)] tw:pb-[clamp(40px,5vw,4rem)]">
      <a class="tw:mb-4.5 tw:inline-flex tw:min-h-11 tw:items-center tw:gap-2 tw:font-medium" :href="home"><v-icon :icon="mdiArrowLeft" size="20" />Home</a>
      <h1 class="display tw:mb-5 tw:text-[clamp(2.0625rem,1.0625rem+4.3vw,4.5rem)]">{{ story.title }}</h1>
      <p class="lede">{{ story.lede }}</p>
    </header>

    <section>
      <ol class="timeline" role="list">
        <li v-for="(c, i) in story.chapters" :id="`chapter-${i + 1}`" :key="c.title">
          <div class="moment">
            <p class="when display">{{ c.when }}</p>
            <StoryScreen :step="i" />
          </div>
          <div>
            <h2 class="display tw:mb-4">{{ c.title }}</h2>
            <p v-for="p in c.text" :key="p" class="tw:not-first-of-type:mt-4">{{ p }}</p>
            <ul v-if="c.tags" class="tags" role="list">
              <li v-for="tag in c.tags" :key="tag">{{ tag }}</li>
            </ul>
            <v-btn v-if="c.page" class="tw:mt-5" :href="home + c.page" variant="outlined" size="large">{{ t('ui.readCase') }}</v-btn>
          </div>
        </li>
      </ol>
    </section>

    <section id="music" class="tw:grid tw:grid-cols-1 tw:gap-x-14 tw:gap-y-6.5 tw:min-[769px]:grid-cols-[1fr_1.35fr]">
      <div>
        <h2 class="display tw:mb-5">{{ story.music.title }}</h2>
        <p>{{ story.music.text }}</p>
      </div>
      <MusicQuery />
    </section>

    <section id="flights" class="band tw:grid tw:grid-cols-1 tw:items-center tw:gap-x-14 tw:gap-y-8 tw:min-[769px]:grid-cols-[1fr_1.35fr]">
      <div>
        <h2 class="display tw:mb-5">{{ story.flights.title }}</h2>
        <p v-for="p in story.flights.text" :key="p" class="tw:not-first:mt-4">{{ p }}</p>
      </div>
      <FlightMap />
    </section>

    <ContactFooter />
  </PageShell>
</template>

<style scoped>
/* The line runs in the gap between the two columns, or on the left on a small
   screen, from the first dot to the last. */
.timeline { --line: calc((100% - 3.5rem) / 2.35 + 1.75rem); --dot: 0.8em; list-style: none; padding: 0; }
.timeline > li { position: relative; display: grid; grid-template-columns: 1fr 1.35fr; column-gap: 3.5rem; padding-bottom: clamp(40px, 5vw, 4rem); }
.timeline > li:last-child { padding-bottom: 0; }
.timeline > li::before,
.timeline > li::after { content: ''; position: absolute; left: var(--line); transform: translateX(-50%); }
.timeline > li::before { top: var(--dot); bottom: calc(-1 * var(--dot)); width: 2px; background: var(--rule); }
.timeline > li:last-child::before { display: none; }
.timeline > li::after { top: var(--dot); width: 13px; height: 13px; border: 2px solid var(--accent); border-radius: 50%; background: var(--paper); }
.timeline > li:last-child::after { background: var(--accent); }
.moment { display: grid; justify-items: end; align-content: start; row-gap: 20px; }
.when { padding-top: 0.35em; font-size: 1.375rem; font-style: italic; color: var(--accent); }

.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; padding: 0; list-style: none; }
.tags li { padding: 3px 10px; border: 1px solid var(--rule); border-radius: 4px; background: var(--paper2); font-size: 0.9375rem; line-height: 1.5; }

@media (max-width: 680px) {
  .timeline { --line: 7px; --dot: 0.4em; }
  .timeline > li { grid-template-columns: minmax(0, 1fr); padding-left: 32px; }
  .timeline h2 { overflow-wrap: anywhere; }
  .moment { justify-items: start; row-gap: 14px; margin-bottom: 20px; }
  .when { padding-top: 0; font-size: 1.1875rem; }
}
</style>
