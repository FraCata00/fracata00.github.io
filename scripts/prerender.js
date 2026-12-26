// Writes the content of each page into its HTML file, so that it can be read
// before JavaScript runs, or without it. Last step of `npm run build`.
import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const SERVER = 'dist-ssr'
const find = (text, pattern, what, file) => {
  const match = text.match(pattern)
  if (!match) throw new Error(`${file}: ${what} not found`)
  return match[1]
}

// Vuetify picks its theme when the app starts. Until then, this rule gives the
// light theme class the dark colours if theme-init.js has set the dark theme.
function darkStyle(css) {
  const rule = find(css, /\.v-theme--editorial-dark \{([^}]*)\}/, 'dark theme', 'Vuetify')
  return `@layer vuetify-utilities { @layer theme-base { [data-theme="dark"] .v-theme--editorial {${rule}} } }`
}

const files = globSync('**/index.html', { cwd: 'dist' })
for (const file of files) {
  const source = readFileSync(file, 'utf8')
  const entry = find(source, /<script type="module" src="\/src\/(.+)\.js">/, 'entry script', file)
  const lang = find(source, /<html lang="(\w+)">/, 'lang', file)
  const otherLang = lang === 'it' ? 'en' : 'it'
  const href = find(source, new RegExp(`hreflang="${otherLang}" href="([^"]+)"`), 'hreflang link', file)

  const { default: render } = await import(pathToFileURL(`${SERVER}/${entry}.js`))
  const { html, body, css } = await render({
    lang,
    otherPage: { lang: otherLang, href: new URL(href).pathname },
  })

  let page = readFileSync(`dist/${file}`, 'utf8')
  const insert = (marker, text) => {
    if (page.split(marker).length !== 2) throw new Error(`${file}: expected one ${marker}`)
    page = page.replace(marker, () => text)
  }
  insert('</head>', `<style id="vuetify-theme-stylesheet">${css}</style>\n<style>${darkStyle(css)}</style>\n</head>`)
  insert('<body>', `<body>${body}`)
  insert('<div id="app"></div>', `<div id="app">${html}</div>`)
  writeFileSync(`dist/${file}`, page)
  console.log(`prerendered ${file} (${Math.round(page.length / 1024)} kB)`)
}

rmSync(SERVER, { recursive: true })
