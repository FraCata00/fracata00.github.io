<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="toolbox" class="band">
    <h2 class="display">{{ t('ui.sections.toolbox') }}</h2>
    <div class="tw:mt-6.5 tw:grid tw:grid-cols-2 tw:gap-x-7 tw:gap-y-8 tw:min-[769px]:grid-cols-4">
      <div v-for="g in tm('toolbox')" :key="g.h">
        <h3 class="tw:pb-2 tw:text-[1.0625rem] tw:font-semibold">{{ g.h }}</h3>
        <ul class="tw:list-none">
          <li v-for="tool in g.items" :key="tool" class="tw:border-t tw:border-rule tw:py-1.5 tw:text-[1rem] tw:wrap-anywhere">{{ tool }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
