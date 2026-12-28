<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { highlight } from '../highlight'

const { t, tm } = useI18n()
const playlists = tm('story.music.playlists')
const index = ref(0)
const current = computed(() => playlists[index.value])
const query = computed(() => highlight(`SELECT title, artist, length
FROM songs
WHERE ${current.value.where}
ORDER BY title
LIMIT 6;`))
</script>

<template>
  <div>
    <div class="tw:mb-4 tw:flex tw:flex-wrap tw:gap-3" role="group" :aria-label="t('story.music.choose')">
      <v-btn v-for="(p, i) in playlists" :key="p.label" :variant="i === index ? 'flat' : 'outlined'" color="primary" size="large"
        :aria-pressed="i === index" @click="index = i">
        {{ p.label }}
      </v-btn>
    </div>
    <div class="tw:overflow-hidden tw:rounded-[10px] tw:border tw:border-rule">
      <pre lang="en"><code><span v-for="(p, i) in query" :key="i" :class="p.type">{{ p.text }}</span></code></pre>
      <ul class="tw:list-none" aria-live="polite">
        <li v-for="s in current.songs" :key="s.id" class="tw:border-t tw:border-rule">
          <a :href="`https://open.spotify.com/track/${s.id}`" target="_blank" rel="noopener"
            class="tw:grid tw:grid-cols-[1fr_auto] tw:gap-x-4 tw:px-[clamp(18px,3vw,1.75rem)] tw:py-2.5 tw:text-ink tw:hover:text-accent tw:hover:no-underline">
            <span class="tw:font-semibold">{{ s.title }}</span>
            <span class="tw:row-span-2 tw:self-center tw:text-[0.9375rem] tw:text-ink-soft tw:tabular-nums">{{ s.time }}</span>
            <span class="tw:text-[0.9375rem] tw:text-ink-soft">{{ s.artist }}</span>
          </a>
        </li>
      </ul>
    </div>
    <p class="tw:mt-3 tw:text-[0.875rem] tw:text-ink-soft">{{ t('story.music.note') }}</p>
  </div>
</template>

<style scoped>
pre { padding: clamp(18px, 3vw, 1.75rem); background: var(--code-bg); color: var(--code-fg); font: 0.875rem/1.75 'JetBrains Mono', monospace; font-variant-ligatures: none; white-space: pre-wrap; }
pre code { all: unset; }
/* Inside the row: the rounded box cuts what is outside. */
li a:focus-visible { outline-offset: -3px; }
</style>
