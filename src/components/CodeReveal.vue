<script setup>
import { computed, ref } from 'vue'
import { mdiUnfoldMoreVertical } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import { highlight } from '../highlight'

// A screen with the code behind it. The divider moves from 0, only the screen,
// to 100, only the code.
const props = defineProps({
  code: { type: String, required: true },
  label: { type: String, required: true },
  // Tells the four buttons apart in a screen reader.
  title: { type: String, default: '' },
  note: { type: String, default: '' },
  // Version for the first screen: it opens halfway.
  hero: { type: Boolean },
})

const { t } = useI18n()
const parts = highlight(props.code)

const x = ref(props.hero ? 50 : 0)
const glide = ref(false)
const touched = ref(false)
const showsCode = computed(() => x.value > 50)
const action = computed(() => t(showsCode.value ? 'ui.code.hide' : 'ui.code.show'))

function moveTo(value) {
  touched.value = true
  glide.value = false
  x.value = Math.min(100, Math.max(0, value))
}

function toggle() {
  glide.value = true
  x.value = showsCode.value ? 0 : 100
}

const box = ref(null)
let start = null
let dragging = false
function follow(e) {
  const { left, width } = box.value.getBoundingClientRect()
  moveTo(((e.clientX - left) / width) * 100)
}
function onDown(e) {
  // One finger moves the divider; a second one is for zooming.
  if (!e.isPrimary) {
    start = null
    dragging = false
    return
  }
  if (e.button) return
  // Keeps the native slider from jumping: the whole box is the handle.
  e.preventDefault()
  box.value.setPointerCapture(e.pointerId)
  start = e
  dragging = e.pointerType === 'mouse'
  if (dragging) follow(e)
}
function onMove(e) {
  if (!start || !e.isPrimary) return
  // A finger drags the divider only sideways: up and down it scrolls the page.
  const dx = Math.abs(e.clientX - start.clientX)
  const dy = Math.abs(e.clientY - start.clientY)
  if (dx > 8 && dx > dy) dragging = true
  if (dragging) follow(e)
}
function onUp(e) {
  if (!e.isPrimary) return
  start = null
  dragging = false
}
</script>

<template>
  <div :class="hero ? 'stage' : 'field'">
    <div ref="box" class="box" :class="{ glide, intro: hero && !touched }" :style="{ '--x': x }"
      @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointercancel="onUp">
      <pre class="code" lang="en" :aria-hidden="x < 50"><code><span v-for="(p, i) in parts" :key="i" :class="p.type">{{ p.text }}</span></code></pre>
      <div class="screen"><slot /></div>
      <span class="handle" aria-hidden="true"><i><v-icon :icon="mdiUnfoldMoreVertical" size="22" /></i></span>
      <input type="range" min="0" max="100" :value="x" :aria-label="label" :aria-valuetext="t('ui.code.value', { n: Math.round(x) })"
        @input="moveTo(+$event.target.value)">
    </div>
  </div>
  <div class="caption">
    <slot name="caption"><p>{{ note }}</p></slot>
    <button v-if="!hero" type="button" :aria-label="`${action}: ${title}`" @click="toggle">{{ action }}</button>
  </div>
</template>

<style scoped>
.field .box { max-width: 53.75rem; margin: 0 auto; }
/* The code and the screen share one cell: the taller one sets the height. */
.field .box { display: grid; grid-template-columns: minmax(0, 1fr); }
.field .code, .field .screen { grid-area: 1 / 1; border-radius: 8px; }
.field .code { position: static; }
.field .screen { display: grid; grid-template-columns: minmax(0, 1fr); }

.stage .box { height: clamp(340px, 50vh, 30rem); border: 1px solid var(--rule); }
.stage .code, .stage .screen { border-radius: 7px; }
.stage .screen { height: 100%; }

.box { position: relative; background: var(--code-bg); touch-action: pan-y pinch-zoom; user-select: none; -webkit-user-select: none; cursor: ew-resize; border-radius: 8px; }
.box.glide { transition: --x 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
/* The one animation of the page: the code opens and the chart comes out. It is
   CSS, so it starts with the first paint, before the scripts. */
.box.intro { animation: open 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s backwards; }
@keyframes open { from { --x: 100; } }

.code {
  position: absolute;
  inset: 0;
  overflow: hidden;
  padding: clamp(18px, 3vw, 2.25rem);
  color: var(--code-fg);
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(0.75rem, 0.65rem + 0.36vw, 0.9375rem);
  line-height: 1.75;
  font-variant-ligatures: none;
}
.code code { all: unset; }
.stage .code { display: flex; align-items: center; padding-block: 0; }

.screen { position: relative; clip-path: inset(0 0 0 calc(var(--x) * 1%)); }

.handle { position: absolute; inset: 0 auto 0 calc(var(--x) * 1%); width: 3px; margin-left: -1.5px; background: var(--handle); pointer-events: none; }
.handle i {
  position: absolute;
  display: grid;
  place-items: center;
  top: 50%;
  left: 50%;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: var(--handle);
  color: var(--code-bg);
}
.stage .handle i { width: 46px; height: 46px; }

/* For the keyboard and screen readers. The pointer is handled on the whole box. */
input { position: absolute; inset: auto 0 0; width: 100%; height: 44px; margin: 0; opacity: 0; pointer-events: none; }
.box:has(:focus-visible) { outline: 3px solid var(--accent); outline-offset: 3px; }
.field .box:has(:focus-visible) { outline-color: var(--foot-ink); }

.caption { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 28px; margin-top: 12px; color: var(--ink-soft); font-size: 0.875rem; }
.caption button { min-height: 44px; color: var(--accent2); font: 600 1rem var(--sans); text-decoration: underline; text-underline-offset: 0.25em; cursor: pointer; background: none; border: 0; }

/* The rounded corners clip the line of a field; the handle keeps the knob. */
.field .handle { background: none; z-index: 1; }
.field .box::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(var(--handle), var(--handle)) calc(var(--x) * 1%) 0 / 3px 100% no-repeat; pointer-events: none; }

/* The first screen ends with the caption, on a laptop too. */
@media (min-width: 861px) {
  .stage .box { height: clamp(320px, 100svh - 31.25rem, 30rem); }
}
@media (max-width: 860px) {
  .field .handle i { width: 32px; height: 32px; }
}
@media (max-width: 600px) {
  .field .code { white-space: pre-wrap; }
}
@media (prefers-reduced-motion: reduce) {
  .box.intro { animation: none; }
  .box.glide { transition: none; }
}
</style>
