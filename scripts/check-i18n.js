// Fails when en.js and it.js do not have the same keys. Runs with `npm run lint`.
import process from 'node:process'
import * as en from '../src/data/en.js'
import * as it from '../src/data/it.js'

const keys = (value, path = '') =>
  value && typeof value === 'object'
    ? Object.keys(value).flatMap(k => keys(value[k], path ? `${path}.${k}` : k))
    : [path]

const [enKeys, itKeys] = [new Set(keys({ ...en })), new Set(keys({ ...it }))]
const problems = [
  ...[...enKeys].filter(k => !itKeys.has(k)).map(k => `missing in it.js: ${k}`),
  ...[...itKeys].filter(k => !enKeys.has(k)).map(k => `missing in en.js: ${k}`),
]

if (problems.length) {
  console.error(problems.join('\n'))
  process.exitCode = 1
}
