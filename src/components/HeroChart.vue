<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const m = tm('mockChart')

// Invented readings of five sensors. Sine waves only, so every build is the same.
const W = 1440
const H = 440
const READINGS = 150
const FLAG = 112
const x = i => (i / (READINGS - 1)) * W
const sensors = [
  { colour: 'red', mean: 118, swing: 26, period: 17, shift: 0.4 },
  { colour: 'orange', mean: 176, swing: 20, period: 23, shift: 1.9 },
  { colour: 'aqua', mean: 232, swing: 24, period: 14, shift: 3.1 },
  { colour: 'blue', mean: 282, swing: 18, period: 27, shift: 0.9 },
  { colour: 'purple', mean: 330, swing: 16, period: 19, shift: 4.4 },
].map((s, n) => ({
  ...s,
  y: i => s.mean + s.swing * Math.sin(i / s.period + s.shift) + s.swing * 0.35 * Math.sin(i / 5.1 + s.shift)
    + 2.6 * Math.sin(i * 2.3 + n) + 1.9 * Math.sin(i * 3.7 + 2 * n) - (n === 0 && i === FLAG ? 74 : 0),
}))
const line = y => Array.from({ length: READINGS }, (_, i) => `${x(i).toFixed(1)},${y(i).toFixed(1)}`).join(' ')
const flag = { left: `${((x(FLAG) / W) * 100).toFixed(2)}%`, top: `${((sensors[0].y(FLAG) / H) * 100).toFixed(2)}%` }
</script>

<template>
  <div class="chart" role="img" :aria-label="t('hero.chart')">
    <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none">
      <rect x="0" y="66" :width="W" height="300" />
      <polyline v-for="s in sensors" :key="s.colour" :points="line(s.y)" :style="{ stroke: `var(--${s.colour})` }" />
    </svg>
    <span class="flag" :style="flag"><b>{{ m.flag }}</b></span>
    <!-- Four weeks, so that no date sits under the divider when the page opens. -->
    <div class="ticks"><span v-for="d in m.ticks.slice(0, 4)" :key="d">{{ d }}</span></div>
  </div>
</template>

<style scoped>
.chart { position: relative; height: 100%; overflow: hidden; border-radius: inherit; background: var(--screen); }
svg { display: block; width: 100%; height: 100%; }
rect { fill: var(--range); }
polyline { fill: none; stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.flag { position: absolute; width: 16px; height: 16px; margin: -8px; border-radius: 50%; background: var(--red); }
.flag b { position: absolute; top: -4px; left: 24px; white-space: nowrap; font-size: 0.9375rem; line-height: 24px; font-weight: 600; color: var(--red); }
.ticks { position: absolute; inset: auto 0 12px; display: grid; grid-template-columns: repeat(4, 1fr); text-align: center; font-size: 0.8438rem; color: var(--ink-soft); }

@media (max-width: 760px) {
  .flag b { top: -28px; left: 50%; transform: translateX(-50%); }
}
</style>
