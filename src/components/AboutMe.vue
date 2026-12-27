<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="tw:grid tw:grid-cols-1 tw:gap-x-14 tw:gap-y-5 tw:min-[769px]:grid-cols-[1fr_1.35fr]">
    <h2 class="display">{{ t('ui.sections.about') }}</h2>
    <div>
      <p>{{ t('about.text') }}</p>
      <v-btn class="tw:mt-5" href="./about/" variant="outlined" size="large">{{ t('about.more') }}</v-btn>
    </div>
  </section>
</template>
