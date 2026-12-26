# CLAUDE.md

Francesco Cataldo's portfolio: a static site (Vue 3, Vuetify, Tailwind 3, Vite) in plain JavaScript, served by GitHub Pages. Pushing to `main` deploys it.

## Checks

`npm run lint` and `npm run build` are what CI runs; there is no test suite. For a visual change, also look at `npm run preview` at 390×844 and 1280×800, in light and dark, with an empty console.

## Content

- The repo and its history are public. Describe client work anonymously: the domain and the problem, with invented code and generic model names.
- Site copy is in English and lives in `src/data/portfolio.js`. The hero title and lede are the exception: they are in `HeroSection.vue`.
- The role and stack are repeated in the `<head>` of `index.html` (meta tags, JSON-LD) and in the social image (`scripts/og-preview.svg`, exported to `public/preview.png`). Change them together.
- A long case study has its own page, a real HTML file without a router: `work/<slug>/index.html` (its own meta tags and the same CSP), an entry in `vite.config.js`, an entry script `src/<slug>.js` that passes its text from `portfolio.js` to `CaseStudy.vue`, a URL in `public/sitemap.xml` and a social image. In `projects`, `page` links to it and replaces `details`.
- `projects` is written for any reader, HR included. Technical text goes in `details`, closed by default. The screens (`Mock*.vue`) are recreated with invented data.
- To add or rewrite a case study, use the `case-study` skill.

## Styling

- Colours are the CSS variables at the top of `src/assets/main.css`. Tailwind maps to them, but `src/plugins/vuetify.js` and `public/404.html` hold copies: update all three.
- Tailwind classes take the `tw-` prefix, because unprefixed utilities belong to Vuetify.
- Dark mode is `data-theme` on `<html>`. The variables switch by themselves, so `dark:` variants are rarely needed.
- `.page > *` draws the divider and the section number. A new section only has to be a direct child of `PageShell` in `App.vue`, plus a link in `AppBar.vue`.
- Icons are imported one by one from `@mdi/js`; the MDI webfont is not installed.

## Security

- The CSP in every HTML page (`index.html`, `work/*/index.html`, `public/404.html`) allows only the site's own files. Put scripts in a file, install fonts from Fontsource, and serve images from the repo.
- `v-html` in `TechDetails.vue` is safe because its content is written by hand in `portfolio.js`. Keep it for that content only.
- GitHub Actions are pinned to a commit SHA, with the version in a comment.
- Files in `public/` are published as they are. Check PDFs and images for personal data and metadata first.

## Git

Branch from `main` and open a PR. Commits are one line in English, Conventional Commits style. Screenshots for a PR go in `docs/screenshots/<topic>/`.
