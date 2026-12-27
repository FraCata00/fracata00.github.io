<script setup>
import { useI18n } from 'vue-i18n'
import MockWindow from './MockWindow.vue'

const m = useI18n().tm('mockCorrection')
</script>

<template>
  <MockWindow :alt="m.alt" :nav="m.nav" :active="m.active">
    <div class="head"><b>{{ m.title }}</b><span>{{ m.subtitle }}</span></div>
    <div class="cols">
      <div class="table">
        <div class="row labels"><span v-for="c in m.columns" :key="c">{{ c }}</span></div>
        <div v-for="r in m.rows" :key="r.day" class="row">
          <span class="day">{{ r.day }}</span>
          <span>{{ r.original }}</span>
          <span :class="{ changed: r.corrected !== r.original }">{{ r.corrected }}</span>
        </div>
      </div>
      <div class="options">
        <p>{{ m.question }}</p>
        <span v-for="o in m.options" :key="o" class="option" :class="{ on: o === m.selected }"><i />{{ o }}</span>
      </div>
    </div>
  </MockWindow>
</template>

<style scoped>
.head { display: flex; flex-wrap: wrap; gap: 2px 12px; align-items: baseline; font-size: 1.125rem; margin-bottom: 10px; }
.head b { font-weight: 600; }
.head span { color: var(--ink-soft); font-size: 0.9062rem; }
.cols { display: grid; grid-template-columns: minmax(0, 1fr) 14.5rem; gap: 2rem; padding-bottom: 10px; }
.row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
  padding: 10px 0;
  border-top: 1px solid var(--rule-soft);
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.row > :first-child { text-align: left; }
.labels { border-top: 0; padding-top: 4px; color: var(--ink-soft); font-size: 0.8125rem; }
.day { font-weight: 600; }
.changed { color: var(--accent2); font-weight: 600; }
.options { display: flex; flex-direction: column; gap: 8px; }
.options p { padding: 4px 0; color: var(--ink-soft); font-size: 0.8125rem; }
.option { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 1px solid var(--rule); border-radius: 8px; font-size: 0.875rem; }
.option i { flex: none; width: 13px; height: 13px; border: 1px solid var(--ink-soft); border-radius: 50%; }
.option.on { border-color: var(--accent2); }
.option.on i { border: 4px solid var(--accent2); }

@media (max-width: 768px) {
  .cols { grid-template-columns: minmax(0, 1fr); gap: 14px; }
}
</style>
