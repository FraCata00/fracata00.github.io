<script setup>
import { computed, inject, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { mdiCheck, mdiDotsHorizontal, mdiGithub, mdiLinkedin, mdiMagnify, mdiMenu, mdiClose, mdiPasta, mdiTranslate, mdiWeatherSunny, mdiWeatherNight, mdiThemeLightDark } from '@mdi/js'
import { useI18n } from 'vue-i18n'
import { useAppTheme } from '../composables/useAppTheme'
import { scrollToTop } from '../scrollToTop'

const props = defineProps({
  // Relative path to the home page; empty on the home page itself.
  home: { type: String, default: '' },
  // On the About page, whose item in the menu is the page itself.
  about: Boolean,
  // The search is open.
  searching: Boolean,
})

defineEmits(['search'])

const { t, tm } = useI18n()
const profile = tm('profile')
const otherPage = inject('otherPage')
// Only the other language has a link.
const languages = [{ lang: 'it', name: 'Italiano' }, { lang: 'en', name: 'English' }]
  .map(l => (l.lang === otherPage.lang ? { ...l, href: otherPage.href } : l))

const { mode, setMode } = useAppTheme()

const themeIcons = { system: mdiThemeLightDark, light: mdiWeatherSunny, dark: mdiWeatherNight }
const themeIcon = computed(() => themeIcons[mode.value])

const themeLabel = computed(() => t(`ui.theme.${mode.value}`))

const themeCycle = ['system', 'light', 'dark']
function cycleMode() {
  const next = themeCycle[(themeCycle.indexOf(mode.value) + 1) % themeCycle.length]
  setMode(next)
}

// The keys of the search. The page does not know the computer until it is mounted.
const shortcut = ref('⌘K')
onMounted(() => {
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = 'Ctrl K'
})

// The contact footer is on every page; the other sections are on the home page.
const navItems = [
  { id: 'work', href: `${props.home}#work`, label: t('ui.nav.work') },
  { id: 'toolbox', href: `${props.home}#toolbox`, label: t('ui.nav.toolbox') },
  { id: 'oss', href: `${props.home}#oss`, label: t('ui.nav.oss') },
  { id: 'about', href: props.about ? '#main' : `${props.home}#about`, label: t('ui.nav.about') },
  { id: 'contact', href: '#contact', label: t('ui.nav.contact') },
]

// Scroll-spy: highlight the nav item for the section currently near the top.
const pageId = props.about ? 'about' : ''
const activeId = ref(pageId)
const visibleIds = new Set()
let atEnd = false
let observer = null
let endObserver = null
// The first section, in document order, that is in the band. When there is none, such
// as at the top of the page, only the item of the page itself is highlighted.
function highlight() {
  activeId.value = atEnd ? 'contact' : navItems.find(item => visibleIds.has(item.id))?.id ?? pageId
}
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visibleIds.add(e.target.id)
        else visibleIds.delete(e.target.id)
      }
      highlight()
    },
    // Thin band just below the app bar. It starts 2px under the point where a link
    // stops the page (scroll-padding-top), or the section before would count too.
    { rootMargin: '-80px 0px -75% 0px' },
  )
  navItems.map(item => document.getElementById(item.id)).filter(Boolean).forEach(s => observer.observe(s))

  // On a tall window the page ends before the contacts reach the band.
  endObserver = new IntersectionObserver((entries) => {
    atEnd = entries.at(-1).intersectionRatio >= 0.98
    highlight()
  }, { threshold: 0.98 })
  endObserver.observe(document.getElementById('contact'))
})

// Fullscreen mobile menu
const open = ref(false)
const menuButton = ref(null)
const menu = ref(null)
function onKey(e) {
  if (e.key !== 'Escape') return
  open.value = false
  menuButton.value.$el.focus()
}
// Above this width the menu button is hidden, so an open menu could not be closed.
// Keep it the same as in the style below.
let narrow = null
function onWidth(e) {
  if (!e.matches) open.value = false
}
onMounted(() => {
  narrow = window.matchMedia('(max-width: 53.75em)')
  narrow.addEventListener('change', onWidth)
})

// The search opens also from the keyboard, over the menu.
watch(() => props.searching, (searching) => {
  if (searching) open.value = false
})

function onBrand() {
  open.value = false
  // After the page can scroll again.
  nextTick(scrollToTop)
}

// Going back can restore the page as it was left, with the menu open.
function onShow(e) {
  if (e.persisted) open.value = false
}
onMounted(() => window.addEventListener('pageshow', onShow))

