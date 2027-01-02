# Francesco Cataldo's portfolio

[![CI & Deploy](https://github.com/FraCata00/fracata00.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/FraCata00/fracata00.github.io/actions/workflows/deploy.yml)
[![Security scan](https://github.com/FraCata00/fracata00.github.io/actions/workflows/security.yml/badge.svg)](https://github.com/FraCata00/fracata00.github.io/actions/workflows/security.yml)

**[francescocataldo.dev](https://francescocataldo.dev)** · [in italiano](https://francescocataldo.dev/it/)

<a href="https://francescocataldo.dev"><img src="preview.png" width="49%" alt="Home page, light theme" /></a> <a href="https://francescocataldo.dev"><img src="preview-dark.png" width="49%" alt="Home page, dark theme" /></a>

A static site in English and Italian, with a home page, an About page and five case studies:
[an interpreting services platform](https://francescocataldo.dev/work/interpreting-platform/),
[a phone interpreting app](https://francescocataldo.dev/work/interpreter-app/),
[a structural monitoring platform](https://francescocataldo.dev/work/monitoring-platform/),
[a phone recording analyser](https://francescocataldo.dev/work/call-recordings/) and
[an open source Django package](https://francescocataldo.dev/work/italian-places/).
The screens are real, except those of the recording analyser and two details, which are redrawn. Their data is invented. The page of the Django package has a map of the Italian municipalities, with public data from ISTAT (CC BY 4.0). On the home page, a divider shows some invented code behind each screen. `⌘K`, `Ctrl K` or `/` searches the whole site.

## Stack

| Part      | Choice                                                    |
| --------- | --------------------------------------------------------- |
| Framework | Vue 3, plain JavaScript                                   |
| UI        | Vuetify 4 and Tailwind CSS 4 (`tw:` prefix)               |
| Languages | vue-i18n                                                  |
| Search    | MiniSearch, in the command palette of Vuetify             |
| Build     | Vite 8, one prerendered HTML file per page and language   |
| Hosting   | GitHub Pages, deployed by GitHub Actions                  |
| Domain    | `francescocataldo.dev`, with the DNS on Cloudflare        |

## Run it locally

You need the Node version in `.nvmrc`. `check` and `images` also need Chrome, Brave or Chromium, and `check` needs WebKit: `npx playwright install webkit`.

```bash
npm ci
npm run dev        # development server
npm run build      # production build in dist/, with prerendered pages
npm run preview    # serve the production build
npm run lint       # ESLint, the same keys in both languages, and every page in the sitemap
npm run check      # opens every built page in Chrome and WebKit and looks for problems
npm run images     # draws the social images again
```

## Where things are

```
index.html, about/,
work/<slug>/                  # the English pages
it/                           # the same pages in Italian
public/                       # copied as is: 404 page, sitemap, social images, real screens
scripts/                      # prerendering, checks, social images
.claude/                      # a hook and a skill for Claude Code
src/
├── data/en.js, it.js         # all the text of the site
├── data/code.js              # the invented code shown behind the screens
├── data/comuni.json          # the map of the Django package, written by scripts/comuni.py
├── shots.js                  # the real screens of each project
├── highlight.js              # colours that code
├── search.js                 # the search of the site, from the texts in data/
├── i18n.js                   # vue-i18n setup
├── mountPage.js              # setup shared by all pages
├── main.js, App.vue          # the home page
├── about.js, AboutPage.vue   # the page about me
├── <slug>.js, CaseStudy.vue  # the case studies, which share one template
├── components/               # sections, app bar, real and redrawn screens (RealShot, Mock*), divider (CodeReveal)
└── assets/main.css           # colours and shared styles
```

To change a text, edit it in both `src/data/en.js` and `src/data/it.js`.
`npm run lint` fails when a key is missing in one of them.

## CI and security

- **`deploy.yml`** lints and builds every pull request, then opens the pages in Chrome with `npm run check`, one job for each theme. If the check fails, the screenshots of the pages with a problem are attached to the run. A push to `main` also publishes the site.
- **`browsers.yml`** does the same check in Firefox and in WebKit, the engine of Safari, at the same time, on pull requests. It is separate, so that a slow download of the browsers does not delay the site.
- **`security.yml`** runs [Trivy](https://trivy.dev) on pull requests, on `main` and every Monday. It fails on high and critical CVEs in the dependencies, build tools included, and on committed secrets.
- CodeQL looks for vulnerabilities in the code and in the workflows. It is turned on in the repository settings, so it has no file here.
- Dependabot proposes updates every month. GitHub Actions must be pinned to a commit SHA, and only those of GitHub and Trivy can run.
- A Content Security Policy in every page allows only the site's own files.

## License

The code is under the [MIT License](LICENSE). The texts are © Francesco Cataldo. The product screens in `public/shots/` belong to Spinforward or its clients: the licence does not cover them. The colours are from [gruvbox](https://github.com/morhetz/gruvbox).
