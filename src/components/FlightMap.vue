<script setup>
import { shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { area, land, size } from '../data/europe'

const { t, tm } = useI18n()

const mercator = lat => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI
const top = mercator(area.north)
const cities = tm('story.flights.cities').map(c => ({
  ...c,
  x: ((c.at[0] - area.west) / (area.east - area.west)) * 100,
  y: ((top - mercator(c.at[1])) / (top - mercator(area.south))) * 100,
}))
const home = cities.find(c => c.home)
const current = shallowRef(cities.find(c => !c.home))

// From home to a city, bent to the side of its label.
function route(c) {
  const [x1, y1, x2, y2] = [home.x, home.y, c.x, c.y].map((n, i) => (n * (i % 2 ? size.height : size.width)) / 100)
  return `M${x1} ${y1}Q${(x1 + x2) / 2 + (c.left ? -45 : 45)} ${(y1 + y2) / 2} ${x2} ${y2}`
}
</script>

<template>
  <div>
    <div class="map" role="group" :aria-label="t('story.flights.map')" :style="{ aspectRatio: `${size.width} / ${size.height}` }">
      <svg :viewBox="`0 0 ${size.width} ${size.height}`" aria-hidden="true">
        <path class="land" :d="land" />
        <path v-for="c in cities.filter(c => !c.home)" :key="c.name" class="route" :class="{ on: c === current }" :d="route(c)" />
      </svg>
      <button
        v-for="c in cities" :key="c.name" type="button" :class="{ left: c.left, stop: c.stop }" :aria-pressed="c === current"
        :style="{ left: `${c.x.toFixed(2)}%`, top: `${c.y.toFixed(2)}%` }" @click="current = c"
      >
        <span>{{ c.name }}</span>
      </button>
    </div>
    <div class="tw:mt-4 tw:min-h-[5.5rem]" aria-live="polite">
      <h3 class="tw:text-xl/[1.3] tw:font-semibold">{{ current.name }}</h3>
      <p class="tw:font-medium tw:text-accent2">{{ current.when }}</p>
      <p>{{ current.text }}</p>
    </div>
  </div>
</template>

<style scoped>
.map { position: relative; border: 1px solid var(--rule); border-radius: 10px; background: var(--screen); overflow: hidden; }
svg { display: block; width: 100%; height: auto; }
path { vector-effect: non-scaling-stroke; }
.land { fill: var(--range); stroke: var(--rule); stroke-width: 1; stroke-linejoin: round; }
.route { fill: none; stroke: var(--ink-soft); stroke-width: 1.5; stroke-dasharray: 4 5; }
.route.on { stroke: var(--accent); stroke-width: 2.5; stroke-dasharray: none; }

/* The dot is at the coordinates, and the name beside it is part of the button. */
button { position: absolute; display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 4px 0 10px; border: 0; margin: -16px 0 0 -16px; font: inherit; background: none; cursor: pointer; }
button::before { content: ''; flex: none; width: 12px; height: 12px; border: 2px solid var(--accent); border-radius: 50%; background: var(--screen); }
button.stop::before { width: 8px; height: 8px; margin: 0 2px; }
button[aria-pressed="true"]::before { background: var(--accent); }
button span { padding: 0 5px; border-radius: 4px; line-height: 22px; font-size: 0.9375rem; font-weight: 600; color: var(--ink); background: var(--screen); }
button:hover span { color: var(--accent); }
button[aria-pressed="true"] span { color: var(--paper); background: var(--accent); }
button.left { flex-direction: row-reverse; padding: 0 10px 0 4px; margin-left: 16px; transform: translateX(-100%); }

/* On a small phone the names of two near cities would touch. */
@media (max-width: 420px) {
  button { height: 24px; margin-top: -12px; }
  button span { padding: 0 3px; line-height: 18px; font-size: 0.8125rem; }
}
</style>
