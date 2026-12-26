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
      enter-active-class="tw-transition tw-duration-300 tw-ease-out motion-reduce:tw-transition-none"
      enter-from-class="tw-opacity-0 tw-translate-y-3"
      leave-active-class="tw-transition tw-duration-200 tw-ease-in motion-reduce:tw-transition-none"
      leave-to-class="tw-opacity-0 tw-translate-y-3"
    >
      <button
        v-if="visible"
        type="button"
        :aria-label="t('ui.backToTop')"
        class="to-top tw-fixed tw-z-[2200] tw-bottom-[calc(20px+env(safe-area-inset-bottom))] tw-right-[calc(20px+env(safe-area-inset-right))] tw-flex tw-h-12 tw-w-12 tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-solid tw-border-ink tw-bg-paper tw-text-ink tw-transition tw-duration-200 hover:tw-bg-ink hover:tw-text-paper"
        @click="scrollToTop"
      >
        <v-icon :icon="mdiArrowUp" size="22" />
      </button>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* Inside the button: the footer below it has the colour of the usual ring. */
.to-top:focus-visible { outline-color: currentColor; outline-offset: -7px; border-radius: 50%; }
</style>
