<script setup>
import { useI18n } from 'vue-i18n'
import * as code from '../data/code'
import { shots } from '../shots'
import { keepDots, stackLine } from '../keepDots'
import CodeReveal from './CodeReveal.vue'
import MockRecording from './MockRecording.vue'
import RealShot from './RealShot.vue'
import TechDetails from './TechDetails.vue'

const { t, tm } = useI18n()

// The open source package has its own section, further down.
const { title, ctx, mock } = tm('italianPlaces')
const index = [
  ...tm('projects').map(p => ({ title: p.title, ctx: p.ctx, mock: p.mock, href: `#${p.mock}` })),
  { title, ctx, mock, href: '#oss' },
]

const snippets = {
  assignments: code.acceptCode,
  phones: code.callCode,
  chart: code.correctCode,
  recording: code.findLiveCode,
}
</script>

<template>
  <section id="work" class="tw:p-0">
    <!-- With the class of a project, for the line that separates it from the first one. -->
    <div class="project tw:py-[clamp(48px,6vw,5.5rem)]">
      <h2 class="display">{{ t('ui.sections.projects') }}</h2>
      <ul class="index tw:mt-6.5 tw:list-none tw:border-b tw:border-rule">
        <li v-for="p in index" :key="p.href" :class="`hue-${p.mock}`">
          <a :href="p.href" class="tw:flex tw:items-baseline tw:gap-4 tw:border-t tw:border-rule tw:py-3.5 tw:text-ink">
            <span class="tw:flex tw:flex-1 tw:flex-col tw:gap-x-6 tw:gap-y-0.5 tw:min-[64em]:flex-row tw:min-[64em]:items-baseline tw:min-[64em]:justify-between">
              <b class="tw:font-serif tw:text-[clamp(1.25rem,1.0625rem+0.7vw,1.625rem)] tw:leading-[1.25] tw:font-medium tw:tracking-[-0.02em]">{{ p.title }}</b>
              <span class="tw:text-[0.9375rem] tw:text-ink-soft">{{ keepDots(p.ctx) }}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
    <article v-for="p in tm('projects')" :id="p.mock" :key="p.title" class="project tw:py-[clamp(48px,6vw,5.5rem)]" :class="`hue-${p.mock}`">
      <h3 class="display title tw:max-w-[20ch]">{{ p.title }}</h3>
      <p class="ctx">{{ keepDots(p.ctx) }}</p>
      <p class="lede">{{ p.summary }}</p>

      <div class="tw:mt-8 tw:mb-6.5">
        <CodeReveal :code="snippets[p.mock]" :title="p.title" :label="t('ui.code.label', { title: p.title })" :note="shots[p.mock] ? t('realScreens.note') : p.note">
          <RealShot v-if="shots[p.mock]" :shot="shots[p.mock].main" :alt="t(`realScreens.${p.mock}.main`)" />
          <MockRecording v-else />
        </CodeReveal>
      </div>

      <div class="tw:grid tw:grid-cols-1 tw:gap-x-14 tw:gap-y-6.5 tw:min-[769px]:grid-cols-[1fr_1.35fr]">
        <div>
          <h4 class="tw:mb-1.5 tw:text-[1.0625rem] tw:font-semibold">{{ t('ui.myPart') }}</h4>
          <p>{{ p.part }}</p>
          <!-- The project's colour: orange is for the brand and the contacts. -->
          <v-btn v-if="p.page" class="tw:mt-5.5 tw:text-accent2" :href="p.page" variant="outlined" size="large" :aria-label="`${t('ui.readCase')}: ${p.title}`">
            {{ t('ui.readCase') }}
          </v-btn>
        </div>
        <div>
          <h4 class="tw:mb-1.5 tw:text-[1.0625rem] tw:font-semibold">{{ t('ui.built') }}</h4>
          <ul class="marks">
            <li v-for="b in p.built" :key="b">{{ b }}</li>
          </ul>
          <p class="tw:mt-2.5 tw:text-[0.9375rem] tw:text-ink-soft">{{ stackLine(p.stack) }}</p>
        </div>
      </div>
      <TechDetails v-if="p.details" :items="p.details" />
    </article>
  </section>
</template>

<style scoped>
/* The colour of the project. */
.index a::before { content: ''; flex: none; width: 0.75rem; height: 0.75rem; border-radius: 3px; background: var(--accent2); }
.index a:hover { text-decoration: none; }
.index a:hover b { text-decoration: underline; text-underline-offset: 0.2em; }
</style>
