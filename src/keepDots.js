// A line never starts with the dot of a list like "web · 2026".
export const keepDots = text => text.replaceAll(' ·', '\u00a0·')

// The same for a list of technologies, whose names also stay on one line.
export const stackLine = names => keepDots(names.map(n => n.replaceAll(' ', '\u00a0').replaceAll('-', '-\u2060')).join(' · '))
