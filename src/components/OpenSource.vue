<script setup>
import { useI18n } from 'vue-i18n'
import { keepDots } from '../keepDots'

const { t, tm } = useI18n()
</script>

<template>
  <section id="oss" class="band">
    <h2 class="display">{{ t('ui.sections.openSource') }}</h2>
    <article v-for="o in tm('openSource')" :key="o.title" class="tw:mt-6.5 tw:grid tw:grid-cols-1 tw:gap-x-14 tw:gap-y-3.5 tw:min-[769px]:grid-cols-[1fr_1.35fr]">
      <div>
        <h3 class="tw:text-xl/[1.3] tw:font-semibold">{{ o.title }}</h3>
        <p class="tw:font-medium tw:text-accent2">{{ keepDots(o.tagline) }}</p>
      </div>
      <div>
        <p>{{ o.text }}</p>
        <!-- On the narrowest phones, two lines are easier to read than a scroll. -->
        <code v-if="o.install" class="tw:mt-4 tw:block tw:overflow-x-auto tw:border-0 tw:bg-code-bg tw:px-4 tw:py-3 tw:text-[0.9375rem] tw:whitespace-pre tw:text-code-fg tw:max-[769px]:text-[0.7812rem] tw:max-[381px]:whitespace-pre-wrap">{{ o.install }}</code>
        <div v-if="o.actions" class="tw:mt-5 tw:flex tw:flex-wrap tw:gap-3">
          <v-btn v-for="a in o.actions" :key="a.label" :href="a.href" target="_blank" rel="noopener" variant="outlined"
            size="large" :prepend-icon="a.icon">
            {{ a.label }}
          </v-btn>
        </div>
      </div>
    </article>
  </section>
</template>
