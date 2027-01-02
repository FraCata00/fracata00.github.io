# CLAUDE.md

Francesco Cataldo's portfolio: a static site (Vue 3, vue-i18n, Vuetify, Tailwind 4, Vite) in plain JavaScript, served by GitHub Pages. Pushing to `main` deploys it.

## Checks

- CI runs `npm run lint`, `npm run build` and `npm run check`. There are no unit tests. A hook runs the lint when you finish a turn.
- `npm run check`, after a build, opens every page in both themes: in Chrome at five widths, in WebKit (the engine of Safari) at two. Firefox runs only on GitHub, in `browsers.yml`: do not install it on this computer. It fails on console messages, accessibility problems, low contrast and content outside the page column. On the Italian home page it also opens the two menus and the search and, in Chrome, swipes over a screen. `npm run check -- it/work` checks only those pages.
- After a visible change, run it and look at the screenshots in `.screenshots/`. They do not show the open menu, the search, keyboard focus, large text, printing or the code behind the screens: open those yourself if you changed them.
- If the first screen changes, replace `preview.png` and `preview-dark.png`: the English home page at 1280×800, for the README.

## Prerendering

`npm run build` also renders every page in Node, and Vue hydrates that HTML in the browser. The dev server does not prerender: after a build, `npm run check` finds hydration errors.

- Use `window`, `document` and `navigator` only in `onMounted`, in event handlers or behind a check.
- The first render must be the same for every visitor. What depends on the theme, the browser language or the screen is set by CSS, by `public/theme-init.js` or after mounting.

## Content

- The repo and its history are public. Describe client work anonymously: the domain and the problem, with invented code, data and model names.
- Real product screens are in `public/shots/`, listed in `src/shots.js`. Add one only for a product that Spinforward already shows on its public site, or with its consent: a pull request is already public. Crop out names and logos, and leave out totals, counts and prices. The recording analyser has none: it shows a redrawn screen.
- All the copy is in `src/data/en.js` and `src/data/it.js`, with the same keys: change them together. The technical `details` are in English in both.
- Use `t()` for single strings and `tm()` for lists and objects. `t()` treats `{`, `}`, `@` and `|` as syntax; `tm()` returns them as they are.
- The role and stack are repeated in the `<head>` of `index.html` and `it/index.html` (meta tags, JSON-LD) and in `scripts/social-images.js`.
- Run `npm run images` after a change to the role, a case study title, `src/data/code.js` or the colours. It draws the social images again.
- When the content of a page changes, update its `lastmod` in `public/sitemap.xml`. Do not change it for style or code alone: Google ignores the dates if they are not true.
- `src/search.js` builds the search from these texts, so a changed text needs nothing else. A new kind of content does: add it to `siteEntries`, with an `id` on the page for its link.
- To add or rewrite a project or a case study, use the `case-study` skill.

## Styling

- The colours are [gruvbox](https://github.com/morhetz/gruvbox), on an ivory background in the light theme, as CSS variables at the top of `src/assets/main.css`. If you change one, update its copies: `src/plugins/vuetify.js` (light), the Vuetify block in `main.css` (dark), `public/404.html`, `public/favicon.svg` and the `theme-color` of every HTML page.
- Vuetify's utility classes (`d-flex`, `mt-3`, `text-center`) are not loaded, because they were most of the CSS: use the Tailwind ones, with the prefix (`tw:flex`, `tw:hover:underline`).
- Tailwind is for layout, spacing and simple text. Its colours and fonts are the variables of `main.css`, listed there under `@theme`. Keep in the `<style>` of the component what is long or unusual as a class: animations, pseudo-elements, changes to Vuetify, states of a parent. That CSS wins over the classes, so do not set the same property in both.
- Above 2200 px the root font size grows, and the whole site with it. Use `rem` for the widths and the large spaces that must grow with the text.
- Pages must work with the browser's text at 200%. Columns that hold text are `minmax(0, 1fr)`, or a long word pushes the others out of the window, where the page cuts them. Breakpoints that depend on the length of a text are in `em` or `rem`. Test with `Page.setFontSizes` of the DevTools protocol: a font size set on `html` does not move the media queries.
- Keep the colours calm. Each project has its own, in the `.hue-<mock>` classes. Orange (`--accent`) is for the brand, the navigation and the contacts.
- Everything stays inside the page column. Only a background colour (`.band`) fills the window.
- The opening of `CodeReveal.vue` is the only animation that starts by itself. Do not add others.

## Security

- The CSP in every HTML page, `public/404.html` included, allows only the site's own files. Put scripts in a file, install fonts from Fontsource, and serve images from the repo.
- `v-html` in `TechDetails.vue` is safe because its content is written by hand in `src/data/`. Keep it for that content only.
- Pin GitHub Actions to a commit SHA, with the version in a comment. The repository settings refuse unpinned actions, also inside other actions, and allow only those of GitHub and Trivy: Francesco must allow any other one there first.
- Files in `public/` are published as they are. Check PDFs and images for personal data and metadata first.

## Hosting

- Keep the repository public and its name unchanged. GitHub Free turns Pages off for a private repository. The name `fracata00.github.io` keeps the redirect from the old address and serves the Glassdeck page at `/glassdeck/`.
- The domain `francescocataldo.dev` is set in the Pages settings: a `CNAME` file is not needed. Its DNS is on Cloudflare with the proxy off, so that GitHub can renew the certificate. Ignore the Cloudflare notice "Proxying is required for most security and performance features": the proxy could also add scripts that the CSP blocks and a second cache to clear after a deploy.
- `hello@francescocataldo.dev` only receives: Cloudflare Email Routing forwards it to Francesco's own mailbox. Keep its MX, SPF and DKIM records, and only one SPF record. DMARC rejects email sent from the domain: to send from it, add the sending service to SPF and DKIM first.

## Git

Branch from `main` and open a PR. Commits are one line in English, Conventional Commits style. Add screenshots to a PR only when the design or the layout changes. Push them to the `screenshots` branch, in `<topic>/`, and link them by commit SHA. Never merge or delete that branch.
