<script setup>
import { useI18n } from 'vue-i18n'
import MockWindow from './MockWindow.vue'

const m = useI18n().tm('mockRecording')
</script>

<template>
  <MockWindow :alt="m.alt">
    <div class="head"><b>{{ m.title }}</b><span>{{ m.file }}</span></div>
    <div class="timeline"><i class="live" /></div>
    <div class="ticks"><span>0:00</span><span>2:00</span><span>4:00</span><span>6:00</span><span>8:00</span></div>
    <div class="legend">
      <span>{{ m.legend[0] }}</span>
      <span class="live">{{ m.legend[1] }}</span>
    </div>
    <div v-for="r in m.rows" :key="r.time" class="row" :class="{ live: r.live }">
      <span class="time">{{ r.time }}</span>
      <span class="kind">{{ r.kind }}</span>
      <span class="text">{{ r.text }}</span>
    </div>
  </MockWindow>
</template>

<style scoped>
.head { display: flex; flex-wrap: wrap; gap: 2px 12px; align-items: baseline; justify-content: space-between; margin-bottom: 18px; }
.head b { font-weight: 600; font-size: 1.125rem; }
.head span { color: var(--ink-soft); font-size: 0.8125rem; }

/* Eight minutes, with the live voice from 2:04 to 2:10. */
.timeline { position: relative; height: 40px; border-radius: 6px; background: color-mix(in srgb, var(--ink-soft) 38%, transparent); }
.timeline .live { position: absolute; inset: -6px auto -6px 25.8%; width: max(1.3%, 6px); border-radius: 3px; background: var(--accent2); }
.ticks { display: flex; justify-content: space-between; padding: 12px 0 10px; font-size: 0.7812rem; color: var(--ink-soft); font-variant-numeric: tabular-nums; }

.legend { display: flex; flex-wrap: wrap; gap: 4px 18px; margin-bottom: 14px; font-size: 0.8125rem; color: var(--ink-soft); }
.legend span { display: flex; align-items: center; gap: 7px; }
.legend span::before { content: ''; width: 11px; height: 11px; border-radius: 3px; background: color-mix(in srgb, var(--ink-soft) 38%, transparent); }
.legend .live::before { background: var(--accent2); }

.row { display: grid; grid-template-columns: 2.75rem 7.25rem minmax(0, 1fr); gap: 12px; padding: 11px 10px; border-top: 1px solid var(--rule-soft); }
.time { color: var(--ink-soft); font-variant-numeric: tabular-nums; }
.kind { color: var(--ink-soft); font-size: 0.8125rem; line-height: 20px; }
.row.live { background: color-mix(in srgb, var(--accent2) 10%, transparent); }
.row.live .kind { color: var(--accent2); }
.row.live .text { font-weight: 600; }

@media (max-width: 600px) {
  .ticks span:nth-child(even) { display: none; }
  .row { grid-template-columns: 40px minmax(0, 1fr); gap: 2px 10px; }
  .text { grid-column: 2; }
}
</style>
