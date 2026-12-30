---
name: case-study
description: Add or rewrite a project, its case study page or a technical detail in the portfolio, starting from work done in another repository.
---

# Case study

A project has a card on the home page (`projects`), for any reader, HR included, and its own page (an export like `monitoringPlatform`), for readers who want the decisions. The technical `details` at the end of the page are for developers.

## 1. Find the work

Read the source repository's documentation, history and code for the topic. Check authorship with `git shortlog -sn --no-merges HEAD -- <paths>` and `git log --author=Francesco`. For a decision, run `git blame -w -C` on the lines that implement it: a colleague may have written the rest of the file.

Read the code as it is today, not only the commit messages: every technology and technique you name must be there. Done when every claim you plan to make points to a commit or file by Francesco. Credit the rest to the team, or leave it out.

## 2. Draft

Copy the shape of an existing project in `src/data/en.js`, and write the same keys in Italian in `src/data/it.js`. Only `details` stay in English.

- Write short sentences. Outside `details`, say what a thing does instead of its technical name: "the database", "in the same step", not "PostgreSQL", "in one transaction". Only `stack` lists technologies, with their official names ("Django REST framework").
- `part` says what Francesco did and what colleagues did.
- Each of the `decisions` is a real trade-off: `problem`, `so` (what was done), `trade` (what it cost, or what was left out).
- `note` says whether the screen is real or redrawn, and that code and data are invented.
- In `details`, the `v` of each row is HTML: use only `<code>`. `code` is HTML too: copy the spans of an existing entry, and escape `<`, `>` and `&`.
- The code behind the screen goes in `src/data/code.js`: 10 to 14 lines, under 39 characters each, or they wrap on a phone. Invent it from the idea, never from the client's code. `src/highlight.js` colours only the keywords it lists: add the new ones.

State an outcome as a number only if it was measured. Otherwise describe what works now that did not before.

## 3. Anonymise

Read the draft as someone who knows the client. Replace client, product and people names, hostnames, internal identifiers, copied code and business figures with generic ones.

Done when each of those categories has been checked in the text, code, caption and screens.

## 4. Get approval

Show Francesco the full text in chat, in both languages, with the commits behind each claim. Pushing makes it public, so wait for a yes before you commit.

## 5. Build

Add the text, and update `toolbox` if it introduces a technology.

A new page needs:

- `work/<slug>/index.html` and `it/work/<slug>/index.html`, copied from another case study, with their own meta tags and `hreflang` links;
- `src/<slug>.js`, which passes the key of the text to `CaseStudy.vue`;
- the slug in `vite.config.js`, both URLs in `public/sitemap.xml` with the date as `lastmod`, and a card in `scripts/social-images.js`;
- its key in `STUDIES` of `src/search.js`, for the search;
- `page` in its entry of `projects`. The index at the top of the projects lists it by itself, but its title says how many there are: update `ui.sections.projects`.

A real screen, allowed by the rules in `CLAUDE.md`, goes in `public/shots/` and `src/shots.js`. A web page also needs `<file>-small.webp`, a crop for phones: put its edges between the elements, so that every icon, label and value is whole.

A redrawn screen is a `Mock*.vue` with invented data; use `MockWindow.vue` for a web app. Add it to `CaseStudy.vue`. If it is the main screen of a project, also add it with its snippet to `ProjectsSection.vue`, and give it a `.hue-<mock>` colour in `main.css`: a gruvbox one that no other project has, with a darker `--field` for the dark theme.

Run `npm run images`, `npm run build` and `npm run check`. Then, at 390 px, press "Show the code" and open the technical details: the snippet must not wrap, and long code must scroll inside its box.
