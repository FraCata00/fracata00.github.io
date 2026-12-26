<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { mdiGithub, mdiLinkedin, mdiMenu, mdiClose, mdiPasta, mdiWeatherSunny, mdiWeatherNight, mdiThemeLightDark } from '@mdi/js'
import { profile } from '../data/portfolio'
import { useAppTheme } from '../composables/useAppTheme'

const props = defineProps({
  // Relative path to the home page; empty on the home page itself.
  home: { type: String, default: '' },
})

const { mode, setMode } = useAppTheme()

const themeIcon = computed(() =>
  mode.value === 'light' ? mdiWeatherSunny
  : mode.value === 'dark' ? mdiWeatherNight
  : mdiThemeLightDark,
)

const themeLabel = computed(() =>
  mode.value === 'light' ? 'light'
  : mode.value === 'dark' ? 'dark'
  : 'system',
)

const themeCycle = ['system', 'light', 'dark']
function cycleMode() {
  const next = themeCycle[(themeCycle.indexOf(mode.value) + 1) % themeCycle.length]
  setMode(next)
}

// The contact footer is on every page; the other sections are on the home page.
const navItems = [
  { id: 'work', href: `${props.home}#work`, label: 'work' },
  { id: 'toolbox', href: `${props.home}#toolbox`, label: 'toolbox' },
  { id: 'oss', href: `${props.home}#oss`, label: 'open source' },
  { id: 'contact', href: '#contact', label: 'contact' },
]

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

// Scroll-spy: highlight the nav item for the section currently near the top.
const activeId = ref('')
const visibleIds = new Set()
let observer = null
onMounted(() => {
  const sections = navItems
    .map(item => document.getElementById(item.id))
    .filter(Boolean)
  if (!sections.length || typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visibleIds.add(e.target.id)
        else visibleIds.delete(e.target.id)
      }
      // first section (in document order) currently in the band; when none are
      // (e.g. scrolled back up to the hero/top), clear the highlight entirely
      const current = navItems.find(item => visibleIds.has(item.id))
      activeId.value = current ? current.id : ''
    },
    // thin detection band just below the app bar
    { rootMargin: '-78px 0px -75% 0px', threshold: 0 },
  )
  sections.forEach(s => observer.observe(s))
})

// Fullscreen mobile menu
const open = ref(false)
function onKey(e) {
  if (e.key === 'Escape') open.value = false
}
watch(open, (isOpen) => {
  if (typeof document !== 'undefined') {
    // lock background scroll while the overlay is up
    document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  }
  if (typeof window !== 'undefined') {
    if (isOpen) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  }
})
onUnmounted(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', onKey)
  if (typeof document !== 'undefined') document.documentElement.style.overflow = ''
  if (observer) observer.disconnect()
})
</script>

