<script setup>
import { interpretingPlatform as c } from './data/portfolio'
import PageShell from './components/PageShell.vue'
import FlowDiagram from './components/FlowDiagram.vue'
import MockAssignments from './components/MockAssignments.vue'
import MockPayment from './components/MockPayment.vue'
import TechDetails from './components/TechDetails.vue'
import ContactFooter from './components/ContactFooter.vue'

const home = '../../'
</script>

<template>
  <PageShell :home="home">
    <header class="top">
      <a class="back" :href="`${home}#work`">← All projects</a>
      <p class="ctx">{{ c.ctx }}</p>
      <h1 class="display">{{ c.title }}</h1>
      <p class="lede">{{ c.summary }}</p>
      <div class="shot">
        <MockAssignments />
        <p class="note">{{ c.note }}</p>
      </div>
    </header>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> How it works</h2>
      <FlowDiagram :steps="c.flow.steps" :results="c.flow.results" />
      <p class="after">{{ c.flow.text }}</p>
    </section>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> My part</h2>
      <p>{{ c.part }}</p>
    </section>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> Decisions</h2>
      <article v-for="d in c.decisions" :key="d.title" class="decision">
        <h3 class="display">{{ d.title }}</h3>
        <p>{{ d.problem }}</p>
        <p><b>So</b> {{ d.so }}</p>
        <p v-if="d.trade"><b>{{ d.trade.label }}</b> {{ d.trade.text }}</p>
        <div v-if="d.mock === 'payment'" class="shot">
          <MockPayment />
          <p class="note">{{ c.note }}</p>
        </div>
      </article>
    </section>

    <section v-reveal>
      <h2 class="sec-label"><span class="n">§</span> Also on this project</h2>
      <ul>
        <li v-for="a in c.also" :key="a">{{ a }}</li>
      </ul>
      <p class="stack">{{ c.stack.join(' · ') }}</p>
      <TechDetails :items="c.details" />
    </section>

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
h2 { font-weight: 400; }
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

@media (max-width: 600px) {
  .top { padding-bottom: 36px; }
  .shot { margin-top: 26px; }
}
</style>
