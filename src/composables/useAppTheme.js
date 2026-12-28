import { ref } from 'vue'

const STORAGE_KEY = 'theme' // 'light' | 'dark' | 'system'

const media =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null

// Browsers that block storage throw on any access to it.
function readSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return ['light', 'dark'].includes(saved) ? saved : 'system'
  } catch {
    return 'system'
  }
}

// system | light | dark
const mode = ref(readSaved())

function resolveDark() {
  if (mode.value === 'system') return media ? media.matches : false
  return mode.value === 'dark'
}

function render() {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', resolveDark() ? 'dark' : 'light')
    // The browser bar follows the chosen theme, not only the system one.
    const paper = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()
    if (paper) document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.content = paper })
  }
}

media?.addEventListener('change', () => {
  if (mode.value === 'system') render()
})

if (typeof window !== 'undefined') {
  // The theme may have changed in another tab, or on the page the visitor comes back
  // from: the browser shows this one again as it was.
  const update = () => {
    mode.value = readSaved()
    render()
  }
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) update()
  })
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) update()
  })
  // Paper is white: the dark theme would print pale text.
  window.addEventListener('beforeprint', () => document.documentElement.setAttribute('data-theme', 'light'))
  window.addEventListener('afterprint', render)
}

function setMode(next) {
  mode.value = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Storage blocked: the choice lasts until the page is closed.
  }
  render()
}

render()

export function useAppTheme() {
  return { mode, setMode }
}
