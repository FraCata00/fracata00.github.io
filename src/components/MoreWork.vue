<script setup>
import { moreWork } from '../data/portfolio'
import TechDetails from './TechDetails.vue'
</script>

<template>
  <section id="more-work" v-reveal>
    <div class="sec-label"><span class="n">+</span> More work</div>

    <article v-for="w in moreWork" :key="w.title" class="item">
      <h2>{{ w.title }}</h2>
      <p class="ctx">{{ w.ctx }}</p>
      <p>{{ w.summary }}</p>
      <TechDetails :items="w.details" class="more" />
    </article>
  </section>
</template>

<style scoped>
.item + .item { margin-top: 22px; padding-top: 28px; border-top: 1px dotted var(--rule); }
h2 { font-family: 'Fraunces Variable', serif; font-weight: 500; font-size: clamp(21px, 3.4vw, 26px); line-height: 1.2; }
.ctx { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--accent2); margin: 6px 0 10px; }
.more { margin-top: 6px; }
</style>
