// Opens every page of dist/ in a browser and fails if something is wrong:
// console messages, accessibility (axe), low contrast, sideways scroll, content
// outside the page column. Run it after `npm run build`. Screenshots go in .screenshots/.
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

// The texts with less contrast than WCAG AA asks for. axe skips the ones over
// layers or pseudo-elements, which here are most of them: this puts the
// backgrounds of the ancestors one over the other, then the text, and compares.
function lowContrast() {
  // Computed colours are rgb(), from 0 to 255, or color(srgb), from 0 to 1.
  const parse = (color) => {
    const [r, g, b, alpha = 1] = color.match(/[\d.]+(e-?\d+)?/g).map(Number)
    if (color.startsWith('rgb')) return { rgb: [r / 255, g / 255, b / 255], alpha }
    if (color.startsWith('color(srgb ')) return { rgb: [r, g, b], alpha }
    throw new Error(`cannot read the colour ${color}`)
  }
  const over = (color, under) => {
    const { rgb, alpha } = parse(color)
    return rgb.map((v, i) => v * alpha + under[i] * (1 - alpha))
  }
  const luminance = (rgb) => {
    const [r, g, b] = rgb.map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  const low = []
  for (const e of document.querySelectorAll('body *')) {
    const hasText = [...e.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.data.trim())
    if (!hasText || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue

    const box = e.getBoundingClientRect()
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    const ancestors = []
    for (let p = e; p; p = p.parentElement) ancestors.unshift(p)
    let back = [1, 1, 1]
    for (const p of ancestors) {
      const area = p.getBoundingClientRect()
      const style = getComputedStyle(p)
      // A label can be next to its parent, like the one of a dot in a chart. In
      // a box that scrolls, a text out of sight still has the box behind it.
      const inside = style.overflowX !== 'visible'
        || (x >= area.left && x <= area.right && y >= area.top && y <= area.bottom)
      // The colour of a block of the page is on its ::before (main.css).
      if (p.parentElement?.matches('.page')) back = over(getComputedStyle(p, '::before').backgroundColor, back)
      if (inside) back = over(style.backgroundColor, back)
    }
    const style = getComputedStyle(e)
    const [light, dark] = [luminance(back), luminance(over(style.color, back))].sort((a, b) => b - a)
    const ratio = (light + 0.05) / (dark + 0.05)
    const size = parseFloat(style.fontSize)
    const large = size >= 24 || (size >= 18.66 && style.fontWeight >= 700)
    if (ratio < (large ? 3 : 4.5)) low.push(`"${e.textContent.trim().slice(0, 24)}" ${ratio.toFixed(2)}`)
  }
  return [...new Set(low)]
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

  const low = await page.evaluate(lowContrast)
  if (low.length) problems.push(`low contrast: ${low.join(', ')}`)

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
