---
paths:
  - "src/**/*.{vue,css}"
  - "src/plugins/vuetify.js"
  - "tailwind.config.js"
  - "public/404.html"
---

# Styling

- Colours are the CSS variables at the top of `src/assets/main.css`. Tailwind maps to them. Update the copies too: `src/plugins/vuetify.js` (light), the Vuetify block in `main.css` (dark), `public/404.html`, `public/favicon.svg`, the `theme-color` of every HTML page and `scripts/social-images.js`.
- The palette is [gruvbox](https://github.com/morhetz/gruvbox). Each project has its colour, the `.hue-<mock>` classes in `main.css`: `--field` behind the screen (a second, darker value for the dark theme), `--handle` for the divider, `--accent2` for text and for the project's links. Orange (`--accent`) is for the brand, the navigation and the contacts.
- Keep the colours calm. Text needs a contrast of 4.5:1 on its background, in both themes; lines and controls need 3:1.
- `CodeReveal.vue` shows a screen with its code behind it. Its opening animation is CSS, so it starts before hydration. It is the only animation of the page: keep it so.
- Fonts are `var(--serif)` and `var(--sans)`, defined in `src/assets/fonts.css` with fallbacks scaled to the same width. If a font changes, measure its fallbacks again.
- Tailwind classes take the `tw-` prefix, because unprefixed utilities belong to Vuetify.
- Dark mode is `data-theme` on `<html>`, for Vuetify too: its theme never changes. The variables switch by themselves, so `dark:` variants are rarely needed.
- `.page > *` draws the rails, the divider and its marks; `.band`, or `--band`, fills the width of the window with a colour. Everything else stays inside the column: a screen or a chart wider than the text looks like a mistake. A new section only has to be a direct child of `PageShell` in `App.vue`, plus a link in `AppBar.vue`.
- Font sizes are in `rem`, so that they follow the browser's text size.
- Icons are imported one by one from `@mdi/js`; the MDI webfont is not installed.
