# CLAUDE.md

Francesco Cataldo's portfolio: a static site (Vue 3, vue-i18n, Vuetify, Tailwind 3, Vite) in plain JavaScript, served by GitHub Pages. Pushing to `main` deploys it.

## Checks

`npm run lint` and `npm run build` are what CI runs; there is no test suite. A second workflow, `security.yml`, scans dependencies and secrets with Trivy. For a visual change, also look at `npm run preview` at 390×844, 820×1180 and 1280×800, in light and dark, with an empty console, and check that nothing scrolls sideways at 320.

## Prerendering

`npm run build` also renders every page in Node, and `scripts/prerender.js` writes the result into its HTML file. In the browser, Vue hydrates that HTML.

- Use `window`, `document` and `navigator` only in `onMounted`, in event handlers or behind a check: component setup also runs in Node.
- The first render must be the same for every visitor. What depends on the theme, the browser language or the screen is set by CSS, by `public/theme-init.js` or after mounting.
- The dev server does not prerender. Check hydration with `npm run build` and `npm run preview`: the console must be empty.

## Content

- The repo and its history are public. Describe client work anonymously: the domain and the problem, with invented code and generic model names.
- The site is in English (`/`) and Italian (`/it/`). All the copy lives in `src/data/en.js` and `src/data/it.js`, which have the same keys: change them together (`npm run lint` fails if a key is missing). `src/mountPage.js` sets the vue-i18n locale from the `lang` of the page. Use `t()` for single strings and `tm()` for lists and objects; `t()` treats `{`, `}`, `@` and `|` as syntax, `tm()` returns them as they are.
- The technical `details` stay in English on the Italian pages too.
- The role and stack are repeated in the `<head>` of `index.html` and `it/index.html` (meta tags, JSON-LD) and in the social images (`scripts/og-preview*.svg`, exported to `public/preview*.png`). Change them together.
- A long case study has its own page, a real HTML file per language without a router: `work/<slug>/index.html` and `it/work/<slug>/index.html` (their own meta tags, `hreflang` links and the same CSP), the slug in `vite.config.js`, an entry script `src/<slug>.js` that passes the key of its text to `CaseStudy.vue`, both URLs in `public/sitemap.xml` and a social image per language. In `projects`, `page` links to it and replaces `details`. A new `mock` also needs its component and snippet in `ProjectsSection.vue`, its component in `CaseStudy.vue` and its colour in `main.css`.
- `src/data/code.js` has the invented snippets behind the screens of the home page, the same in both languages. Keep their lines under 39 characters, or they wrap on a phone. `src/highlight.js` colours them and knows only the words they use: add new keywords there.
- `projects` is written for any reader, HR included. Technical text goes in `details`, closed by default. The screens (`Mock*.vue`) are recreated with invented data.
- To add or rewrite a case study, use the `case-study` skill.

## Styling

- Colours are the CSS variables at the top of `src/assets/main.css`. Tailwind maps to them. Update the copies too: `src/plugins/vuetify.js` (light), the Vuetify block in `main.css` (dark), `public/404.html`, `public/favicon.svg`, the `theme-color` of every HTML page and the social images.
- The palette is [gruvbox](https://github.com/morhetz/gruvbox). Each project has its colour, the `.hue-<mock>` classes in `main.css`: `--field` behind the screen (a second, darker value for the dark theme), `--handle` for the divider, `--accent2` for text and for the project's links. Orange (`--accent`) is for the brand, the navigation and the contacts.
- Keep the colours calm. Text needs a contrast of 4.5:1 on its background, in both themes; lines and controls need 3:1.
- `CodeReveal.vue` shows a screen with its code behind it. Its opening animation is CSS, so it starts before hydration. It is the only animation of the page: keep it so.
- Fonts are `var(--serif)` and `var(--sans)`, defined in `src/assets/fonts.css` with fallbacks scaled to the same width. If a font changes, measure its fallbacks again.
- Tailwind classes take the `tw-` prefix, because unprefixed utilities belong to Vuetify.
- Dark mode is `data-theme` on `<html>`, for Vuetify too: its theme never changes. The variables switch by themselves, so `dark:` variants are rarely needed.
- `.page > *` draws the rails, the divider and its marks; `.band`, or `--band`, fills the width of the window with a colour. Everything else stays inside the column: a screen or a chart wider than the text looks like a mistake. A new section only has to be a direct child of `PageShell` in `App.vue`, plus a link in `AppBar.vue`.
- Font sizes are in `rem`, so that they follow the browser's text size.
- Icons are imported one by one from `@mdi/js`; the MDI webfont is not installed.

## Security

- The CSP in every HTML page (`index.html`, `work/*/index.html`, the same under `it/`, `public/404.html`) allows only the site's own files. Put scripts in a file, install fonts from Fontsource, and serve images from the repo.
- `v-html` in `TechDetails.vue` is safe because its content is written by hand in `src/data/`. Keep it for that content only.
- GitHub Actions are pinned to a commit SHA, with the version in a comment.
- Files in `public/` are published as they are. Check PDFs and images for personal data and metadata first.

## Git

Branch from `main` and open a PR. Commits are one line in English, Conventional Commits style. Screenshots for a PR go in `docs/screenshots/<topic>/`.
