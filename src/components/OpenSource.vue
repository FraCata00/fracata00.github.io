<script setup>
import { useI18n } from 'vue-i18n'
import { keepDots } from '../keepDots'

const { t, tm } = useI18n()
</script>

<template>
  <section id="oss" class="band">
    <h2 class="display">{{ t('ui.sections.openSource') }}</h2>
    <article v-for="o in tm('openSource')" :key="o.title">
      <div>
        <h3>{{ o.title }}</h3>
        <p class="tagline">{{ keepDots(o.tagline) }}</p>
      </div>
      <div>
        <p>{{ o.text }}</p>
        <code v-if="o.install">{{ o.install }}</code>
        <div v-if="o.actions" class="actions">
          <v-btn v-for="a in o.actions" :key="a.label" :href="a.href" target="_blank" rel="noopener" variant="outlined"
            size="large" :prepend-icon="a.icon">
            {{ a.label }}
          </v-btn>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
article { display: grid; grid-template-columns: 1fr 1.35fr; gap: 14px 56px; margin-top: 26px; }
h3 { font-size: 1.25rem; font-weight: 600; line-height: 1.3; }
.tagline { color: var(--accent2); font-weight: 500; }
code { display: block; margin-top: 16px; padding: 12px 16px; overflow-x: auto; white-space: pre; font-size: 0.9375rem; background: var(--code-bg); color: var(--code-fg); border: 0; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }

@media (max-width: 768px) {
  article { grid-template-columns: minmax(0, 1fr); }
  code { font-size: 0.7812rem; }
}
/* Too narrow for one line: two are easier to read than a scroll. */
@media (max-width: 380px) {
  code { white-space: pre-wrap; }
}
</style>
