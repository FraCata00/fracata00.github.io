import url from './data/comuni.json?url'

// Without accents, which many leave out, and with the straight apostrophe of the names.
const simplify = text => text.normalize('NFD').replace(/\p{M}/gu, '').replaceAll('’', "'").toLowerCase()

// The municipalities of the map, one object each. The file is only for this page.
export async function loadPlaces() {
  const provinces = await (await fetch(url)).json()
  return provinces.flatMap(({ comuni, ...province }) =>
    comuni.map(([name, code, x, y]) => ({ name, key: simplify(name), code, x, y, province })))
}

// As in the public API, every word must be in the name, and shorter names come first.
// The API also wants the accents.
export function searchPlaces(places, query) {
  const words = simplify(query).split(/[\s,]+/).filter(Boolean)
  return places
    .filter(p => words.every(w => p.key.includes(w)))
    .sort((a, b) => a.name.length - b.name.length || a.name.localeCompare(b.name, 'it'))
}

// The region with the most of these places, and its share.
export function topRegion(places) {
  const counts = new Map()
  for (const { province: { region } } of places) counts.set(region, (counts.get(region) ?? 0) + 1)
  const [region, count] = [...counts].reduce((a, b) => (b[1] > a[1] ? b : a))
  return { region, share: Math.round((count / places.length) * 100) }
}
