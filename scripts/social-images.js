// Draws the social images, public/preview*.png. The dev server gives the fonts and
// the colours of the site; the titles and the code come from src/data/.
// Run `npm run images`.
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import * as code from '../src/data/code.js'
import * as en from '../src/data/en.js'
import * as it from '../src/data/it.js'
import { highlight } from '../src/highlight.js'
import { findBrowser } from './browser.js'

const HOME = {
  file: 'preview', code: code.heroCode, title: 'Francesco Cataldo',
  en: ['The software behind data-heavy services', 'Full-stack developer, Python & Django · Turin'],
  it: ['Il software dietro a servizi ricchi di dati', 'Sviluppatore full-stack, Python e Django · Torino'],
  lines: ['--red', '--orange', '--aqua', '--blue', '--purple'],
}
const STUDY = {
  en: ['Francesco Cataldo, full-stack developer'],
  it: ['Francesco Cataldo, sviluppatore full-stack'],
  lines: ['--paper', '--handle', '--code-bg'],
}
const CARDS = [
  HOME,
  { ...STUDY, file: 'preview-interpreting-platform', study: 'interpretingPlatform', stack: 'Django · PostgreSQL · Celery · Nuxt 4', code: code.acceptCode },
  { ...STUDY, file: 'preview-interpreter-app', study: 'interpreterApp', stack: 'Flutter · Dart · SIP / WebRTC', code: code.callCode },
  { ...STUDY, file: 'preview-monitoring-platform', study: 'monitoringPlatform', stack: 'Django · PostgreSQL · Celery', code: code.correctCode },
  { ...STUDY, file: 'preview-call-recordings', study: 'callRecordings', stack: 'Python · FastAPI · faster-whisper', code: code.findLiveCode },
  { ...STUDY, file: 'preview-italian-places', study: 'italianPlaces', stack: 'Python · Django · PyPI', dots: true, code: code.importCode },
]

const CSS = `
  body { --field: var(--range); --accent2: var(--accent); display: grid; grid-template: 330px 300px / 600px 600px; width: 1200px; background: var(--paper); font-family: var(--sans); line-height: 1.3; }
  header { grid-column: 1 / 3; align-self: center; padding: 0 64px; color: var(--ink-soft); font-size: 26px; }
  h1 { margin-bottom: 14px; color: var(--ink); font-size: 84px; text-wrap: balance; }
  h1.long { max-width: 1000px; font-size: 72px; }
  b { display: block; margin-bottom: 6px; color: var(--accent2); font-size: 32px; font-weight: 500; }
  pre { overflow: hidden; padding: 14px 66px; background: var(--code-bg); color: var(--code-fg); font: 18px/26px 'JetBrains Mono'; font-variant-ligatures: none; }
  svg { width: 100%; height: 100%; background: var(--field); border-left: 6px solid var(--handle); fill: none; stroke-width: 5; stroke-linejoin: round; }
  i { position: absolute; top: 448px; left: 571px; width: 64px; border-radius: 50%; background: var(--handle); color: var(--code-bg); font: 500 30px/62px 'JetBrains Mono'; font-variant-ligatures: none; text-align: center; }
`

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

function wave(color, i, { length }) {
  const y = n => (300 * (i + 1)) / (length + 1) + (90 / length) * Math.sin(n / (5 + i * 1.3) + i * 1.7) + 3 * Math.sin(n * 2.3 + i * 1.7)
  const points = Array.from({ length: 61 }, (_, n) => `${n * 10},${y(n).toFixed(1)}`)
  return `<polyline stroke="var(${color})" points="${points.join(' ')}"/>`
}

// The map of work/italian-places/, one dot for each municipality.
function italy() {
  const provinces = JSON.parse(readFileSync('src/data/comuni.json', 'utf8'))
  const dots = provinces.flatMap(p => p.comuni.map(([,, x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`))
  return `<g transform="translate(200 14) scale(0.272)" fill="var(--paper)">${dots.join('')}</g>`
}

function draw(card, lang) {
  const study = { en, it }[lang][card.study]
  const title = study?.title ?? card.title
  const [subtitle, detail = card.stack] = card[lang]
  return `<style>${CSS}</style>
    <header><h1 class="display ${title.length > 28 ? 'long' : ''}">${escape(title)}</h1><b>${subtitle}</b>${escape(detail)}</header>
    <pre>${highlight(card.code).map(p => `<span class="${p.type ?? ''}">${escape(p.text)}</span>`).join('')}</pre>
    <svg>${card.dots ? italy() : card.lines.map(wave).join('')}</svg><i>&lt;&gt;</i>`
}

const server = await createServer({ logLevel: 'warn' })
await server.listen()
const browser = await chromium.launch({ executablePath: findBrowser() })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' })
  await page.goto(server.resolvedUrls.local[0], { waitUntil: 'networkidle' })
  for (const card of CARDS) {
    for (const lang of ['en', 'it']) {
      const hue = card.study ? `hue-${en[card.study].mock}` : ''
      const tall = await page.evaluate(async ([html, hue]) => {
        document.body.className = hue
        document.body.innerHTML = html
        await document.fonts.ready
        return document.querySelector('header').offsetHeight > 330
      }, [draw(card, lang), hue])
      const name = card.file + (lang === 'it' ? '-it' : '')
      if (tall) throw new Error(`${name}: the text does not fit`)
      await page.screenshot({ path: `public/${name}.png` })
    }
  }
} finally {
  await browser.close()
  await server.close()
}
process.exit()
