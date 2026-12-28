<script setup>
import { mdiArrowDown, mdiLinkedin } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import { heroCode } from '../data/code'
import CodeReveal from './CodeReveal.vue'
import HeroChart from './HeroChart.vue'

const { t, tm } = useI18n()
const profile = tm('profile')
</script>

<template>
  <header id="top">
    <i18n-t keypath="hero.title" tag="h1" class="display" scope="global">
      <template #em><em>{{ t('hero.em') }}</em></template>
    </i18n-t>
    <div class="tw:mt-5.5 tw:mb-[clamp(24px,3vw,2.5rem)] tw:grid tw:grid-cols-1 tw:items-end tw:gap-x-14 tw:gap-y-5 tw:min-[861px]:grid-cols-[1.5fr_1fr]">
      <p class="lede">
        {{ t('hero.lede') }}
        <i18n-t keypath="hero.now" scope="global">
          <template #company><a class="tw:underline" :href="profile.companyUrl" target="_blank" rel="noopener">{{ profile.company }}</a></template>
        </i18n-t>
      </p>
      <!-- On a phone the buttons fill the line, like the text and the chart. -->
      <div class="tw:flex tw:flex-wrap tw:gap-3 tw:max-[600px]:*:grow tw:min-[861px]:justify-end">
        <v-btn href="#work" color="primary" variant="flat" size="large" :prepend-icon="mdiArrowDown">
          {{ t('hero.projects') }}
        </v-btn>
        <v-btn :href="profile.linkedin" target="_blank" rel="noopener" variant="outlined" size="large" :prepend-icon="mdiLinkedin">
          LinkedIn
        </v-btn>
      </div>
    </div>

    <CodeReveal hero :code="heroCode" :label="t('hero.slider')">
      <HeroChart />
      <template #caption>
        <p class="tw:text-[0.9688rem] tw:font-semibold tw:text-ink">{{ t('hero.drag') }}</p>
        <p>{{ t('hero.note') }}</p>
      </template>
    </CodeReveal>
  </header>
</template>

<style scoped>
header { padding: clamp(28px, 4.4vw, 3.75rem) 0 14px; }
h1 { font-size: clamp(2.0625rem, 1.0625rem + 4.3vw, 4.5rem); line-height: 1.04; text-wrap: balance; }
h1 em { white-space: nowrap; }
</style>
