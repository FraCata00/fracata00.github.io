// The real screens of each project, by `mock`. A project without its file in
// src/shots/ shows the redrawn screen.
const files = import.meta.glob('./shots/*.js', { eager: true, import: 'default' })

export const shots = Object.fromEntries(
  Object.entries(files).map(([path, shot]) => [path.slice('./shots/'.length, -'.js'.length), shot]),
)
