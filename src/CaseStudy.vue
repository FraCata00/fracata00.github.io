<script setup>
import { useI18n } from 'vue-i18n'
import PageShell from './components/PageShell.vue'
import FlowDiagram from './components/FlowDiagram.vue'
import MockAssignments from './components/MockAssignments.vue'
import MockChart from './components/MockChart.vue'
import MockCorrection from './components/MockCorrection.vue'
import MockPayment from './components/MockPayment.vue'
import MockPhones from './components/MockPhones.vue'
import MockRecording from './components/MockRecording.vue'
import TechDetails from './components/TechDetails.vue'
import ContactFooter from './components/ContactFooter.vue'

// `name` is the key of a case study in data/.
const props = defineProps({ name: { type: String, required: true } })

const { t, tm } = useI18n()
const study = tm(props.name)

const home = '../../'

// The case study after this one, in the order of the home page. The last leads to the first.
const pages = tm('projects').filter(p => p.page)
const slug = props.name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)
const next = pages[(pages.findIndex(p => p.page.endsWith(`/${slug}/`)) + 1) % pages.length]

const mocks = {
  assignments: MockAssignments,
  payment: MockPayment,
  chart: MockChart,
  correction: MockCorrection,
  phones: MockPhones,
  recording: MockRecording,
}
</script>

<template>
  <PageShell :home="home">
    <header class="top">
      <a class="back" :href="`${home}#work`">{{ t('ui.allProjects') }}</a>
      <p class="ctx">{{ study.ctx }}</p>
      <h1 class="display">{{ study.title }}</h1>
      <p class="lede">{{ study.summary }}</p>
      <div class="shot">
        <component :is="mocks[study.mock]" />
        <p class="note">{{ study.note }}</p>
      </div>
    </header>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> {{ t('ui.sections.how') }}</h2>
      <FlowDiagram :steps="study.flow.steps" :results="study.flow.results" />
      <p class="after">{{ study.flow.text }}</p>
    </section>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> {{ t('ui.myPart') }}</h2>
      <p>{{ study.part }}</p>
    </section>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> {{ t('ui.sections.decisions') }}</h2>
      <article v-for="d in study.decisions" :key="d.title" class="decision">
        <h3 class="display">{{ d.title }}</h3>
        <p>{{ d.problem }}</p>
        <p><b>{{ t('ui.so') }}</b> {{ d.so }}</p>
        <p v-if="d.trade"><b>{{ d.trade.label }}</b> {{ d.trade.text }}</p>
        <div v-if="d.mock" class="shot">
          <component :is="mocks[d.mock]" />
          <p class="note">{{ study.note }}</p>
        </div>
      </article>
    </section>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> {{ t('ui.sections.also') }}</h2>
      <ul>
        <li v-for="a in study.also" :key="a">{{ a }}</li>
      </ul>
      <p class="stack">{{ study.stack.join(' · ') }}</p>
      <TechDetails :items="study.details" />
    </section>

    <nav v-reveal class="next" :aria-label="t('ui.nextProject')">
      <a :href="home + next.page.slice(2)">
        <span class="next-label">{{ t('ui.nextProject') }}</span>
        <span class="display next-title">{{ next.title }} <span class="arrow" aria-hidden="true">→</span></span>
        <span class="next-ctx">{{ next.ctx }}</span>
      </a>
    </nav>

    <ContactFooter />
  </PageShell>
</template>

<style scoped>
.top { padding: clamp(24px, 5vw, 44px) 0 48px; }
.back {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-bottom: 18px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13.5px;
}
.ctx { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent2); margin-bottom: 12px; }
h1 { font-size: clamp(32px, 7vw, 60px); line-height: 1.08; margin-bottom: 20px; text-wrap: balance; }
section > p, .decision > p { max-width: 66ch; }
.shot { margin-top: 36px; }
.note { margin-top: 14px; font-size: 13px; color: var(--ink-soft); text-align: center; }
.after { margin-top: 26px; }

.decision + .decision { margin-top: 44px; padding-top: 40px; border-top: 1px dotted var(--rule); }
h3 { font-size: clamp(24px, 4vw, 32px); line-height: 1.15; margin-bottom: 14px; text-wrap: balance; }
.decision p + p { margin-top: 12px; }
.decision b { font-weight: 600; color: var(--accent2); }

ul { list-style: none; padding: 0; margin: 0; max-width: 66ch; }
li { position: relative; padding: 0 0 8px 20px; }
li::before { content: '→'; position: absolute; left: 0; color: var(--accent); }
.stack { margin-top: 14px; font-family: 'JetBrains Mono', monospace; font-size: 13.5px; color: var(--ink-soft); }

.next { padding: clamp(40px, 8vw, 62px) 0; }
.next a { display: grid; gap: 10px; color: var(--ink); }
.next a:hover { text-decoration: none; }
.next a:hover .next-title { color: var(--accent); }
.next-label, .next-ctx { font-family: 'JetBrains Mono', monospace; font-size: 13px; }
.next-label { color: var(--accent); }
.next-ctx { color: var(--ink-soft); }
.next-title { font-size: clamp(26px, 4.5vw, 40px); line-height: 1.15; text-wrap: balance; }
.arrow { color: var(--accent); }

@media (max-width: 600px) {
  .top { padding-bottom: 36px; }
  .shot { margin-top: 26px; }
}
</style>
