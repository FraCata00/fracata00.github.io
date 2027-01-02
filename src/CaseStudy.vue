<script setup>
import { mdiArrowLeft, mdiArrowRight } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import PageShell from './components/PageShell.vue'
import FlowDiagram from './components/FlowDiagram.vue'
import MockCorrection from './components/MockCorrection.vue'
import MockPayment from './components/MockPayment.vue'
import MockRecording from './components/MockRecording.vue'
import RealShot from './components/RealShot.vue'
import TechDetails from './components/TechDetails.vue'
import ContactFooter from './components/ContactFooter.vue'
import { keepDots, stackLine } from './keepDots'
import { shots } from './shots'

// `name` is the key of a case study in data/.
const props = defineProps({
  name: { type: String, required: true },
  // The section of the home page that leads here, with its title in `ui.sections`.
  from: { type: Object, default: () => ({ id: 'work', title: '' }) },
})

const { t, tm } = useI18n()
const study = tm(props.name)
const real = shots[study.mock]

const home = '../../'

// The case study after this one, in the order of the home page. The last leads to the first.
const pages = tm('projects').filter(p => p.page)
const slug = props.name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)
const next = pages[(pages.findIndex(p => p.page.endsWith(`/${slug}/`)) + 1) % pages.length]

const mocks = {
  payment: MockPayment,
  correction: MockCorrection,
  recording: MockRecording,
}
</script>

<template>
  <PageShell :home="home" :class="`hue-${study.mock}`">
    <header class="top">
      <a class="back" :href="`${home}#${from.id}`"><v-icon :icon="mdiArrowLeft" size="20" />{{ from.title ? t(`ui.sections.${from.title}`) : t('ui.allProjects') }}</a>
      <!-- PlacesPage.vue has its own opening and more sections. -->
      <slot name="header">
        <h1 class="display">{{ study.title }}</h1>
        <p class="ctx">{{ keepDots(study.ctx) }}</p>
        <p class="lede">{{ study.summary }}</p>
        <div class="shot">
          <div class="field">
            <div>
              <RealShot v-if="real" eager :shot="real.main" :alt="t(`realScreens.${study.mock}.main`)" />
              <component :is="mocks[study.mock]" v-else />
            </div>
          </div>
          <p class="note">{{ real ? t('realScreens.noteStudy') : study.note }}</p>
        </div>
      </slot>
    </header>

    <slot name="before-how" />

    <section>
      <h2 class="display">{{ t('ui.sections.how') }}</h2>
      <FlowDiagram :steps="study.flow.steps" :results="study.flow.results" />
      <p class="after">{{ study.flow.text }}</p>
      <slot name="how" />
      <div v-if="real" class="shot">
        <div class="field"><div><RealShot :shot="real.second" :alt="t(`realScreens.${study.mock}.second`)" /></div></div>
        <p class="note">{{ t('realScreens.noteStudy') }}</p>
      </div>
    </section>

    <section>
      <h2 class="display">{{ t('ui.myPart') }}</h2>
      <p>{{ study.part }}</p>
    </section>

    <section>
      <h2 class="display">{{ t('ui.sections.decisions') }}</h2>
      <article v-for="(d, i) in study.decisions" :id="`decision-${i + 1}`" :key="d.title" class="decision">
        <h3 class="display">{{ d.title }}</h3>
        <p>{{ d.problem }}</p>
        <p><b>{{ t('ui.so') }}</b> {{ d.so }}</p>
        <p v-if="d.trade"><b>{{ d.trade.label }}</b> {{ d.trade.text }}</p>
        <div v-if="d.mock" class="shot">
          <div class="field"><div><component :is="mocks[d.mock]" /></div></div>
          <p class="note">{{ study.note }}</p>
        </div>
      </article>
    </section>

    <slot name="after-decisions" />

    <section>
      <h2 class="display">{{ t('ui.sections.also') }}</h2>
      <ul class="marks">
        <li v-for="a in study.also" :key="a">{{ a }}</li>
      </ul>
      <p class="stack">{{ stackLine(study.stack) }}</p>
      <TechDetails :items="study.details" />
    </section>

    <nav class="next" :class="`hue-${next.mock}`" :aria-label="t('ui.nextProject')">
      <a :href="home + next.page.slice(2)">
        <span class="next-label">{{ t('ui.nextProject') }}</span>
        <span class="display next-title">{{ next.title }} <v-icon class="arrow" :icon="mdiArrowRight" size="0.8em" /></span>
        <span class="next-ctx">{{ keepDots(next.ctx) }}</span>
      </a>
    </nav>

    <ContactFooter />
  </PageShell>
</template>

<style scoped>
.top { padding: clamp(16px, 3vw, 2rem) 0 clamp(40px, 5vw, 4rem); }
.back { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; margin-bottom: 18px; font-weight: 500; }
h1 { max-width: 18ch; font-size: clamp(2.0625rem, 1.0625rem + 4.3vw, 4.5rem); line-height: 1.04; text-wrap: balance; }
section > h2 { margin-bottom: 32px; }
section > p, .decision > p { max-width: 66ch; }
.shot { margin-top: 36px; }
.field > div { max-width: 53.75rem; margin: 0 auto; }
.note { margin-top: 12px; font-size: 0.875rem; color: var(--ink-soft); }
.after { margin-top: 26px; }

.decision + .decision { margin-top: 48px; padding-top: 44px; border-top: 1px solid var(--rule); }
h3 { font-size: clamp(1.5rem, 4vw, 2rem); line-height: 1.15; margin-bottom: 14px; text-wrap: balance; }
.decision p + p { margin-top: 12px; }
.decision b { font-weight: 600; color: var(--accent2); }

.marks { max-width: 66ch; }
.stack { margin-top: 14px; font-size: 0.9375rem; color: var(--ink-soft); }

.next { padding: clamp(40px, 6vw, 4.5rem) 0; }
.next a { display: grid; gap: 8px; color: var(--ink); }
.next a:hover { text-decoration: none; }
.next a:hover .next-title { color: var(--accent2); }
.next-label, .next-ctx { font-weight: 500; }
.next-ctx, .arrow { color: var(--accent2); }
.next-title { font-size: clamp(1.75rem, 4.5vw, 2.875rem); line-height: 1.1; text-wrap: balance; }
</style>
