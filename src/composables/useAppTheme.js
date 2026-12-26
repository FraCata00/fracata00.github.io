import { ref } from 'vue'

const STORAGE_KEY = 'theme' // 'light' | 'dark' | 'system'

const media =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null

// Browsers that block storage throw on any access to it.
function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}
const saved = readSaved()

// system | light | dark
const mode = ref(['light', 'dark', 'system'].includes(saved) ? saved : 'system')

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
