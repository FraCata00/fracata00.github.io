<script setup>
import { mdiEmailOutline, mdiLinkedin } from '@mdi/js'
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
    <div class="intro">
      <p class="lede">
        {{ t('hero.lede') }}
        <i18n-t keypath="hero.now" scope="global">
          <template #company><a :href="profile.companyUrl" target="_blank" rel="noopener">{{ profile.company }}</a></template>
        </i18n-t>
      </p>
      <div class="actions">
        <v-btn :href="`mailto:${profile.email}`" color="primary" variant="flat" size="large" :prepend-icon="mdiEmailOutline">
          {{ t('hero.email') }}
        </v-btn>
        <v-btn :href="profile.linkedin" target="_blank" rel="noopener" variant="outlined" size="large" :prepend-icon="mdiLinkedin">
          LinkedIn
        </v-btn>
      </div>
    </div>

    <CodeReveal hero :code="heroCode" :label="t('hero.slider')">
      <HeroChart />
      <template #caption>
        <p class="drag">{{ t('hero.drag') }}</p>
        <p>{{ t('hero.note') }}</p>
      </template>
    </CodeReveal>
  </header>
</template>

<style scoped>
header { padding: clamp(28px, 4.4vw, 60px) 0 14px; }
h1 { font-size: clamp(2.0625rem, 1.0625rem + 4.3vw, 4.5rem); line-height: 1.04; text-wrap: balance; }
h1 em { white-space: nowrap; }
.intro { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px 56px; align-items: end; margin: 22px 0 clamp(24px, 3vw, 40px); }
.lede a { text-decoration: underline; }
.actions { display: flex; flex-wrap: wrap; justify-content: end; gap: 12px; }
.drag { color: var(--ink); font-size: 0.9688rem; font-weight: 600; }

@media (max-width: 860px) {
  .intro { grid-template-columns: minmax(0, 1fr); }
  .actions { justify-content: start; }
}
</style>
