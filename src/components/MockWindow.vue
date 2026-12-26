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
    <div class="bar"><i /><i /><i /></div>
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
.body.plain { grid-template-columns: minmax(0, 1fr); }
.side { display: flex; flex-direction: column; gap: 3px; padding: 16px 10px; background: var(--paper2); }
.side span { padding: 8px 12px; border-radius: 7px; color: var(--ink-soft); }
.side .on { background: var(--accent); color: var(--paper); }
.main { padding: 20px 24px 12px; }

@media (max-width: 600px) {
  .body { grid-template-columns: minmax(0, 1fr); }
  .side { display: none; }
  .main { padding: 16px 16px 6px; }
}
</style>
