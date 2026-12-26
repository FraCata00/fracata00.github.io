<script setup>
import { useI18n } from 'vue-i18n'
import MockAssignments from './MockAssignments.vue'
import MockChart from './MockChart.vue'
import MockPhones from './MockPhones.vue'
import MockRecording from './MockRecording.vue'
import TechDetails from './TechDetails.vue'

const { t, tm } = useI18n()

const mocks = { assignments: MockAssignments, phones: MockPhones, chart: MockChart, recording: MockRecording }
</script>

<template>
  <section id="work" v-reveal>
    <h2 class="sec-label"><span class="n">§</span> {{ t('ui.sections.projects') }}</h2>

    <article v-for="p in tm('projects')" :key="p.title" class="project" :class="p.mock === 'phones' ? 'with-phones' : 'with-window'">
      <div class="intro">
        <p class="ctx">{{ p.ctx }}</p>
        <h2 class="display">{{ p.title }}</h2>
        <p class="summary">{{ p.summary }}</p>
      </div>

      <div class="shot">
        <component :is="mocks[p.mock]" />
        <p class="note">{{ p.note }}</p>
      </div>

      <div class="body">
        <div>
          <h3>{{ t('ui.myPart') }}</h3>
          <p>{{ p.part }}</p>
        </div>
        <div>
          <h3>{{ t('ui.built') }}</h3>
          <ul>
            <li v-for="b in p.built" :key="b">{{ b }}</li>
          </ul>
        </div>
        <p class="stack">{{ p.stack.join(' · ') }}</p>
        <v-btn v-if="p.page" class="more" :href="p.page" color="primary" variant="outlined">{{ t('ui.readCase') }}</v-btn>
        <TechDetails v-if="p.details" :items="p.details" />
      </div>
    </article>
  </section>
</template>

<style scoped>
.project + .project { margin-top: 72px; padding-top: 64px; border-top: 1px solid var(--rule); }
.ctx { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent2); margin-bottom: 10px; }
.project h2 { font-size: clamp(28px, 5vw, 44px); line-height: 1.1; margin-bottom: 16px; text-wrap: balance; }
.summary { font-size: 19px; max-width: 62ch; color: var(--ink-soft); }
.shot { margin: 32px 0; }
.note { margin-top: 14px; font-size: 13px; color: var(--ink-soft); text-align: center; }
h3 { font-size: 16px; font-weight: 600; margin-bottom: 6px; }
ul { list-style: none; padding: 0; margin: 0; }
li { position: relative; padding: 0 0 8px 20px; }
li::before { content: '→'; position: absolute; left: 0; color: var(--accent); }
.stack { font-family: 'JetBrains Mono', monospace; font-size: 13.5px; color: var(--ink-soft); }
.more { justify-self: start; }

.with-window .body { display: grid; grid-template-columns: 2fr 3fr; gap: 20px 44px; }
.with-window .body > .stack, .with-window .body > .tech, .with-window .body > .more { grid-column: 1 / -1; margin-top: 0; }

.with-phones .body { display: grid; gap: 20px; }
@media (min-width: 769px) {
  .with-phones { display: grid; grid-template-columns: minmax(0, 1fr) 360px; column-gap: 44px; }
  .with-phones .shot { grid-column: 2; grid-row: 1 / span 2; margin: 0; align-self: center; }
  .with-phones .body { margin-top: 24px; align-content: start; }
}

@media (max-width: 768px) {
  .with-window .body { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 600px) {
  .summary { font-size: 17px; }
  .shot { margin: 26px 0; }
  .project + .project { margin-top: 44px; padding-top: 44px; }
}
</style>
