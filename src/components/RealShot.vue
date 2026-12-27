<script setup>
// Real screens from public/shots/: `phones`, a list of phone screens, or `file`,
// a web page. On phones, `<file>-small.webp` is a closer crop of a web page, or
// the same phone screen 360 pixels wide. `eager` is for a screen at the top.
defineProps({
  shot: { type: Object, required: true },
  alt: { type: String, required: true },
  eager: Boolean,
})
</script>

<template>
  <div v-if="shot.phones" class="phones" role="img" :aria-label="alt">
    <img
      v-for="f in shot.phones" :key="f" :loading="eager ? 'eager' : 'lazy'"
      sizes="(max-width: 600px) 45vw, 230px" :srcset="`/shots/${f}-small.webp 360w, /shots/${f}.webp 590w`"
      :src="`/shots/${f}.webp`" alt="" width="590" height="1279" draggable="false"
    >
  </div>
  <picture v-else class="web">
    <source media="(max-width: 600px)" :srcset="`/shots/${shot.file}-small.webp`" :width="shot.small[0]" :height="shot.small[1]">
    <img :loading="eager ? 'eager' : 'lazy'" :src="`/shots/${shot.file}.webp`" :alt="alt" :width="shot.size[0]" :height="shot.size[1]" draggable="false">
  </picture>
</template>

<style scoped>
img { display: block; height: auto; }

/* The background of the screenshot, so that its edges do not show. */
.web { display: grid; align-content: center; height: 100%; padding: 14px 20px 14px 30px; border-radius: 8px; background: #fff; }
.web img { width: 100%; }

.phones { display: flex; justify-content: center; align-items: flex-start; gap: clamp(14px, 4vw, 44px); height: 100%; padding: 32px 16px; background: var(--phone-ground); border-radius: 8px; }
.phones img { width: min(14.375rem, 44%); margin-bottom: 36px; border: 5px solid var(--phone); border-radius: 15% / 7%; }
.phones img + img { margin: 36px 0 0; }

/* White screens are too bright on the dark page. */
[data-theme="dark"] .web,
[data-theme="dark"] .phones img { filter: sepia(0.14) brightness(0.93); }

@media (max-width: 600px) {
  .web { padding: 12px 8px 12px 18px; }
  .phones { gap: 10px; padding: 18px 10px; }
  .phones img { width: 48%; margin-bottom: 22px; border-width: 4px; }
  .phones img + img { margin-top: 22px; }
}
</style>
