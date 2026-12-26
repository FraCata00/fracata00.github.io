// The real screens of each project, by `mock`. The recording analyser has
// none: it shows a redrawn screen.
const files = import.meta.glob('./shots/*.js', { eager: true, import: 'default' })

export const shots = Object.fromEntries(
  Object.entries(files).map(([path, shot]) => [path.slice('./shots/'.length, -'.js'.length), shot]),
)
