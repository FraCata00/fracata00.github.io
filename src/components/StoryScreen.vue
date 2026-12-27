<script setup>
// The screens of the timeline in about/, one for each chapter and all in the same
// scale: from the monitor with a tube to an ultrawide. Only decoration.
defineProps({ step: { type: Number, required: true } })

const SIZES = [[164, 168], [204, 178], [252, 164], [304, 200], [420, 214], [420, 214]]

// The lines of code: x, y, width, colour.
const CODE = [
  [0, 0, 26, 'red'], [32, 0, 48, 'aqua'],
  [12, 14, 20, 'red'], [38, 14, 34, 'text'], [78, 14, 18, 'purple'],
  [24, 28, 42, 'text'], [72, 28, 38, 'green'],
  [12, 42, 22, 'red'],
  [24, 56, 56, 'text'], [86, 56, 14, 'purple'],
  [12, 70, 30, 'red'], [48, 70, 40, 'aqua'],
]

// Four agents at work: the lines each one has written, as width and colour.
const AGENTS = [
  [[96, 'text'], [124, 'dim'], [72, 'dim']],
  [[78, 'text'], [110, 'dim'], [132, 'dim']],
  [[112, 'text'], [64, 'dim'], [98, 'dim']],
  [[88, 'text'], [128, 'dim'], [54, 'dim']],
]

const wave = (mid, height, shift) => Array.from({ length: 27 }, (_, i) =>
  `${290 + i * 4.3},${(mid + height * Math.sin(i / 3.1 + shift) + height * 0.4 * Math.sin(i / 1.3 + shift)).toFixed(1)}`).join(' ')
</script>

