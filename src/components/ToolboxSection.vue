<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="toolbox" v-reveal>
    <div class="sec-label"><span class="n">$</span> {{ t('ui.sections.toolbox') }}</div>
    <v-row>
      <v-col v-for="g in tm('toolbox')" :key="g.h" cols="12" sm="6" md="3">
        <h3 class="tw-font-mono tw-text-[12px] tw-tracking-[0.12em] tw-uppercase tw-text-accent tw-mb-1.5">
          {{ g.h }}
        </h3>
        <v-list density="compact" class="tool-list" bg-color="transparent">
          <v-list-item v-for="tool in g.items" :key="tool" :title="tool" />
        </v-list>
      </v-col>
    </v-row>
  </section>
</template>

<style scoped>
/* Vuetify list internals — not expressible as utilities, kept as :deep overrides */
.tool-list :deep(.v-list-item) {
  min-height: 34px;
  padding-inline: 0 !important;
  border-bottom: 1px dotted var(--rule);
}
.tool-list :deep(.v-list-item-title) {
  font-size: 15.5px !important;
  color: var(--ink);
}
</style>
