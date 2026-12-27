<script setup>
defineProps({
  install: { type: String, required: true },
  actions: { type: Array, required: true },
})
</script>

<template>
  <!-- On the narrowest phones, two lines are easier to read than a scroll. -->
  <code class="tw:mt-4 tw:block tw:overflow-x-auto tw:border-0 tw:bg-code-bg tw:px-4 tw:py-3 tw:text-[0.9375rem] tw:whitespace-pre tw:text-code-fg tw:max-[769px]:text-[0.7812rem] tw:max-[381px]:whitespace-pre-wrap">{{ install }}</code>
  <div class="tw:mt-5 tw:flex tw:flex-wrap tw:gap-3">
    <slot />
    <v-btn v-for="a in actions" :key="a.label" :href="a.href" target="_blank" rel="noopener" variant="outlined"
      size="large" :prepend-icon="a.icon">
      {{ a.label }}
    </v-btn>
  </div>
</template>