function setBackground(isOpen) {
  // lock scroll and keep the keyboard out of the page while the overlay is up
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  for (const el of document.querySelectorAll('#main, .skip-link, .to-top')) el.inert = isOpen
}
watch(open, (isOpen) => {
  setBackground(isOpen)
  if (isOpen) {
    window.addEventListener('keydown', onKey)
    // The menu is at the end of the document, far from its button.
    nextTick(() => menu.value?.querySelector('a').focus())
  }
  else window.removeEventListener('keydown', onKey)
})
onUnmounted(() => {
  narrow?.removeEventListener('change', onWidth)
  window.removeEventListener('pageshow', onShow)
  window.removeEventListener('keydown', onKey)
  setBackground(false)
  observer?.disconnect()
  endObserver?.disconnect()
})
</script>

<template>
  <v-app-bar flat color="background" class="appbar" height="62">
    <v-container class="content bar">
      <a v-if="home" class="brand" :href="home">{{ profile.name }} {{ profile.surname }}</a>
      <button v-else type="button" class="brand" :aria-label="`${profile.name} ${profile.surname}, ${t('ui.backToTop')}`" @click="onBrand">
        {{ profile.name }} {{ profile.surname }}
      </button>
      <v-chip size="small" variant="tonal" color="primary" label class="otw" :append-icon="mdiPasta">
        <i lang="it">ciao!</i>
      </v-chip>
      <nav class="nav-links" :aria-label="t('ui.nav.label')">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          :class="{ active: activeId === item.id }"
          :aria-current="activeId === item.id ? (pageId === item.id ? 'page' : 'true') : undefined"
        >{{ item.label }}</a>
      </nav>
      <v-spacer />
      <button type="button" class="search-field" aria-keyshortcuts="/ Meta+K Control+K" @click="$emit('search')">
        {{ t('ui.search.open') }}<kbd aria-hidden="true">{{ shortcut }}</kbd>
      </button>
      <v-btn class="search-btn" :icon="mdiMagnify" variant="text" color="primary" :aria-label="t('ui.search.open')"
        aria-keyshortcuts="/ Meta+K Control+K" @click="$emit('search')" />
      <v-menu location="bottom end" offset="6" z-index="2460">
        <template #activator="{ props: activator }">
          <v-btn v-bind="activator" class="options-btn" :icon="mdiDotsHorizontal" variant="text" color="primary"
            :aria-label="t('ui.options')" />
        </template>
        <!-- The roles of a menu: those of v-list are for a list, which cannot contain these items. -->
        <v-list class="options" density="compact" width="13.5rem" role="menu" :aria-label="t('ui.menu.label')">
          <div role="group" :aria-label="t('ui.theme.title')">
            <v-list-subheader aria-hidden="true">{{ t('ui.theme.title') }}</v-list-subheader>
            <v-list-item v-for="m in themeCycle" :key="m" :title="t(`ui.theme.${m}`)" :prepend-icon="themeIcons[m]"
              :append-icon="mode === m ? mdiCheck : undefined" role="menuitemradio" :aria-checked="mode === m"
              @click="setMode(m)" />
          </div>
          <div role="group" :aria-label="t('ui.language')">
            <v-list-subheader aria-hidden="true">{{ t('ui.language') }}</v-list-subheader>
            <v-list-item v-for="l in languages" :key="l.lang" :title="l.name" :prepend-icon="mdiTranslate"
              :append-icon="l.href ? undefined : mdiCheck" :href="l.href" :lang="l.lang" :hreflang="l.href && l.lang"
              role="menuitemradio" :aria-checked="!l.href" />
          </div>
          <div role="group" :aria-label="t('ui.profiles')">
            <v-list-subheader aria-hidden="true">{{ t('ui.profiles') }}</v-list-subheader>
            <v-list-item title="LinkedIn" :prepend-icon="mdiLinkedin" :href="profile.linkedin" target="_blank" rel="noopener" role="menuitem" />
            <v-list-item title="GitHub" :prepend-icon="mdiGithub" :href="profile.github" target="_blank" rel="noopener" role="menuitem" />
          </div>
        </v-list>
      </v-menu>
      <v-btn ref="menuButton" class="menu-btn" :icon="open ? mdiClose : mdiMenu" variant="text" color="primary"
        :aria-label="open ? t('ui.menu.close') : t('ui.menu.open')" :aria-expanded="open" @click="open = !open" />
    </v-container>
  </v-app-bar>

  <Teleport to="body">
    <Transition
      enter-active-class="tw:transition-opacity tw:duration-300 tw:ease-out tw:motion-reduce:transition-none"
      enter-from-class="tw:opacity-0"
      leave-active-class="tw:transition-opacity tw:duration-200 tw:ease-in tw:motion-reduce:transition-none"
      leave-to-class="tw:opacity-0"
    >
      <div
        v-if="open"
        ref="menu"
        role="dialog"
        :aria-label="t('ui.menu.label')"
        class="tw:fixed tw:inset-0 tw:z-[2400] tw:flex tw:flex-col tw:overflow-y-auto tw:bg-paper tw:font-sans tw:px-[calc((100vw-var(--frame))/2+var(--pad))] tw:pt-[62px] tw:pb-[calc(26px+env(safe-area-inset-bottom))]"
      >
        <nav
          class="tw:flex tw:flex-1 tw:flex-col tw:justify-center tw:gap-0.5 tw:py-[18px]"
          :aria-label="t('ui.nav.label')"
        >
          <a
            v-for="(item, i) in navItems"
            :key="item.href"
            :href="item.href"
            :style="{ animationDelay: `${i * 60 + 90}ms` }"
            class="tw:flex tw:animate-menu-rise tw:items-baseline tw:gap-4 tw:border-b tw:border-rule-soft tw:py-2.5 tw:font-serif tw:text-[clamp(2rem,1rem+7vw,3.25rem)] tw:font-medium tw:leading-[1.06] tw:tracking-[-0.02em] tw:transition-[color,padding] tw:duration-200 tw:hover:pl-2 tw:hover:text-accent tw:active:pl-2 tw:active:text-accent tw:motion-reduce:animate-none"
            :class="activeId === item.id ? 'tw:text-accent tw:pl-2' : 'tw:text-ink'"
            :aria-current="activeId === item.id ? (pageId === item.id ? 'page' : 'true') : undefined"
            @click="open = false"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="tw:flex tw:flex-wrap tw:items-center tw:gap-1 tw:border-t tw:border-rule tw:pt-[14px]">
          <v-btn class="tw:-ml-2 tw:min-h-12" :prepend-icon="themeIcon" variant="text" color="primary" @click="cycleMode">
            {{ t('ui.theme.title') }}: {{ themeLabel }}
          </v-btn>
          <span class="tw:flex-1" />
          <a class="lang-switch" :href="otherPage.href" :hreflang="otherPage.lang" :lang="otherPage.lang"
            :aria-label="otherPage.lang === 'it' ? 'IT, Italiano' : 'EN, English'">{{ otherPage.lang }}</a>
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
/* The dots, not their button, line up with the edge of the column. */
.options-btn { margin-right: -15px; }
.appbar {
  border-bottom: 1px solid var(--rule) !important;
  /* keep the real bar above the open menu panel (z-2400) so the brand stays put */
  z-index: 2450 !important;
}

