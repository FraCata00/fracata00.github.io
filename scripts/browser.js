// The Chromium browser already installed on this computer, for the scripts that
// need one. CHROME_PATH overrides it.
import { existsSync } from 'node:fs'
import process from 'node:process'

const PATHS = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]

export function findBrowser() {
  const path = PATHS.find(p => p && existsSync(p))
  if (!path) throw new Error('no Chromium browser found: set CHROME_PATH to one')
  return path
}
