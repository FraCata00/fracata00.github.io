// Draws the social images: scripts/og-*.svg and, from them, public/preview*.png.
// The titles, the stacks and the code come from src/data/. Run `npm run images`.
import { readFileSync, writeFileSync } from 'node:fs'
import { launch } from 'puppeteer-core'
import * as code from '../src/data/code.js'
import * as en from '../src/data/en.js'
import * as it from '../src/data/it.js'
import { highlight } from '../src/highlight.js'
import { findBrowser } from './browser.js'

// The light colours of src/assets/main.css.
const PAPER = '#f9f5d7'
const RANGE = '#f2e5bc'
const INK = '#3c3836'
const INK_SOFT = '#665c54'
const CODE_BG = '#1d2021'
const TOKENS = { tk: '#fb4934', ts: '#b8bb26', tf: '#8ec07c', tn: '#d3869b', tt: '#fabd2f' }

const CARDS = [
  {
    file: 'preview', code: code.heroCode, accent: '#af3a03', field: RANGE, handle: '#fe8019',
    lines: ['#9d0006', '#af3a03', '#427b58', '#076678', '#8f3f71'],
    text: {
      en: ['The software behind data-heavy services', 'Full-stack developer, Python & Django · Turin'],
      it: ['Il software dietro a servizi ricchi di dati', 'Sviluppatore full-stack, Python e Django · Torino'],
    },
  },
  { file: 'preview-interpreting-platform', study: 'interpretingPlatform', stack: 'Django · PostgreSQL · Celery · Nuxt 4', code: code.acceptCode, accent: '#076678', field: '#2b5660', handle: '#83a598' },
  { file: 'preview-interpreter-app', study: 'interpreterApp', stack: 'Flutter · Dart · SIP / WebRTC', code: code.callCode, accent: '#356647', field: '#43654d', handle: '#8ec07c' },
  { file: 'preview-monitoring-platform', study: 'monitoringPlatform', stack: 'Django · PostgreSQL · Celery', code: code.correctCode, accent: '#7c4f0a', field: '#98620f', handle: '#fabd2f' },
  { file: 'preview-call-recordings', study: 'callRecordings', stack: 'Python · FastAPI · faster-whisper', code: code.findLiveCode, accent: '#8f3f71', field: '#723e5c', handle: '#d3869b' },
]
const AUTHOR = { en: 'Francesco Cataldo, full-stack developer', it: 'Francesco Cataldo, sviluppatore full-stack' }

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

function wrap(text, max) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const longer = `${lines.at(-1)} ${word}`.trim()
    if (longer.length > max) lines.push(word)
    else lines[lines.length - 1] = longer
  }
  return lines
}

// SVG has no line breaks: one <text> per line, with spaces that do not collapse.
function drawCode(snippet, first, step) {
  const lines = [[]]
  for (const { type, text } of highlight(snippet)) {
    text.replaceAll(' ', '\u00a0').split('\n').forEach((part, i) => {
      if (i) lines.push([])
      if (part) lines.at(-1).push(type ? `<tspan fill="${TOKENS[type]}">${escape(part)}</tspan>` : escape(part))
    })
  }
  return lines
    .map((parts, i) => ({ y: first + i * step, text: parts.join('') }))
    .filter(({ y, text }) => text && y < 620)
    .map(({ y, text }) => `    <text x="66" y="${y}">${text}</text>`)
    .join('\n')
}

function drawLine(color, i, count, height) {
  const middle = 330 + (300 * (i + 1)) / (count + 1)
  const points = Array.from({ length: 61 }, (_, n) => {
    const y = middle + height * Math.sin(n / (5 + i * 1.3) + i * 1.7) + 3 * Math.sin(n * 2.3 + i * 1.7)
    return `${600 + n * 10},${y.toFixed(1)}`
  })
  return `    <polyline stroke="${color}" points="${points.join(' ')}"/>`
}

function draw(card, lang) {
  const title = card.study ? wrap({ en, it }[lang][card.study].title, 28) : ['Francesco Cataldo']
  const [subtitle, detail] = card.text?.[lang] ?? [AUTHOR[lang], card.stack]
  const size = card.study ? (title.length > 1 ? 72 : 84) : 96
  const top = title.length > 1 ? 112 : 150
  const end = top + (title.length - 1) * size * 1.06
  const lines = card.lines ?? [PAPER, card.handle, CODE_BG]

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Drawn by scripts/social-images.js -->
  <rect width="1200" height="630" fill="${PAPER}"/>
  <text font-family="Fraunces Variable, Fraunces, Georgia, serif" font-size="${size}" font-weight="500" letter-spacing="-2" fill="${INK}">${title.map((line, i) => `<tspan x="64" y="${Math.round(top + i * size * 1.06)}">${escape(line)}</tspan>`).join('')}</text>
  <text x="66" y="${Math.round(end + 58)}" font-family="IBM Plex Sans, Arial, sans-serif" font-size="32" font-weight="500" fill="${card.accent}">${escape(subtitle)}</text>
  <text x="66" y="${Math.round(end + 102)}" font-family="IBM Plex Sans, Arial, sans-serif" font-size="26" fill="${INK_SOFT}">${escape(detail)}</text>
  <rect y="330" width="600" height="300" fill="${CODE_BG}"/>
  <g font-family="JetBrains Mono, monospace" font-size="18" fill="#ebdbb2" style="font-variant-ligatures:none">
${card.study ? drawCode(card.code, 366, 27) : drawCode(card.code, 358, 26)}
  </g>
  <rect x="600" y="330" width="600" height="300" fill="${card.field}"/>
  <g fill="none" stroke-width="5" stroke-linejoin="round">
${lines.map((color, i) => drawLine(color, i, lines.length, card.study ? 30 : 17)).join('\n')}
  </g>
  <rect x="597" y="330" width="6" height="300" fill="${card.handle}"/>
  <circle cx="600" cy="480" r="32" fill="${card.handle}"/>
  <path d="M592 469l-11 11 11 11M608 469l11 11-11 11" fill="none" stroke="${CODE_BG}" stroke-width="4"/>
</svg>
`
}

const font = (family, weight, file) => {
  const data = readFileSync(`node_modules/${file}`).toString('base64')
  return `@font-face { font-family: '${family}'; font-weight: ${weight}; src: url(data:font/woff2;base64,${data}) }`
}
const css = [
  font('Fraunces Variable', '100 900', '@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2'),
  font('IBM Plex Sans', 400, '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2'),
  font('IBM Plex Sans', 500, '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2'),
  font('JetBrains Mono', 400, '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2'),
].join('\n')

const browser = await launch({ executablePath: findBrowser(), headless: true })
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630 })
  for (const card of CARDS) {
    for (const lang of ['en', 'it']) {
      const name = card.file + (lang === 'it' ? '-it' : '')
      const svg = draw(card, lang)
      writeFileSync(`scripts/${name.replace(/^preview-(?!it$)/, 'og-').replace(/^preview/, 'og-preview')}.svg`, svg)
      await page.setContent(`<style>${css} body { margin: 0 } svg { display: block }</style>${svg}`)
      await page.evaluate(() => document.fonts.ready)
      const wide = await page.$$eval('text', all => all.filter(t => t.getBBox().x + t.getBBox().width > 1150).length)
      if (wide) throw new Error(`${name}: a line is too long`)
      await page.screenshot({ path: `public/${name}.png` })
    }
  }
} finally {
  await browser.close()
}
