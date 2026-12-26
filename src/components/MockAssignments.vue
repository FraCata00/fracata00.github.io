<script setup>
import { useI18n } from 'vue-i18n'
import MockWindow from './MockWindow.vue'

const m = useI18n().tm('mockAssignments')
</script>

<template>
  <MockWindow :alt="m.alt" :nav="m.nav" :active="m.active">
    <div class="head"><b>{{ m.title }}</b><span>{{ m.rows.length }}</span></div>
    <div v-for="r in m.rows" :key="r.time" class="row">
      <span class="time">{{ r.time }}</span>
      <span class="who">{{ r.who }}</span>
      <span class="lang"><v-icon :icon="r.icon" size="16" />{{ r.lang }}</span>
      <span class="status" :class="{ wait: r.waiting }">{{ r.status }}</span>
    </div>
  </MockWindow>
</template>

<style scoped>
.head { display: flex; gap: 10px; align-items: baseline; font-size: 1.125rem; margin-bottom: 8px; }
.head b { font-weight: 600; }
.head span { color: var(--ink-soft); font-size: 0.9375rem; }
.row {
  display: grid;
  grid-template-columns: 50px minmax(0, 1fr) 118px 88px;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
  border-top: 1px solid var(--rule-soft);
}
.time { font-weight: 600; font-variant-numeric: tabular-nums; }
.lang { display: flex; align-items: center; gap: 7px; color: var(--ink-soft); }
.status {
  white-space: nowrap;
  justify-self: end;
  font-size: 0.7812rem;
  padding: 3px 10px;
  border-radius: 6px;
  color: var(--accent2);
  background: color-mix(in srgb, var(--accent2) 13%, transparent);
}
.status.wait { color: color-mix(in srgb, var(--red) 75%, var(--ink)); background: color-mix(in srgb, var(--red) 13%, transparent); }

@media (max-width: 600px) {
  .row { grid-template-columns: 46px minmax(0, 1fr) auto; gap: 2px 10px; }
  .who { grid-column: 2; }
  .lang { grid-column: 2; grid-row: 2; font-size: 0.8438rem; }
  .status { grid-column: 3; grid-row: 1 / span 2; }
}
@media (max-width: 380px) {
  .row { grid-template-columns: 46px minmax(0, 1fr); }
  .status { grid-column: 2; grid-row: 3; justify-self: start; margin-top: 4px; }
}
</style>
