<script setup>
import { useI18n } from 'vue-i18n'
import MockWindow from './MockWindow.vue'

const m = useI18n().tm('mockPayment')
</script>

<template>
  <MockWindow :alt="m.alt" :nav="m.nav" :active="m.active">
    <div class="head"><b>{{ m.title }}</b><span>{{ m.period }}</span></div>
    <div v-for="r in m.rows" :key="r.day" class="row" :class="{ out: !r.included }">
      <span class="box">{{ r.included ? '✓' : '' }}</span>
      <span class="day">{{ r.day }}</span>
      <span class="what">{{ r.what }}</span>
      <span class="time">{{ r.time }}</span>
      <span class="amount">{{ r.amount }}</span>
    </div>
    <div class="total"><span>{{ m.totalLabel }}</span><b>{{ m.total }}</b></div>
  </MockWindow>
</template>

<style scoped>
.head { display: flex; flex-wrap: wrap; gap: 2px 12px; align-items: baseline; font-size: 1.125rem; margin-bottom: 8px; }
.head b { font-weight: 600; }
.head span { color: var(--ink-soft); font-size: 0.9062rem; }
.row {
  display: grid;
  grid-template-columns: 18px 3.625rem minmax(0, 1fr) 4.375rem 5rem;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
  border-top: 1px solid var(--rule-soft);
}
.box {
  width: 18px;
  height: 18px;
  border: 1px solid var(--accent2);
  border-radius: 4px;
  background: var(--accent2);
  color: var(--screen);
  font-size: 0.75rem;
  line-height: 16px;
  text-align: center;
}
.day { font-weight: 600; white-space: nowrap; }
.time { color: var(--ink-soft); }
.time, .amount { text-align: right; font-variant-numeric: tabular-nums; }
.out .box { background: none; border-color: var(--ink-soft); }
.out .day, .out .what, .out .amount { color: var(--ink-soft); font-weight: 400; }
.total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 14px 0 8px;
  border-top: 1px solid var(--rule);
}
.total b { white-space: nowrap; font-size: 1.1875rem; font-weight: 600; font-variant-numeric: tabular-nums; }

@media (max-width: 600px) {
  .row { grid-template-columns: 18px minmax(0, 1fr) auto; gap: 2px 12px; }
  .box { grid-row: 1 / span 2; }
  .day { grid-column: 2; }
  .what { grid-column: 2; grid-row: 2; font-size: 0.8438rem; }
  .amount { grid-column: 3; grid-row: 1; }
  .time { grid-column: 3; grid-row: 2; font-size: 0.8438rem; }
}
</style>
