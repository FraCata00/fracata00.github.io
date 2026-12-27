// Opens every page of dist/ in Chrome and in WebKit, the engine of Safari, or in the
// browsers listed in ENGINES. It fails if something is wrong:
// console messages, accessibility and contrast (axe), content outside the page
// column. Run it after `npm run build`. Screenshots go in .screenshots/.
//
//   npx playwright install webkit   once, and after an update of Playwright
//   npm run check                   every page
//   npm run check -- it/work        only the paths that contain this text
import { globSync, mkdirSync, rmSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import process from 'node:process'
import axe from 'axe-core'
import { chromium, firefox, webkit } from 'playwright'
import { preview } from 'vite'
import { findBrowser } from './browser.js'

const SHOTS = '.screenshots'
const COMPUTER = [1280, 800]
const PHONE = [390, 844]
const BROWSERS = [
  { engine: 'chrome', open: () => chromium.launch({ executablePath: findBrowser() }), sizes: [[2560, 1440], COMPUTER, [820, 1180], PHONE, [320, 640]] },
  { engine: 'webkit', open: () => webkit.launch(), sizes: [COMPUTER, PHONE] },
  { engine: 'firefox', open: () => firefox.launch(), sizes: [COMPUTER, PHONE] },
]
const ENGINES = (process.env.ENGINES ?? 'chrome,webkit').split(',')

// axe cannot measure a text over a pseudo-element, a gradient or another layer.
// This gives the blocks of the page a plain background instead of the one on
// their ::before (main.css), and puts each screen after its code, not over it.
const FLAT = `
  ::before, ::after { content: none !important }
  .page > * { background: var(--band) }
  pre { background-image: none !important }
  pre span { display: block }
  .box { display: block !important; height: auto !important }
  .box > * { position: static !important; clip-path: none !important }
  .handle, .box svg, .field svg, .map svg, .v-btn__overlay, .v-btn__underlay, .v-chip__underlay { display: none !important }
`

const paths = globSync('**/index.html', { cwd: 'dist' })
  .map(file => file.replace('index.html', ''))
  .filter(path => path.includes(process.argv[2] ?? ''))
if (!paths.length) throw new Error('no page to check: run `npm run build` first, or change the filter')

// What ends to the right of the page column or, outside the page, of the window.
// The site clips what sticks out, so it never scrolls sideways: it gets cut. What
// scrolls or is cut inside its own box does not count.
function outsideColumn() {
  const page = document.querySelector('.page')
  const edge = page.getBoundingClientRect().right - parseFloat(getComputedStyle(page).paddingRight)
  return [...document.querySelectorAll('body *')]
    .filter(e => !e.closest('pre, code, svg, .browser, .handle, .only-read'))
    .filter(e => e.getBoundingClientRect().right > (page.contains(e) && e !== page ? edge : innerWidth) + 1)
    .map(e => `${e.tagName.toLowerCase()}.${e.classList[0] ?? ''}`)
}

async function check(browser, engine, path, theme, [width, height]) {
  const name = `${path.replaceAll('/', '_') || 'home_'}${theme}-${width}-${engine}`
  const report = text => problems.push(`${name}: ${text}`)
  // Its own context, so that it is a window and not a tab in the background.
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('console', m => report(`console: ${m.text()}`))
  page.on('pageerror', e => report(`error: ${e.message}`))

  await page.goto(server.resolvedUrls.local[0] + path, { waitUntil: 'networkidle' })
  // The screens load when they come near the window: the screenshot needs them all.
  await page.$$eval('img', all => Promise.all(all.map((img) => {
    img.loading = 'eager'
    return img.decode()
  })))
  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true })

  const outside = await page.evaluate(outsideColumn)
  if (outside.length) report(`outside the column: ${outside.slice(0, 5).join(', ')}`)

  // Closed details hide their text from axe.
  await page.$$eval('details', all => all.forEach(d => { d.open = true }))
  await page.addStyleTag({ content: FLAT })
  await page.evaluate(axe.source)
  const { violations, incomplete } = await page.evaluate(() => window.axe.run())
  for (const { id, nodes } of violations) report(`axe ${id}: ${nodes.map(n => n.target).join(', ')}`)
  // A text that axe cannot measure is a problem too, except for symbols like the ticks.
  const unknown = await page.evaluate(nodes => nodes.filter(({ target, any: [{ data, relatedNodes }] }) => {
    if (data.messageKey === 'nonBmp') return false
    // In Firefox a text can be "partially obscured" by the block that contains it, which is behind it.
    const text = document.querySelector(target)
    return data.messageKey !== 'elmPartiallyObscured' || !relatedNodes.every(n => document.querySelector(n.target).contains(text))
  }), incomplete.filter(r => r.id === 'color-contrast').flatMap(r => r.nodes))
  if (unknown.length) report(`contrast not measured: ${unknown.map(({ target, any: [{ data, relatedNodes }] }) => `${target} (${data.messageKey} ${relatedNodes.map(n => n.target)})`).join(', ')}`)
  await context.close()
}

rmSync(SHOTS, { recursive: true, force: true })
mkdirSync(SHOTS)
const problems = []
const server = await preview({ logLevel: 'warn' })
try {
  for (const { engine, open, sizes } of BROWSERS.filter(b => ENGINES.includes(b.engine))) {
    const browser = await open()
    const views = paths.flatMap(path => sizes.flatMap(size => ['light', 'dark'].map(theme => [path, theme, size])))
    // A few at a time: the computers of GitHub are small.
    await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
      while (views.length) await check(browser, engine, ...views.shift())
    }))
    await browser.close()
  }
} finally {
  await server.close()
}

if (problems.length) console.error(problems.join('\n'))
console.log(`${paths.length} pages, ${problems.length} problems. Screenshots in ${SHOTS}/`)
process.exit(problems.length ? 1 : 0)
