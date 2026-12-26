// A line never starts with the dot of a list like "web · 2026".
export const keepDots = text => text.replaceAll(' ·', '\u00a0·')
