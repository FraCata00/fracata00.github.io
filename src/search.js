import MiniSearch from 'minisearch'

// The search of the whole site. The texts are already in every page: there is no
// index to download or to keep up to date.

// Without accents and capitals. "fatture" also finds "fattura" and "fatturazione",
// "invoices" also "invoice", "servizio" also "servizi".
function processTerm(term) {
  const plain = term.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  return plain.length > 5 ? plain.replace(/(?:i?[aeio]|e?s)$/, '') : plain
}
// The words of a text also have "sql" for PostgreSQL: a search starts from the start of a word.
function textTerms(word) {
  const term = processTerm(word)
  return /.sql$/.test(term) ? [term, 'sql'] : [term]
}

// "djnago" is Django, but "react" is not REST: two different letters at most.
function isTypo({ queryTerms, terms }) {
  const extra = (a, b) => [...b].reduce((rest, c) => rest.replace(c, ''), a).length
  return queryTerms.every(q => terms.some(t => extra(q, t) + extra(t, q) <= 2))
}

const STUDIES = ['interpretingPlatform', 'interpreterApp', 'monitoringPlatform', 'callRecordings', 'italianPlaces']

// What the search can do, each with the query that says it.
const COMMANDS = {
  light: "UPDATE portfolio SET theme = 'light';",
  dark: "UPDATE portfolio SET theme = 'dark';",
  system: "UPDATE portfolio SET theme = 'system';",
  lang: 'UPDATE portfolio SET lang = ',
  email: "SELECT email FROM contacts WHERE name = 'Francesco';",
}

function siteCommands(tm, otherLang) {
  const actions = tm('ui.search.actions')
  return Object.entries(COMMANDS).map(([id, sql]) => {
    const { title, also } = actions[id]
    return { kind: 'command', command: id, title, texts: [], also, sql: id === 'lang' ? `${sql}'${otherLang}';` : sql }
  })
}

// Everything that can be found: a title, where it leads and its texts.
function siteEntries(tm, home) {
  const cards = tm('projects')
  const studies = STUDIES.map((name) => {
    const study = tm(name)
    return { study, page: `${home}work/${name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}/`, card: cards.find(p => p.mock === study.mock) }
  })
  const { chapters, music, flights } = tm('story')
  const about = `${home}about/`

  return [
    ...studies.map(({ study, page, card }) => ({
      kind: 'project', hue: study.mock, title: study.title, note: study.ctx, href: page, stack: study.stack,
      texts: [study.summary, study.part, ...(card?.built ?? []), study.flow.text, ...study.also],
    })),
    ...studies.flatMap(({ study, page }) => study.decisions.map((d, i) => ({
      kind: 'decision', hue: study.mock, title: d.title, note: study.title, href: `${page}#decision-${i + 1}`,
      texts: [d.problem, d.so, d.trade?.text ?? ''],
    }))),
    ...tm('toolbox').map(g => ({ kind: 'tool', title: g.h, note: '', href: `${home}#toolbox`, stack: g.items, texts: [] })),
    ...chapters.map((c, i) => ({ kind: 'about', title: c.title, note: c.when, href: `${about}#chapter-${i + 1}`, stack: c.tags, texts: c.text })),
    { kind: 'about', title: flights.title, note: '', href: `${about}#flights`, texts: [...flights.text, ...flights.cities.map(c => `${c.name}: ${c.text}`)] },
    { kind: 'about', title: music.title, note: '', href: `${about}#music`, texts: [music.text, ...music.playlists.flatMap(p => p.songs.map(s => `${s.title}, ${s.artist}`))] },
    ...tm('contacts').map(c => ({ kind: 'contact', title: c.kind, note: c.label, href: c.href, texts: [] })),
  ]
}

// Returns a function that takes a query and gives the entries, the best first.
export function createSearch(tm, home, otherLang) {
  const entries = [...siteEntries(tm, home), ...siteCommands(tm, otherLang)].map((e, id) => ({ ...e, id }))
  const index = new MiniSearch({
    fields: ['title', 'stack', 'also', 'note', 'texts'],
    // The note of a decision is the title of its project, which is a result already.
    extractField: (e, field) => (field === 'note' && e.kind === 'decision' ? '' : [e[field] ?? ''].flat().join('\n')),
    processTerm: textTerms,
    searchOptions: {
      processTerm,
      prefix: true,
      combineWith: 'AND',
      boost: { title: 4, stack: 3 },
      boostDocument: id => ({ command: 10, project: 1.5 })[entries[id].kind] ?? 1,
    },
  })
  index.addAll(entries)

  return (query) => {
    // Before the first word, the projects: for those who do not know what to look for.
    if (!query.trim()) return entries.filter(e => e.kind === 'project')
    const exact = index.search(query)
    // Only then with a wrong letter or two swapped ones, and only in titles and
    // technologies: in the long texts almost every word is close to another.
    const found = exact.length ? exact : index.search(query, { fields: ['title', 'stack', 'also'], prefix: false, fuzzy: term => (term.length < 5 ? 0 : 2), filter: isTypo })
    return found.map(({ id, terms }) => {
      const e = entries[id]
      const count = text => mark(text, terms).filter(p => p.hit).length
      const sentences = e.texts.flatMap(text => text.split(/(?<=[.!?:])\s+/))
      const best = sentences.reduce((a, s) => (count(s) > count(a) ? s : a), '')
      return { ...e, terms, excerpt: e.stack?.some(count) ? e.stack.join(' · ') : best }
    })
  }
}

// The text split in parts, where `hit` is a word that the search found.
export function mark(text, terms = []) {
  return text.split(/([\p{L}\p{N}]+)/u).filter(Boolean).map(part => ({ text: part, hit: textTerms(part).some(term => terms.includes(term)) }))
}
