---
name: case-study
description: Add or rewrite a project, its case study page or a technical detail in the portfolio, starting from work done in another repository.
---

# Case study

A project has up to three parts:

- its card on the home page, in `projects`, written for any reader;
- its own page, an export like `monitoringPlatform`, for readers who want the decisions;
- the technical `details` at the end of that page, for developers.

## 1. Find the work

Read the source repository's documentation, history and code for the topic. Check authorship with `git shortlog -sn --no-merges HEAD -- <paths>` and `git log --author=Francesco`.

Read the code as it is today, not only the commit messages: every technology and technique you name must be there. Done when every claim you plan to make points to a commit or file by Francesco. Credit the rest to the team, or leave it out.

## 2. Draft

Copy the shape of an existing project in `src/data/en.js`, and write the same keys in Italian in `src/data/it.js`. Only `details` stay in English.

**Card and page.** Short sentences, no jargon.

- `part` says what Francesco did and what colleagues did.
- Each entry of `decisions` is a problem with a real trade-off: `problem`, then `so` (what was done), then `trade` (what it cost, or what was left out). An optional `mock` shows a screen.
- `flow` has five or six short steps, one or two results and one sentence.
- `note` says that the screen is redrawn and that code and data are invented.

**Technical details.** Each entry has:

- `title`: what changed, in one line.
- `rows`: two to four `{ k, v }`, from Problem, Constraints, Approach, Outcome. `v` is HTML; use only `<code>`.
- Optional `code` with `caption`. Code uses the spans `tk` keyword, `ts` string, `tc` comment, `tf` function, `tn` constant, and escapes `<`, `>` and `&`.

**Snippet.** The code behind the screen goes in `src/data/code.js` as plain text: 9 to 14 lines, under 39 characters each. Invent it from the idea, never from the client's code. Add its new keywords to `src/highlight.js`.

State an outcome as a number only if it was measured. Otherwise describe what works now that did not before.

## 3. Anonymise

Read the draft as someone who knows the client. Replace client, product and people names, hostnames, internal identifiers, copied code and business figures with generic ones.

Done when each of those categories has been checked in the text, code, caption and screens.

## 4. Get approval

Show Francesco the full text in chat, in both languages, with the commits behind each claim. Pushing makes it public, so wait for a yes before you commit.

## 5. Build

Add the text, and update `toolbox` if it introduces a technology. For a new page or a new screen, follow the steps in `CLAUDE.md`, under Content. A new screen is a `Mock*.vue`; use `MockWindow.vue` for a web app. Its colour is a gruvbox one that no other project has.

Draw the social images with `npm run images`. Then build and run `npm run check`. In its screenshots, the flow diagram must stay in the column at 820 px. At 390 px, also:

- press "Show the code": the lines must not wrap;
- open the technical details: long code must scroll inside its box.
