<script setup>
import { useI18n } from 'vue-i18n'
import MockWindow from './MockWindow.vue'

const m = useI18n().tm('mockChart')

// Invented series: a slow daily wave with a fixed ripple, so every build is the same.
const W = 640
const H = 220
const READINGS = 58
const FLAG = 41
const x = i => (i / (READINGS - 1)) * W
const a = i => 96 - 26 * Math.sin(i / 7) - 7 * Math.sin(i * 1.9) - (i === FLAG ? 86 : 0)
const b = i => 138 + 18 * Math.sin(i / 9 + 1) + 5 * Math.cos(i * 2.3)
const line = f => Array.from({ length: READINGS }, (_, i) => `${x(i).toFixed(1)},${f(i).toFixed(1)}`).join(' ')
const flag = { left: `${(x(FLAG) / W) * 100}%`, top: `${(a(FLAG) / H) * 100}%` }
</script>

<template>
  <MockWindow :alt="m.alt" :nav="m.nav" :active="m.active">
    <div class="head">
      <b>{{ m.title }}</b>
      <span class="key a">{{ m.series[0] }}</span>
      <span class="key b">{{ m.series[1] }}</span>
      <span class="key range">{{ m.limit }}</span>
    </div>
    <div class="plot">
      <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none">
        <rect class="band" x="0" y="46" :width="W" height="128" />
        <path class="limits" :d="`M0 46H${W}M0 174H${W}`" />
        <polyline class="b" :points="line(b)" />
        <polyline class="a" :points="line(a)" />
      </svg>
      <span class="flag" :style="flag"><i />{{ m.flag }}</span>
    </div>
    <div class="ticks"><span v-for="t in m.ticks" :key="t">{{ t }}</span></div>
  </MockWindow>
</template>

<style scoped>
.head { display: flex; flex-wrap: wrap; gap: 4px 18px; align-items: center; margin-bottom: 14px; }
.head b { font-weight: 600; font-size: 18px; margin-right: auto; }
.key { display: flex; align-items: center; gap: 7px; font-size: 13px; color: var(--ink-soft); }
.key::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.key.b::before { background: var(--accent2); }
.key.range::before { height: 10px; background: color-mix(in srgb, var(--accent2) 16%, transparent); }
.plot { position: relative; height: 220px; }
svg { display: block; width: 100%; height: 100%; }
.band { fill: color-mix(in srgb, var(--accent2) 9%, transparent); }
.limits { stroke: var(--ink-soft); stroke-dasharray: 5 5; opacity: 0.55; }
.limits, polyline { fill: none; vector-effect: non-scaling-stroke; }
polyline { stroke-width: 2; stroke-linejoin: round; }
polyline.a { stroke: var(--accent); }
polyline.b { stroke: var(--accent2); }
.flag { position: absolute; display: flex; align-items: center; gap: 7px; transform: translate(-6px, -50%); font-size: 13px; color: var(--accent); white-space: nowrap; }
.flag i { width: 12px; height: 12px; border-radius: 50%; background: var(--paper); border: 3px solid var(--accent); }
.ticks { display: flex; justify-content: space-between; padding: 8px 0 6px; font-size: 12.5px; color: var(--ink-soft); }

@media (max-width: 600px) {
  .head b { flex-basis: 100%; }
  .plot { height: 170px; }
  .ticks span:nth-child(even) { display: none; }
}
</style>
