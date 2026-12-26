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
const isDark = ref(false)

function resolveDark() {
  if (mode.value === 'system') return media ? media.matches : false
  return mode.value === 'dark'
}

function render() {
  isDark.value = resolveDark()
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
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
  return { mode, isDark, setMode }
}
