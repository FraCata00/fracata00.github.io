<script setup>
import { useI18n } from 'vue-i18n'
import { keepDots } from '../keepDots'
import PackageLinks from './PackageLinks.vue'

const { t, tm } = useI18n()
</script>

<template>
  <section id="oss" class="band">
    <h2 class="display">{{ t('ui.sections.openSource') }}</h2>
    <article v-for="o in tm('openSource')" :key="o.title" class="tw:mt-6.5 tw:grid tw:grid-cols-1 tw:gap-x-14 tw:gap-y-3.5 tw:min-[769px]:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      <div>
        <h3 class="tw:text-xl/[1.3] tw:font-semibold">{{ o.title }}</h3>
        <p class="tw:font-medium tw:text-accent2">{{ keepDots(o.tagline) }}</p>
      </div>
      <div>
        <p>{{ o.text }}</p>
        <PackageLinks :install="o.install" :actions="o.actions">
          <v-btn :href="o.page" color="primary" variant="flat" size="large" :aria-label="`${t('ui.readCase')}: ${o.title}`">{{ t('ui.readCase') }}</v-btn>
        </PackageLinks>
      </div>
    </article>
  </section>
</template>
