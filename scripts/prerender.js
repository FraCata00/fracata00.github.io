// Writes the content of each page into its HTML file, so that it can be read
// before JavaScript runs, or without it. Last step of `npm run build`.
import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { renderToString } from 'vue/server-renderer'

const SERVER = 'dist-ssr'

// The fonts of the titles and of the text. The browser would find them only after the
// CSS, and on a slow network the letters would change two seconds later.
const fonts = ['fraunces-latin-opsz-normal', 'ibm-plex-sans-latin-400-normal'].map((name) => {
  const files = globSync(`assets/${name}-*.woff2`, { cwd: 'dist' })
  if (files.length !== 1) throw new Error(`expected one font ${name}`)
  return `<link rel="preload" href="/${files[0]}" as="font" type="font/woff2" crossorigin>\n`
}).join('')

for (const file of globSync('**/index.html', { cwd: 'dist' })) {
  const source = readFileSync(file, 'utf8')
  const find = (pattern) => {
    const match = source.match(pattern)
    if (!match) throw new Error(`${file}: no match for ${pattern}`)
    return match[1]
  }

  const entry = find(/<script type="module" src="\/src\/(.+)\.js">/)
  const { default: createPage } = await import(pathToFileURL(`${SERVER}/${entry}.js`))
  const { app, css } = createPage(
    find(/<html lang="(\w+)">/),
    lang => find(new RegExp(`hreflang="${lang}" href="([^"]+)"`)),
  )
  const context = {}
  const html = await renderToString(app, context)

  let page = readFileSync(`dist/${file}`, 'utf8')
  const insert = (marker, text) => {
    if (page.split(marker).length !== 2) throw new Error(`${file}: expected one ${marker}`)
    page = page.replace(marker, () => text)
  }
  // Vuetify finds its style by this id and reuses it.
  insert('</head>', `${fonts}<style id="vuetify-theme-stylesheet">${css}</style>\n</head>`)
  // The mobile menu is a teleport to the body: Vue needs its place to hydrate it.
  insert('<body>', `<body>${context.teleports?.body ?? ''}`)
  insert('<div id="app"></div>', `<div id="app">${html}</div>`)
  writeFileSync(`dist/${file}`, page)
  console.log(`prerendered ${file} (${Math.round(page.length / 1024)} kB)`)
}

rmSync(SERVER, { recursive: true })
