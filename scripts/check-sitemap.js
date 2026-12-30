// Fails when the sitemap and the pages of the site are not the same, or a page has
// no valid date. Runs with `npm run lint`.
import { globSync, readFileSync } from 'node:fs'
import process from 'node:process'

const pages = globSync(['index.html', '{about,work,it}/**/index.html']).map((file) => {
  const canonical = readFileSync(file, 'utf8').match(/<link rel="canonical" href="([^"]+)"/)
  if (!canonical) throw new Error(`${file}: no canonical link`)
  return canonical[1]
})

const entries = readFileSync('public/sitemap.xml', 'utf8').split('<url>').slice(1).map(entry => ({
  url: entry.match(/<loc>(.+)<\/loc>/)?.[1],
  date: entry.match(/<lastmod>(.+)<\/lastmod>/)?.[1],
}))
const urls = entries.map(entry => entry.url)

const isDate = text => /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text))

const problems = [
  ...pages.filter(url => !urls.includes(url)).map(url => `missing in sitemap.xml: ${url}`),
  ...urls.filter(url => !pages.includes(url)).map(url => `in sitemap.xml, but not a page: ${url}`),
  ...urls.filter((url, i) => urls.indexOf(url) !== i).map(url => `twice in sitemap.xml: ${url}`),
  ...entries.filter(entry => !isDate(entry.date)).map(entry => `no valid lastmod in sitemap.xml: ${entry.url}`),
]

if (problems.length) {
  console.error(problems.join('\n'))
  process.exitCode = 1
}
