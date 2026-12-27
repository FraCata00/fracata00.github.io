<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { mdiArrowUp } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import { scrollToTop } from '../scrollToTop'

const { t } = useI18n()

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 400
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="tw:transition tw:duration-300 tw:ease-out tw:motion-reduce:transition-none"
      enter-from-class="tw:opacity-0 tw:translate-y-3"
      leave-active-class="tw:transition tw:duration-200 tw:ease-in tw:motion-reduce:transition-none"
      leave-to-class="tw:opacity-0 tw:translate-y-3"
    >
      <button
        v-if="visible"
        type="button"
        :aria-label="t('ui.backToTop')"
        class="to-top tw:fixed tw:z-[2200] tw:bottom-[calc(20px+env(safe-area-inset-bottom))] tw:flex tw:h-12 tw:w-12 tw:items-center tw:justify-center tw:rounded-[4px] tw:border tw:border-ink tw:bg-paper tw:text-ink tw:transition tw:duration-200 tw:hover:bg-ink tw:hover:text-paper"
        @click="scrollToTop"
      >
        <v-icon :icon="mdiArrowUp" size="1.375rem" />
      </button>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* Beside the page column or, where there is no room, in the corner of the window. */
.to-top { right: max(20px + env(safe-area-inset-right), (100vw - var(--frame)) / 2 - 4.25rem); }
/* Inside the button: the footer below it has the colour of the usual ring. */
.to-top:focus-visible { outline-color: currentColor; outline-offset: -7px; border-radius: 4px; }
</style>
