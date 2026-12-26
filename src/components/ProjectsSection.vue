<script setup>
import { useI18n } from 'vue-i18n'
import * as code from '../data/code'
import { shots } from '../shots'
import { keepDots } from '../keepDots'
import CodeReveal from './CodeReveal.vue'
import MockAssignments from './MockAssignments.vue'
import MockChart from './MockChart.vue'
import MockPhones from './MockPhones.vue'
import MockRecording from './MockRecording.vue'
import RealShot from './RealShot.vue'
import TechDetails from './TechDetails.vue'

const { t, tm } = useI18n()

const screens = {
  assignments: { mock: MockAssignments, code: code.acceptCode },
  phones: { mock: MockPhones, code: code.callCode },
  chart: { mock: MockChart, code: code.correctCode },
  recording: { mock: MockRecording, code: code.findLiveCode },
}
</script>

<template>
  <section id="work">
    <h2 class="only-read">{{ t('ui.sections.projects') }}</h2>
    <article v-for="p in tm('projects')" :key="p.title" class="project" :class="`hue-${p.mock}`">
      <h3 class="display title">{{ p.title }}</h3>
      <p class="ctx">{{ keepDots(p.ctx) }}</p>
      <p class="lede">{{ p.summary }}</p>

      <div class="shot">
        <CodeReveal :code="screens[p.mock].code" :title="p.title" :label="t('ui.code.label', { title: p.title })" :note="shots[p.mock] ? t('realScreens.note') : p.note">
          <RealShot v-if="shots[p.mock]" :shot="shots[p.mock].main" :alt="t(`realScreens.${p.mock}.main`)" />
          <component :is="screens[p.mock].mock" v-else />
        </CodeReveal>
      </div>

      <div class="body">
        <div>
          <h4>{{ t('ui.myPart') }}</h4>
          <p>{{ p.part }}</p>
          <v-btn v-if="p.page" class="more" :href="p.page" variant="outlined" size="large" :aria-label="`${t('ui.readCase')}: ${p.title}`">
            {{ t('ui.readCase') }}
          </v-btn>
        </div>
        <div>
          <h4>{{ t('ui.built') }}</h4>
          <ul class="marks">
            <li v-for="b in p.built" :key="b">{{ b }}</li>
          </ul>
          <p class="stack">{{ keepDots(p.stack.join(' · ')) }}</p>
        </div>
      </div>
      <TechDetails v-if="p.details" :items="p.details" />
    </article>
  </section>
</template>

<style scoped>
section { padding: 0; }
.project { padding: clamp(48px, 6vw, 88px) 0; }
.title { max-width: 20ch; }
.shot { margin: 32px 0 26px; }
.body { display: grid; grid-template-columns: 1fr 1.35fr; gap: 26px 56px; }
h4 { font-size: 1.0625rem; font-weight: 600; margin-bottom: 6px; }
/* The project's colour: orange is for the brand and the contacts. */
.more.v-btn { margin-top: 22px; color: var(--accent2) !important; }
.stack { margin-top: 10px; font-size: 0.9375rem; color: var(--ink-soft); }

@media (max-width: 768px) {
  .body { grid-template-columns: minmax(0, 1fr); }
}
</style>
