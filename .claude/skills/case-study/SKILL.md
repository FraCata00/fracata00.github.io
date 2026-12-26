---
name: case-study
description: Add or rewrite a case study in the portfolio, starting from work done in another repository.
---

# Case study

## 1. Find the work

Read the source repository's history and code for the topic. Check authorship with `git shortlog -sn --no-merges HEAD -- <paths>` and `git log --author=Francesco`.

Read the code as it is today, not only the commit messages: every technology and technique you name must be there. Done when every claim you plan to make points to a commit or file by Francesco. Credit the rest to the team, or leave it out.

## 2. Draft

Pick one problem with a real trade-off. Add it to `src/data/en.js`, under the `details` of its project in `projects`, or of its case study if the project has its own `page`. The rest of the text also needs an Italian version in `src/data/it.js`; `details` stay in English.

A technical entry has:

- `title`: what changed, in one line.
- `rows`: two to four `{ k, v }`, from Problem, Constraints, Approach, Outcome. `v` is HTML; use only `<code>`.
- Optional `chips`, or `code` with `caption`. Code uses the spans `tk` keyword, `ts` string, `tc` comment, `tf` function, `tn` constant, and escapes `<`, `>` and `&`.

State an outcome as a number only if it was measured. Otherwise describe what works now that did not before.

## 3. Anonymise

Read the draft as someone who knows the client. Replace client, product and people names, hostnames, internal identifiers, copied code and business figures with generic ones.

Done when each of those categories has been checked in the text, code and caption.

## 4. Get approval

Show Francesco the full text in chat, with the commits behind each claim. Pushing makes it public, so wait for a yes before you commit.

## 5. Publish

Add the entry, update `toolbox` if it introduces a technology, then run the checks in `CLAUDE.md`. Look at the new card at 390 px wide: long code must scroll inside its box.
