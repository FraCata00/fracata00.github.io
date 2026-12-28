<script setup>
defineProps({
  steps: { type: Array, required: true },
  results: { type: Array, required: true },
})
</script>

<template>
  <ol class="flow">
    <li v-for="s in steps" :key="s" class="step">{{ s }}</li>
    <li class="results">
      <span v-for="r in results" :key="r" class="step">{{ r }}</span>
    </li>
  </ol>
</template>

<style scoped>
.flow {
  --gap: 26px;
  display: flex;
  align-items: center;
  gap: var(--gap);
  list-style: none;
  padding: 0;
  margin: 0;
}
.flow > li { position: relative; }
.flow > li + li::before {
  content: '→';
  position: absolute;
  top: 50%;
  left: calc(var(--gap) / -2);
  transform: translate(-50%, -50%);
  color: var(--accent2);
}
.step {
  padding: 12px 10px;
  border: 1px solid var(--rule);
  border-radius: 8px;
  background: var(--screen);
  font-size: 0.9375rem;
  line-height: 1.35;
  text-align: center;
}
.flow > .step { flex: 1 1 auto; }
.results { flex: 0 0 auto; display: grid; gap: 10px; }
.results .step { border-color: var(--accent2); color: var(--accent2); }

/* In em, so that large text also gets the column. */
@media (max-width: 56.25em) {
  .flow { flex-direction: column; align-items: stretch; }
  .flow > li + li::before { top: calc(var(--gap) / -2); left: 50%; content: '↓'; }
  .results { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
}
</style>
