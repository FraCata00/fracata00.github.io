<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'

// Italy with one dot for each place. The found ones are lit, `active` has a ring and its name.
const props = defineProps({
  places: { type: Array, required: true },
  found: { type: Array, required: true },
  active: { type: Object, default: null },
  label: { type: String, required: true },
})
const emit = defineEmits(['point', 'pick'])

// The size of the drawing in the units of comuni.json, with room for the dots on the edge.
const WIDTH = 771
const HEIGHT = 1000
const EDGE = 12

const canvas = ref(null)
const tag = ref({})
let scale = 1
let levels = [] // for each place, from 0 (off) to 1 (lit)
let frame = 0
let observers = []

const at = ({ x, y }) => [(x + EDGE) * scale, (y + EDGE) * scale]

function draw() {
  const { places, found, active } = props
  const context = canvas.value.getContext('2d')
  const style = getComputedStyle(canvas.value)
  // Few results are drawn large, or they would be lost among the others.
  const size = { 0: 7, 1: 5, 2: 3.6, 3: 2.5 }[Math.floor(Math.log10(found.length || 1))] * scale * (found.length === places.length ? 0.85 : 1)

  context.clearRect(0, 0, canvas.value.width, canvas.value.height)
  const dots = (color, alpha, radius) => {
    context.beginPath()
    places.forEach((place, i) => {
      const r = radius(levels[i])
      if (r <= 0) return
      const [x, y] = at(place)
      context.moveTo(x + r, y)
      context.arc(x, y, r, 0, 7)
    })
    context.globalAlpha = alpha
    context.fillStyle = style.getPropertyValue(color)
    context.fill()
    context.globalAlpha = 1
  }
  dots('--ink-soft', 0.4, level => (level < 1 ? 1.7 * scale : 0))
  dots('--accent2', 1, level => size * level)

  if (active) {
    const [x, y] = at(active)
    context.beginPath()
    context.arc(x, y, Math.max(size * 1.8, 12 * scale), 0, 7)
    context.lineWidth = 3 * scale
    context.strokeStyle = style.getPropertyValue('--ink')
    context.stroke()
  }
}

// Lights and dims the dots after a search.
function update() {
  cancelAnimationFrame(frame)
  if (!canvas.value || !props.places.length) return
  const lit = new Set(props.found)
  const targets = props.places.map(p => (lit.has(p) ? 1 : 0))
  if (levels.length !== targets.length || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    levels = targets
    draw()
    return
  }
  const from = levels
  const start = performance.now()
  const step = (now) => {
    const t = Math.min((now - start) / 320, 1)
    const eased = 1 - (1 - t) ** 4
    levels = targets.map((target, i) => from[i] + (target - from[i]) * eased)
    draw()
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

function resize() {
  const width = Math.round(canvas.value.clientWidth * devicePixelRatio)
  canvas.value.width = width
  canvas.value.height = Math.round(width * (HEIGHT + 2 * EDGE) / (WIDTH + 2 * EDGE))
  scale = width / (WIDTH + 2 * EDGE)
  if (levels.length) draw()
}

// The nearest lit dot, if the pointer is close to it.
function nearest(event) {
  const unit = canvas.value.clientWidth / (WIDTH + 2 * EDGE)
  const x = event.offsetX / unit - EDGE
  const y = event.offsetY / unit - EDGE
  let best = null
  let distance = 16 / unit
  for (const place of props.found) {
    const d = Math.hypot(place.x - x, place.y - y)
    if (d < distance) [best, distance] = [place, d]
  }
  return best
}
function pick(event) {
  const place = nearest(event)
  if (place) emit('pick', place)
}

watch(() => props.found, update)
watch(() => props.active, (active) => {
  if (active) {
    // On the right half the name goes to the left of the dot.
    const left = active.x > WIDTH / 2
    tag.value = {
      top: `${(active.y + EDGE) / (HEIGHT + 2 * EDGE) * 100}%`,
      [left ? 'right' : 'left']: `${((left ? WIDTH - active.x : active.x) + EDGE) / (WIDTH + 2 * EDGE) * 100}%`,
    }
  }
  if (levels.length) draw()
})

onMounted(() => {
  const size = new ResizeObserver(resize)
  size.observe(canvas.value)
  const theme = new MutationObserver(() => levels.length && draw())
  theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  observers = [size, theme]
  resize()
  update()
})
onUnmounted(() => {
  cancelAnimationFrame(frame)
  observers.forEach(o => o.disconnect())
})
</script>

<template>
  <div class="map">
    <canvas ref="canvas" role="img" :aria-label="label" :class="{ near: active }"
      @pointermove="emit('point', nearest($event))" @pointerleave="emit('point', null)" @click="pick" />
    <div v-if="active" class="tag" :style="tag" aria-hidden="true">{{ active.name }} <span>{{ active.province.sign }}</span></div>
  </div>
</template>

<style scoped>
.map { position: relative; }
canvas { display: block; width: 100%; aspect-ratio: 795 / 1024; }
.near { cursor: pointer; }
.tag { position: absolute; margin: 0 14px; padding: 5px 10px; border-radius: 6px; background: var(--ink); color: var(--paper); font-size: 0.875rem; font-weight: 600; line-height: 1.3; white-space: nowrap; transform: translateY(-50%); pointer-events: none; }
.tag span { font-weight: 400; }
</style>
