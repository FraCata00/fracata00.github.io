// Opens every page of dist/ in a browser and fails if something is wrong:
// console messages, accessibility (axe), sideways scroll, content outside the
// page column. Run it after `npm run build`. Screenshots go in .screenshots/.
//
//   npm run check                 every page
//   npm run check -- it/work      only the paths that contain this text
import { existsSync, globSync, mkdirSync, rmSync } from 'node:fs'
import process from 'node:process'
import axe from 'axe-core'
import { launch } from 'puppeteer-core'
import { preview } from 'vite'
import { findBrowser } from './browser.js'

const SHOTS = '.screenshots'
// Two themes at the two main sizes. At the others only the layout can change.
const VIEWS = [
  { width: 1280, height: 800, themes: ['light', 'dark'] },
  { width: 390, height: 844, themes: ['light', 'dark'] },
  { width: 820, height: 1180, themes: ['light'] },
  { width: 320, height: 640, themes: ['light'] },
]

if (!existsSync('dist/index.html')) throw new Error('dist/ is missing: run `npm run build` first')

const filter = process.argv[2] ?? ''
const paths = globSync('**/index.html', { cwd: 'dist' })
  .map(file => file.replace(/index\.html$/, ''))
  .filter(path => path.includes(filter))
if (!paths.length) throw new Error(`no page contains "${filter}"`)

const jobs = paths.flatMap(path => VIEWS.flatMap(({ themes, ...size }) => themes.map(theme => ({ path, theme, size }))))
const total = jobs.length

// The parts of a page that end to the right of its column. What scrolls or is
// cut inside its own box does not count.
function outsideColumn() {
  const page = document.querySelector('.page')
  const edge = page.getBoundingClientRect().right - parseFloat(getComputedStyle(page).paddingRight)
  return [...page.querySelectorAll('*')]
    .filter(e => !e.closest('pre, code, svg, .browser, .handle, .only-read'))
    .filter(e => e.getBoundingClientRect().right > edge + 1)
    .map(e => `${e.tagName.toLowerCase()}.${e.classList[0] ?? ''}`)
}

async function check(browser, base, { path, theme, size }) {
  const context = await browser.createBrowserContext()
  const page = await context.newPage()
  const problems = []
  page.on('console', m => problems.push(`console: ${m.text()}`))
  page.on('pageerror', e => problems.push(`error: ${e.message}`))
  page.on('requestfailed', r => problems.push(`not loaded: ${r.url()}`))

  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: theme },
    { name: 'prefers-reduced-motion', value: 'reduce' },
  ])
  await page.setViewport(size)
  await page.goto(base + path, { waitUntil: 'networkidle0' })

  const name = `${path.replaceAll('/', '_') || 'home_'}${theme}-${size.width}`
  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true })

  // Closed details hide their text from axe.
  await page.$$eval('details', all => all.forEach(d => { d.open = true }))
  await page.evaluate(axe.source)
  const { violations } = await page.evaluate(() => window.axe.run())
  for (const v of violations) problems.push(`axe ${v.id}: ${v.nodes.map(n => n.target).join(', ')}`)

  const scroll = await page.evaluate(() => document.documentElement.scrollWidth)
  if (scroll > size.width) problems.push(`scrolls sideways: ${scroll}px`)
  const outside = await page.evaluate(outsideColumn)
  if (outside.length) problems.push(`outside the column: ${outside.slice(0, 5).join(', ')}`)

  await context.close()
  return problems.map(p => `${name}: ${p}`)
}

rmSync(SHOTS, { recursive: true, force: true })
mkdirSync(SHOTS)
const server = await preview({ preview: { port: 4199 }, logLevel: 'warn' })
const browser = await launch({ executablePath: findBrowser(), headless: true })
const problems = []
try {
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      problems.push(...await check(browser, server.resolvedUrls.local[0], job))
    }
  }))
} finally {
  await browser.close()
  await server.close()
}

if (problems.length) console.error(problems.join('\n'))
console.log(`${total} views, ${problems.length} problems. Screenshots in ${SHOTS}/`)
process.exit(problems.length ? 1 : 0)
