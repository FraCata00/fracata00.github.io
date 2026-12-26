# CLAUDE.md

Francesco Cataldo's portfolio: a static site (Vue 3, vue-i18n, Vuetify, Tailwind 3, Vite) in plain JavaScript, served by GitHub Pages. Pushing to `main` deploys it.

## Checks

- `npm run lint` and `npm run build` are what CI runs. There are no unit tests.
- `npm run check`, after a build, opens every page in a browser, in light and dark, at 1280, 820, 390 and 320 px. It fails on console messages (hydration included), accessibility problems, low contrast, sideways scroll and content outside the page column. `npm run check -- it/work` checks only those pages.
- After a change that can be seen, run it and look at the screenshots it leaves in `.screenshots/`: it does not judge how a page looks. For a review of the design, use the `visual-review` skill.
- A hook lints each file you edit. It does not see the changes made with shell commands: run the lint yourself after those.
- `security.yml` scans dependencies and secrets with Trivy.

## Prerendering

`npm run build` also renders every page in Node, and `scripts/prerender.js` writes the result into its HTML file. In the browser, Vue hydrates that HTML.

- Use `window`, `document` and `navigator` only in `onMounted`, in event handlers or behind a check: component setup also runs in Node.
- The first render must be the same for every visitor. What depends on the theme, the browser language or the screen is set by CSS, by `public/theme-init.js` or after mounting.
- The dev server does not prerender. Check hydration with `npm run build` and `npm run check`.

## Content

- The repo and its history are public. Describe client work anonymously: the domain and the problem, with invented code and generic model names.
- The site is in English (`/`) and Italian (`/it/`). All the copy lives in `src/data/en.js` and `src/data/it.js`, which have the same keys: change them together (`npm run lint` fails if a key is missing). `src/mountPage.js` sets the vue-i18n locale from the `lang` of the page. Use `t()` for single strings and `tm()` for lists and objects; `t()` treats `{`, `}`, `@` and `|` as syntax, `tm()` returns them as they are.
- The technical `details` stay in English on the Italian pages too.
- The role and stack are repeated in the `<head>` of `index.html` and `it/index.html` (meta tags, JSON-LD) and in the social images (`scripts/social-images.js`). Change them together, then run `npm run images`, which draws the images again. Do it also after a change to a case study title, to `src/data/code.js` or to the colours.
- A long case study has its own page, a real HTML file per language without a router: `work/<slug>/index.html` and `it/work/<slug>/index.html` (their own meta tags, `hreflang` links and the same CSP), the slug in `vite.config.js`, an entry script `src/<slug>.js` that passes the key of its text to `CaseStudy.vue`, both URLs in `public/sitemap.xml` and a card in `scripts/social-images.js`. In `projects`, `page` links to it and replaces `details`. A new `mock` also needs its component and snippet in `ProjectsSection.vue`, its component in `CaseStudy.vue` and its colour in `main.css`.
- `src/data/code.js` has the invented snippets behind the screens of the home page, the same in both languages. Keep their lines under 39 characters, or they wrap on a phone. `src/highlight.js` colours them and knows only the words they use: add new keywords there.
- `projects` is written for any reader, HR included. Technical text goes in `details`, closed by default. The screens (`Mock*.vue`) are recreated with invented data.
- To add or rewrite a case study, use the `case-study` skill.

## Styling

The rules are in `.claude/rules/styling.md`. They load when you read a component or a stylesheet; read them first if you change one in another way.

## Security

- The CSP in every HTML page (`index.html`, `work/*/index.html`, the same under `it/`, `public/404.html`) allows only the site's own files. Put scripts in a file, install fonts from Fontsource, and serve images from the repo.
- `v-html` in `TechDetails.vue` is safe because its content is written by hand in `src/data/`. Keep it for that content only.
- GitHub Actions are pinned to a commit SHA, with the version in a comment.
- Files in `public/` are published as they are. Check PDFs and images for personal data and metadata first.

## Git

Branch from `main` and open a PR. Commits are one line in English, Conventional Commits style. Screenshots for a PR go in `docs/screenshots/<topic>/`.
