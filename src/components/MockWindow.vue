<script setup>
defineProps({
  alt: { type: String, required: true },
  // Without `nav` the window has no sidebar.
  nav: { type: Array, default: null },
  active: { type: String, default: '' },
})
</script>

<template>
  <div class="browser" role="img" :aria-label="alt">
    <div class="body" :class="{ plain: !nav }">
      <div v-if="nav" class="side">
        <span v-for="n in nav" :key="n" :class="{ on: n === active }">{{ n }}</span>
      </div>
      <div class="main"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.browser {
  display: grid;
  background: var(--screen);
  border-radius: 8px;
  overflow: hidden;
  container-type: inline-size;
  font-size: 0.9062rem;
  line-height: 1.4;
}
.body { display: grid; grid-template-columns: 9.75rem minmax(0, 1fr); }
.body.plain { grid-template-columns: minmax(0, 1fr); }
.side { display: flex; flex-direction: column; gap: 3px; padding: 20px 10px 20px 20px; background: var(--range); }
.side span { padding: 8px 12px; border-radius: 7px; color: var(--ink-soft); }
.side .on { background: color-mix(in srgb, var(--accent2) 14%, transparent); color: var(--ink); font-weight: 600; }
.main { padding: 20px 24px 12px; }

/* The window is narrower than the page: its own width decides. */
@container (max-width: 640px) {
  .body { grid-template-columns: minmax(0, 1fr); }
  .side { display: none; }
  .main { padding: 18px 20px 8px 24px; }
}
</style>
