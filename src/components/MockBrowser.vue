<script setup>
import { mockAssignments as m } from '../data/portfolio'
</script>

<template>
  <div class="browser" role="img" :aria-label="m.alt">
    <div class="bar"><i /><i /><i /></div>
    <div class="body">
      <div class="side">
        <span v-for="(n, i) in m.nav" :key="n" :class="{ on: i === 1 }">{{ n }}</span>
      </div>
      <div class="main">
        <div class="head"><b>Today's assignments</b><span>{{ m.rows.length }}</span></div>
        <div v-for="r in m.rows" :key="r.time" class="row">
          <span class="time">{{ r.time }}</span>
          <span class="who">{{ r.who }}</span>
          <span class="lang"><v-icon :icon="r.icon" size="16" />{{ r.lang }}</span>
          <span class="status" :class="{ wait: r.status !== 'Assigned' }">{{ r.status }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.browser {
  background: var(--paper);
  border: 1px solid var(--rule);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 24px 48px -28px rgba(43, 38, 34, 0.55);
  font-size: 14.5px;
  line-height: 1.4;
}
.bar { display: flex; gap: 7px; padding: 11px 14px; background: var(--paper2); border-bottom: 1px solid var(--rule); }
.bar i { width: 10px; height: 10px; border-radius: 50%; background: var(--rule); }
.body { display: grid; grid-template-columns: 156px minmax(0, 1fr); }
.side { display: flex; flex-direction: column; gap: 3px; padding: 16px 10px; background: var(--paper2); }
.side span { padding: 8px 12px; border-radius: 7px; color: var(--ink-soft); }
.side .on { background: var(--accent); color: var(--paper); }
.main { padding: 20px 24px 12px; }
.head { display: flex; gap: 10px; align-items: baseline; font-size: 18px; margin-bottom: 8px; }
.head b { font-weight: 600; }
.head span { color: var(--ink-soft); font-size: 15px; }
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
  justify-self: end;
  font-size: 12.5px;
  padding: 3px 10px;
  border-radius: 6px;
  color: var(--accent2);
  background: color-mix(in srgb, var(--accent2) 13%, transparent);
}
.status.wait { color: var(--accent); background: color-mix(in srgb, var(--accent) 13%, transparent); }

@media (max-width: 600px) {
  .body { grid-template-columns: minmax(0, 1fr); }
  .side { display: none; }
  .main { padding: 16px 16px 6px; }
  .row { grid-template-columns: 46px minmax(0, 1fr) auto; gap: 2px 10px; }
  .who { grid-column: 2; }
  .lang { grid-column: 2; grid-row: 2; font-size: 13.5px; }
  .status { grid-column: 3; grid-row: 1 / span 2; }
}
</style>