<template>
  <svg :viewBox="`-1 -1 ${SIZES[step][0] + 2} ${SIZES[step][1] + 2}`" :style="{ width: `${(SIZES[step][0] / 420) * 100}%`, maxWidth: `${SIZES[step][0] / 16}rem` }" aria-hidden="true">
    <!-- With a tube -->
    <template v-if="step === 0">
      <path class="case" d="M62 138h40l6 18H56z" />
      <rect class="case" x="36" y="156" width="92" height="11" rx="4" />
      <rect class="case" width="164" height="140" rx="12" />
      <path class="glass" d="M18 22q64-9 128 0 7 44 0 88-64 9-128 0-7-44 0-88z" />
      <path class="ink green" d="M32 40h52M32 54h74M32 68h38M32 82h60" />
      <rect class="green" x="32" y="91" width="9" height="11" />
      <circle class="green" cx="144" cy="128" r="3" />
      <path class="edge" d="M102 128h10M118 128h10" />
    </template>

    <!-- Flat, 4:3 -->
    <template v-else-if="step === 1">
      <path class="case" d="M90 150h24v20H90z" />
      <rect class="case" x="58" y="168" width="88" height="9" rx="4" />
      <rect class="case" width="204" height="153" rx="8" />
      <rect class="glass" x="10" y="10" width="184" height="133" rx="2" />
      <g transform="translate(30 36)"><rect v-for="[x, y, w, c] in CODE" :key="`${x} ${y}`" :class="c" :x="x * 1.2" :y="y" :width="w * 1.2" height="5" rx="2.5" /></g>
    </template>

    <!-- A laptop, with the servers -->
    <template v-else-if="step === 2">
      <rect class="case" x="22" width="208" height="146" rx="8" />
      <rect class="glass" x="31" y="9" width="190" height="124" rx="2" />
      <path class="case" d="M0 146h252v5q0 12-14 12H14q-14 0-14-12z" />
      <path class="edge" d="M104 151h44" />
      <path class="ink blue" d="M126 64v16M76 92V80h100v12M126 80v12" />
      <path class="ink blue" d="M108 64a12 12 0 0 1-1-24 20 20 0 0 1 38-5 15 15 0 0 1 2 29z" />
      <g v-for="x in [58, 108, 158]" :key="x">
        <rect class="ink text" :x="x" y="92" width="36" height="24" rx="3" />
        <path class="ink text" :d="`M${x + 8} 104h12`" />
        <circle class="green" :cx="x + 28" cy="104" r="2.5" />
      </g>
    </template>

    <!-- 16:9, with the calls -->
    <template v-else-if="step === 3">
      <path class="case" d="M138 168h28v22h-28z" />
      <rect class="case" x="96" y="190" width="112" height="9" rx="4" />
      <rect class="case" width="304" height="174" rx="8" />
      <rect class="glass" x="9" y="9" width="286" height="156" rx="2" />
      <g v-for="(w, i) in [92, 68, 108, 80]" :key="i" :transform="`translate(26 ${30 + i * 32})`">
        <circle :class="['purple', 'yellow', 'blue', 'aqua'][i]" cx="9" cy="9" r="9" />
        <rect class="text" x="30" y="1" :width="w" height="5" rx="2.5" />
        <rect class="dim" x="30" y="12" :width="w * 0.6" height="5" rx="2.5" />
        <rect :class="i ? 'dim' : 'green'" x="204" width="48" height="18" rx="9" />
        <path class="phone" transform="translate(219.5 .5) scale(.7)" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.600l2.2-2.200c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
      </g>
    </template>

    <!-- 21:9: the database, the code and the screen side by side, then four agents -->
    <template v-else>
      <path class="case" d="M192 182h36v22h-36z" />
      <rect class="case" x="136" y="204" width="148" height="9" rx="4" />
      <rect class="case" width="420" height="188" rx="8" />
      <rect class="glass" x="9" y="9" width="402" height="170" rx="2" />
      <template v-if="step === 5">
        <path class="split" d="M210 9v170M9 94h402" />
        <g v-for="(lines, i) in AGENTS" :key="i" :transform="`translate(${27 + (i % 2) * 201} ${26 + (i > 1) * 85})`">
          <path class="ink" :class="['orange', 'blue', 'green', 'purple'][i]" d="M0 0l5 4-5 4" />
          <rect v-for="([w, c], n) in lines" :key="n" :class="c" :x="n ? 0 : 14" :y="n * 15 + 1.5" :width="w" height="5" rx="2.5" />
          <rect :class="['orange', 'blue', 'green', 'purple'][i]" y="45" width="6" height="9" />
        </g>
      </template>
      <template v-else>
        <path class="split" d="M136 9v170M272 9v170" />
        <g transform="translate(25 30)">
          <path v-for="y in 6" :key="y" class="split" :d="`M0 ${y * 19}h95`" />
          <template v-for="y in 7" :key="y">
            <rect :class="y === 1 ? 'yellow' : 'purple'" :y="(y - 1) * 19" width="14" height="5" rx="2.5" />
            <rect :class="y === 1 ? 'yellow' : 'text'" x="26" :y="(y - 1) * 19" :width="[30, 24, 32, 20, 28, 34, 22][y - 1]" height="5" rx="2.5" />
            <rect :class="y === 1 ? 'yellow' : 'dim'" x="70" :y="(y - 1) * 19" :width="[22, 25, 18, 24, 20, 25, 16][y - 1]" height="5" rx="2.5" />
          </template>
      </g>
      <g transform="translate(152 52)"><rect v-for="[x, y, w, c] in CODE" :key="`${x} ${y}`" :class="c" :x="x * .92" :y="y" :width="w * .92" height="5" rx="2.5" /></g>
      <polyline class="ink red" :points="wave(54, 9, 0.4)" />
      <polyline class="ink yellow" :points="wave(94, 8, 2.1)" />
      <polyline class="ink blue" :points="wave(134, 9, 3.6)" />
      </template>
    </template>
  </svg>
</template>

<style scoped>
/* The glass and its colours are those of the code, dark in both themes. */
svg { display: block; height: auto; }
[class] { fill: var(--c); }
.case { fill: var(--paper2); stroke: var(--ink-soft); stroke-width: 1.5; }
.edge { fill: none; stroke: var(--ink-soft); stroke-width: 2; stroke-linecap: round; }
.glass { fill: var(--code-bg); }
.split { fill: none; stroke: #504945; }
.phone { fill: var(--code-bg); }
.red { --c: #fb4934; }
.green { --c: #b8bb26; }
.orange { --c: #fe8019; }
.yellow { --c: #fabd2f; }
.blue { --c: #83a598; }
.purple { --c: #d3869b; }
.aqua { --c: #8ec07c; }
.text { --c: var(--code-fg); }
.dim { --c: #7c6f64; }
.ink { fill: none; stroke: var(--c); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
</style>
