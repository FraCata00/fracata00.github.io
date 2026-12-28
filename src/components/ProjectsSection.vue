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

const snippets = {
  assignments: code.acceptCode,
  phones: code.callCode,
  chart: code.correctCode,
  recording: code.findLiveCode,
}
</script>

<template>
  <section id="work" class="tw:p-0">
    <h2 class="only-read">{{ t('ui.sections.projects') }}</h2>
    <article v-for="p in tm('projects')" :key="p.title" class="project tw:py-[clamp(48px,6vw,5.5rem)]" :class="`hue-${p.mock}`">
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