/* The size of the page column comes from main.css. */
.bar { display: flex; align-items: center; padding-block: 0; }

.brand {
  font-family: var(--serif);
  font-weight: 500;
  font-size: 1.3125rem;
  letter-spacing: -0.01em;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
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
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 1rem;
  color: var(--ink);
  padding: 0 11px;
  white-space: nowrap;
  transition: color 0.2s;
  text-underline-offset: 0.35em;
}

.nav-links a:hover { color: var(--accent); }

.nav-links a.active { color: var(--accent); text-decoration: underline; }

.lang-switch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  font-size: 0.9375rem;
  font-weight: 500;
  text-transform: uppercase;
}

.options {
  border: 1px solid var(--rule);
  border-radius: 10px !important;
  background: var(--paper) !important;
  color: var(--ink);
}
.options, .options :deep(*) { font-family: var(--sans) !important; }
.options :deep(.v-list-item__spacer) { width: 12px; }
.options :deep(.v-list-item) { min-height: 44px; color: var(--ink); text-decoration: none; }
.options :deep(.v-list-item-title) { font-size: 0.9375rem; text-transform: capitalize; }
.options :deep(.v-list-item[href] .v-list-item-title) { text-transform: none; }
/* Inside the item: the menu cuts what is outside. */
.options :deep(.v-list-item:focus-visible) { outline-offset: -3px; }
.options :deep(.v-icon) { color: var(--accent); opacity: 1; font-size: 1.25rem; }
.options :deep(.v-list-subheader) { min-height: 30px; font-size: 0.8125rem; color: var(--ink-soft); opacity: 1; }

.otw { margin-left: 12px; }
.menu-btn { display: none; }

/* The search looks like the links, with its keys. Next to the menu button it is the lens. */
.search-btn { display: none; }
.search-field { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 11px; border: 0; background: none; color: var(--ink); font: 1rem var(--sans); white-space: nowrap; cursor: pointer; }
.search-field:hover { color: var(--accent); }
.search-field kbd { min-width: 1.75em; color: var(--ink-soft); font: 0.875rem var(--sans); text-align: start; }

/* In em, so that the menu also comes in when the browser's text is large. */
@media (max-width: 60em) {
  .otw { display: none; }
  .nav-links { gap: 0; margin-left: 12px; }
  .nav-links a { padding-inline: 6px; }
}

/* Below 860px (53.75em) the Italian labels no longer fit: switch to the fullscreen menu */
@media (max-width: 53.75em) {
  .nav-links, .search-field, .options-btn { display: none; }
  .search-btn { display: inline-flex; }
  .menu-btn { display: inline-flex; }
}

@media (max-width: 480px) {
  /* Very large text must leave room for the buttons. */
  .brand { font-size: min(1.0625rem, 5.4vw); }
}
</style>
