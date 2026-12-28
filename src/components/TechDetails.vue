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
  font-size: 1rem;
  font-weight: 600;
  color: var(--accent2);
}
summary::-webkit-details-marker { display: none; }
summary::before { content: '+'; font-size: 1.0625rem; }
.tech[open] summary::before { content: '−'; }
summary:hover { text-decoration: underline; text-underline-offset: 3px; }
summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 3px; }

.entry { padding: 12px 0 14px; }
.entry + .entry { border-top: 1px solid var(--rule); padding-top: 24px; }
h3 {
  text-wrap: balance;
  font-family: var(--serif);
  font-weight: 500;
  font-size: 1.375rem;
  line-height: 1.2;
  margin-bottom: 14px;
}
.rows { max-width: 51.25rem; display: grid; grid-template-columns: 6.25rem minmax(0, 1fr); gap: 0 22px; }
.k {
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.65;
  color: var(--accent2);
}
.val { margin: 0 0 14px; font-size: 1rem; }
.val:last-child { margin-bottom: 0; }

figure { margin: 22px 0 0; max-width: 51.25rem; }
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
  font-size: 0.8438rem;
  line-height: 1.6;
  font-family: 'JetBrains Mono', monospace;
  font-variant-ligatures: none;
  max-width: 100%;
  box-sizing: border-box;
}
figcaption {
  font-size: 0.875rem;
  color: var(--ink-soft);
  margin-top: 8px;
}
@media (max-width: 600px) {
  .rows { grid-template-columns: minmax(0, 1fr); gap: 2px; }
  .k { padding-top: 10px; }
  pre { font-size: 0.75rem; padding: 12px 14px; }
}
</style>
