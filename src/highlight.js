// Splits a snippet of data/code.js into { type, text } parts. It knows the few
// words those snippets use, in Python, SQL and Dart. The types have the names
// of the spans in the technical details: main.css colours both.
const KEYWORDS = [
  'def|return|if|not|for|in|raise|class|extends|final|const|required',
  'SELECT|UPDATE|SET|ILIKE|FROM|JOIN|ON|WHERE|BETWEEN|AND|GROUP|ORDER|BY|AS|LIMIT',
].join('|')

const PATTERN = new RegExp([
  '(?<ts>"""[^]*?"""|\'[^\'\n]*\')',
  `(?<tk>\\b(?:${KEYWORDS})\\b)`,
  '(?<tn>\\b\\d+\\b|:(?:start|end)\\b)',
  '(?<tt>\\b[A-Z]\\w*)',
  '(?<tf>@[\\w.]+|\\w+(?=\\())',
].join('|'), 'g')

export function highlight(code) {
  const parts = []
  let end = 0
  for (const match of code.matchAll(PATTERN)) {
    if (match.index > end) parts.push({ text: code.slice(end, match.index) })
    const type = Object.keys(match.groups).find(k => match.groups[k])
    parts.push({ type, text: match[0] })
    end = match.index + match[0].length
  }
  if (end < code.length) parts.push({ text: code.slice(end) })
  return parts
}
