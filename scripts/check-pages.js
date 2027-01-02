// Opens every page of dist/ in Chrome and in WebKit, the engine of Safari, or in the
// browsers listed in ENGINES, in both themes or in those listed in THEMES. It fails if something is wrong:
// console messages, accessibility and contrast (axe), content outside the page
// column. Run it after `npm run build`. Screenshots go in .screenshots/: all of them
// on your computer, those with a problem on GitHub.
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
for (const engine of ENGINES) {
  if (!BROWSERS.some(b => b.engine === engine)) throw new Error(`unknown browser in ENGINES: ${engine}`)
}
const THEMES = (process.env.THEMES ?? 'light,dark').split(',')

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
  .handle, .box svg, .field svg, .map svg, .v-btn__overlay, .v-btn__underlay, .v-chip__underlay, .v-field__overlay, .v-field__outline { display: none !important }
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

// Opens a page and waits until it has loaded everything, also what it asks for after
// the start, like the map of the municipalities. The "networkidle" of Playwright
// does the same, but waits half a second every time.
async function visit(page, path) {
  const loading = new Set()
  page.on('request', r => loading.add(r))
  for (const end of ['requestfinished', 'requestfailed']) page.on(end, r => loading.delete(r))
  await page.goto(server.resolvedUrls.local[0] + path)
  for (let quiet = 0; quiet < 3; quiet = loading.size ? 0 : quiet + 1) await page.waitForTimeout(50)
}

// The screens load when they come near the window: the screenshot needs them all.
const loadScreens = page => page.$$eval('img', all => Promise.all(all.map((img) => {
  img.loading = 'eager'
  return img.decode()
})))

const shoot = (page, name) => page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true })

async function check(browser, engine, path, theme, [width, height]) {
  const name = `${path.replaceAll('/', '_') || 'home_'}${theme}-${width}-${engine}`
  let failed = false
  const report = (text) => {
    failed = true
    problems.push(`${name}: ${text}`)
  }
  // Its own context, so that it is a window and not a tab in the background.
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('console', m => report(`console: ${m.text()}`))
  page.on('pageerror', e => report(`error: ${e.message}`))

  await visit(page, path)
  await loadScreens(page)
  if (!process.env.CI) await shoot(page, name)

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

  // The screenshots are a third of the time: on GitHub, only of what has a problem.
  // The page is opened again, because this one is without its backgrounds.
  if (process.env.CI && failed) {
    const again = await context.newPage()
    await visit(again, path)
    await loadScreens(again)
    await shoot(again, name)
  }
  await context.close()
}

// The two menus and the search, with a word in it, opened and closed with the keyboard.
async function checkMenus(browser, engine, path, theme) {
  for (const [button, menu, [width, height], word = ''] of [
    ['.menu-btn', '[role=dialog]', PHONE],
    ['.options-btn', '.options', COMPUTER],
    ['.search-btn', '.v-command-palette', PHONE, 'django'],
    ['.search-field', '.v-command-palette', COMPUTER, 'django'],
  ]) {
    const report = text => problems.push(`${menu} ${theme}-${engine}: ${text}`)
    const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme, reducedMotion: 'reduce' })
    // Chrome says it when the search opens, because the button has the focus. It is not a problem.
    page.on('console', m => m.text().startsWith('Autofocus processing was blocked') || report(`console: ${m.text()}`))
    page.on('pageerror', e => report(`error: ${e.message}`))
    await visit(page, path)
    await page.locator(button).press('Enter')
    // The menus take a moment to open and to close.
    await page.waitForTimeout(500)
    await page.keyboard.type(word)
    await page.keyboard.press('ArrowDown')
    if (word && !await page.locator(`${menu} a[aria-selected=true]`).count()) report(`no result for "${word}"`)
    if (!await page.locator(`${menu} :focus`).count()) report('the focus does not enter the menu')
    await page.evaluate(axe.source)
    const { violations } = await page.evaluate(s => window.axe.run(s), menu)
    for (const { id } of violations) report(`axe ${id}`)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
    if (!await page.locator(`${button}:focus`).count()) report('the focus does not go back to the button')
    await page.close()
  }
}

// A finger on a screen: up and down it scrolls the page, sideways it moves the
// divider. Only Chrome can simulate it.
async function checkSwipe(browser, path) {
  const page = await browser.newPage({ viewport: { width: PHONE[0], height: PHONE[1] }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  await visit(page, path)
  const cdp = await page.context().newCDPSession(page)
  const box = page.locator('.field .box').first()
  async function dividerAfter(dx, dy) {
    await box.evaluate(e => e.scrollIntoView({ block: 'center' }))
    const { x, y, width, height } = await box.boundingBox()
    const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
    for (let i = 0; i <= 20; i++) {
      await touch(i ? 'touchMove' : 'touchStart', [{ x: x + width / 2 + dx * i / 20, y: y + height / 2 + dy * i / 20 }])
    }
    await touch('touchEnd', [])
    await page.waitForTimeout(200)
    return box.evaluate(e => Number(e.style.getPropertyValue('--x')))
  }
  if (await dividerAfter(20, -120) !== 0) problems.push('swipe: scrolling the page moves the divider')
  if (await dividerAfter(100, 10) < 50) problems.push('swipe: a finger does not move the divider')
  await page.close()
}

rmSync(SHOTS, { recursive: true, force: true })
mkdirSync(SHOTS)
const problems = []
const server = await preview({ logLevel: 'warn' })
try {
  for (const { engine, open, sizes } of BROWSERS.filter(b => ENGINES.includes(b.engine))) {
    const browser = await open()
    const views = paths.flatMap(path => sizes.flatMap(size => THEMES.map(theme => [path, theme, size])))
    // A few at a time: the computers of GitHub are small.
    await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
      while (views.length) await check(browser, engine, ...views.shift())
    }))
    if (paths.includes('it/')) {
      await Promise.all(THEMES.map(theme => checkMenus(browser, engine, 'it/', theme)))
      if (engine === 'chrome' && THEMES.includes('light')) await checkSwipe(browser, 'it/')
    }
    await browser.close()
  }
} finally {
  await server.close()
}

if (problems.length) console.error(problems.join('\n'))
console.log(`${paths.length} pages, ${problems.length} problems. Screenshots in ${SHOTS}/`)
process.exit(problems.length ? 1 : 0)