<template>
  <v-app-bar flat color="background" class="appbar" height="62">
    <v-container class="content d-flex align-center py-0">
      <a v-if="home" class="brand" :href="home">{{ profile.name }} {{ profile.surname }}</a>
      <button v-else type="button" class="brand" aria-label="Back to top" @click="scrollToTop">
        {{ profile.name }} {{ profile.surname }}
      </button>
      <v-chip size="small" variant="tonal" color="primary" label class="ml-3 otw" :append-icon="mdiPasta">
        <i>ciao!</i>
      </v-chip>
      <nav class="nav-links" aria-label="Page sections">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          :class="{ active: activeId === item.id }"
          :aria-current="activeId === item.id ? 'true' : undefined"
        >{{ item.label }}</a>
      </nav>
      <v-spacer />
      <v-btn :icon="themeIcon" variant="text" color="primary" :aria-label="`Switch theme (current: ${themeLabel})`"
        @click="cycleMode" />
      <v-btn class="social-btn" :icon="mdiLinkedin" variant="text" color="primary" :href="profile.linkedin"
        target="_blank" rel="noopener" aria-label="LinkedIn" />
      <v-btn class="social-btn" :icon="mdiGithub" variant="text" color="primary" :href="profile.github" target="_blank"
        rel="noopener" aria-label="GitHub" />
      <v-btn class="menu-btn" :icon="open ? mdiClose : mdiMenu" variant="text" color="primary"
        :aria-label="open ? 'Close menu' : 'Open menu'" :aria-expanded="open" @click="open = !open" />
    </v-container>
  </v-app-bar>

  <Teleport to="body">
    <Transition
      enter-active-class="tw-transition-opacity tw-duration-300 tw-ease-out motion-reduce:tw-transition-none"
      enter-from-class="tw-opacity-0"
      leave-active-class="tw-transition-opacity tw-duration-200 tw-ease-in motion-reduce:tw-transition-none"
      leave-to-class="tw-opacity-0"
    >
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        class="tw-fixed tw-inset-0 tw-z-[2400] tw-flex tw-flex-col tw-overflow-y-auto tw-bg-paper tw-px-4 tw-pt-[62px] tw-pb-[calc(26px+env(safe-area-inset-bottom))]"
      >
        <!-- same dot canvas as the page behind it -->
        <div aria-hidden="true" class="dot-canvas tw-absolute tw-inset-0 tw-z-0" />

        <nav
          class="tw-relative tw-z-[1] tw-flex tw-flex-1 tw-flex-col tw-justify-center tw-gap-0.5 tw-py-[18px]"
          aria-label="Page sections"
        >
          <a
            v-for="(item, i) in navItems"
            :key="item.href"
            :href="item.href"
            :style="{ animationDelay: `${i * 60 + 90}ms` }"
            class="tw-group tw-flex tw-animate-menu-rise tw-items-baseline tw-gap-4 tw-border-b tw-border-rule-soft tw-py-2.5 tw-font-serif tw-text-[clamp(34px,13vw,58px)] tw-font-medium tw-leading-[1.06] tw-tracking-[-0.02em] tw-no-underline tw-transition-[color,padding] tw-duration-200 hover:tw-pl-2 hover:tw-text-accent active:tw-pl-2 active:tw-text-accent motion-reduce:tw-animate-none"
            :class="activeId === item.id ? 'tw-text-accent tw-pl-2' : 'tw-text-ink'"
            :aria-current="activeId === item.id ? 'true' : undefined"
            @click="open = false"
          >
            <span class="tw-font-mono tw-text-[13px] tw-font-medium tw-tracking-[0.06em] tw-text-accent2">
              {{ String(i + 1).padStart(2, '0') }}
            </span>
            <span class="tw-flex-1">{{ item.label }}</span>
            <span
              class="tw--translate-x-1.5 tw-font-mono tw-text-2xl tw-text-accent tw-opacity-0 tw-transition tw-duration-200 group-hover:tw-translate-x-0 group-hover:tw-opacity-100 group-active:tw-translate-x-0 group-active:tw-opacity-100"
            >→</span>
          </a>
        </nav>

        <div class="tw-relative tw-z-[1] tw-flex tw-items-center tw-gap-1 tw-border-t tw-border-rule tw-pt-[14px]">
          <v-btn :icon="themeIcon" variant="text" color="primary"
            :aria-label="`Switch theme (current: ${themeLabel})`" @click="cycleMode" />
          <span class="tw-font-mono tw-text-[12px] tw-uppercase tw-tracking-[0.08em] tw-text-ink-soft">
            {{ themeLabel }}
          </span>
          <span class="tw-flex-1" />
          <v-btn :icon="mdiLinkedin" variant="text" color="primary" :href="profile.linkedin" target="_blank"
            rel="noopener" aria-label="LinkedIn" />
          <v-btn :icon="mdiGithub" variant="text" color="primary" :href="profile.github" target="_blank"
            rel="noopener" aria-label="GitHub" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.appbar {
  border-bottom: 1px solid var(--rule) !important;
  /* keep the real bar above the open menu panel (z-2400) so the brand stays put */
  z-index: 2450 !important;
}

.brand {
  font-family: 'Fraunces Variable', serif;
  font-weight: 500;
  font-size: 21px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  /* reset native button styles */
  appearance: none;
  background: none;
  border: 0;
  padding: 0;
  color: var(--ink);
  cursor: pointer;
  transition: color 0.2s;
}

.brand:hover {
  color: var(--accent);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 4px;
  margin-left: 20px;
}

.nav-links a {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--ink-soft);
  padding: 6px 10px;
  border-radius: 6px;
  transition: color 0.2s, background 0.2s;
  text-decoration: none;
}

.nav-links a:hover {
  color: var(--ink);
  background: var(--paper2);
  text-decoration: none;
}

.nav-links a.active {
  color: var(--accent);
  background: var(--paper2);
}

.menu-btn { display: none; }

/* Below 768px the desktop header gets cramped — switch to the fullscreen menu */
@media (max-width: 768px) {
  .otw { display: none; }
  .nav-links { display: none; }
  .social-btn { display: none; }
  .menu-btn { display: inline-flex; }
}

@media (max-width: 480px) {
  .brand { font-size: 17px; }
}
</style>
