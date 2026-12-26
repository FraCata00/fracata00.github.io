<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <details class="tech">
    <summary>{{ t('ui.details') }}</summary>

    <article v-for="(d, n) in items" :key="n" class="entry" lang="en">
      <h3 v-if="d.title">{{ d.title }}</h3>

      <div class="rows">
        <template v-for="r in d.rows" :key="r.k">
          <div class="k">{{ r.k }}</div>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="val" v-html="r.v" />
        </template>
      </div>

      <figure v-if="d.code">
        <!-- eslint-disable-next-line vue/no-v-html -->
        <pre tabindex="0" v-html="d.code" />
        <figcaption>{{ d.caption }}</figcaption>
      </figure>

      <div v-if="d.chips" class="tw-flex tw-flex-wrap tw-gap-2 tw-mt-5 max-[600px]:tw-gap-1.5">
        <!-- eslint-disable-next-line vue/no-v-html -->
        <span v-for="ch in d.chips" :key="ch" class="chip-x" v-html="ch" />
      </div>
    </article>
  </details>
</template>

<style scoped>
.tech { margin-top: 22px; }
summary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  cursor: pointer;
  list-style: none;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13.5px;
  color: var(--accent);
}
summary::-webkit-details-marker { display: none; }
summary::before { content: '+'; font-size: 17px; }
.tech[open] summary::before { content: '−'; }
summary:hover { text-decoration: underline; text-underline-offset: 3px; }
summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 3px; }

.entry { padding: 12px 0 14px; }
.entry + .entry { border-top: 1px dotted var(--rule); padding-top: 24px; }
h3 {
  font-family: 'Fraunces Variable', serif;
  font-weight: 500;
  font-size: 22px;
  line-height: 1.2;
  margin-bottom: 14px;
}
.rows { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 0 22px; }
.k {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent2);
  padding-top: 5px;
}
.val { margin: 0 0 14px; font-size: 16px; }
.val:last-child { margin-bottom: 0; }

figure { margin: 22px 0 0; }
pre {
  /* CSS scroll-shadows: edge shadows show only while there's more to scroll */
  background:
    linear-gradient(to right, var(--code-bg) 30%, transparent) left center,
    linear-gradient(to left, var(--code-bg) 30%, transparent) right center,
    radial-gradient(farthest-side at 0 50%, rgba(0, 0, 0, 0.4), transparent) left center,
    radial-gradient(farthest-side at 100% 50%, rgba(0, 0, 0, 0.4), transparent) right center;
  background-repeat: no-repeat;
  background-size: 40px 100%, 40px 100%, 16px 100%, 16px 100%;
  background-attachment: local, local, scroll, scroll;
  background-color: var(--code-bg);
  color: var(--code-fg);
  border-radius: 10px;
  padding: 18px 20px;
  overflow-x: auto;
  font-size: 13.5px;
  line-height: 1.6;
  font-family: 'JetBrains Mono', monospace;
  max-width: 100%;
  box-sizing: border-box;
}
figcaption {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  color: var(--ink-soft);
  margin-top: 8px;
}
.chip-x {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px;
  color: var(--accent2);
  background: var(--paper2);
  border: 1px solid var(--rule);
  border-radius: 6px;
  padding: 5px 11px;
}

/* syntax-highlight tokens inside the v-html code block */
pre :deep(.tk) { color: #d7826b; }
pre :deep(.ts) { color: #9cc78d; }
pre :deep(.tc) { color: #8a8276; font-style: italic; }
pre :deep(.tf) { color: #e0b35a; }
pre :deep(.tn) { color: #cbb3e0; }
.chip-x :deep(b) { color: var(--ink); font-weight: 500; }

@media (max-width: 600px) {
  .rows { grid-template-columns: minmax(0, 1fr); gap: 2px; }
  .k { padding-top: 10px; }
  pre { font-size: 12px; padding: 12px 14px; }
  .chip-x { font-size: 11.5px; padding: 4px 9px; }
}
</style>
