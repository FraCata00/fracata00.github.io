<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="toolbox" class="band">
    <h2 class="display">{{ t('ui.sections.toolbox') }}</h2>
    <div class="groups">
      <div v-for="g in tm('toolbox')" :key="g.h">
        <h3>{{ g.h }}</h3>
        <ul>
          <li v-for="tool in g.items" :key="tool">{{ tool }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.groups { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px 28px; margin-top: 26px; }
h3 { font-size: 1.0625rem; font-weight: 600; padding-bottom: 8px; }
ul { list-style: none; }
li { padding: 6px 0; border-top: 1px solid var(--rule); font-size: 1rem; overflow-wrap: anywhere; }

@media (max-width: 768px) {
  .groups { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
