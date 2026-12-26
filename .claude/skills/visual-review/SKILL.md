---
name: visual-review
description: Review how the portfolio looks and fix what is wrong - layout, colours, phone and tablet, dark theme. Use after a visual change, or when Francesco asks for a review of the design or says that something looks off.
---

# Visual review

The site should look professional and calm, in the gruvbox palette. Look for what a careful eye reads as a mistake.

## 1. Measure

Run `npm run build` and `npm run check`. Fix every problem it reports before you look at anything.

## 2. Look

Open the screenshots in `.screenshots/`. A full page is scaled down when you view it, so small defects disappear: for the parts you changed, take a screenshot of the window at its real size, with `puppeteer-core` and `scripts/browser.js`, from a script outside the repo.

Look at the home page and one case study, in both themes, at 1280, 820, 390 and 320 px. Include what a still page does not show:

- the menu open, on a phone and on a tablet;
- the divider at both ends, and "Show the code" pressed;
- keyboard focus on links, buttons and dividers;
- the end of the page, with the back-to-top button.

For each view, check these:

- **Column:** the left and right edges of text, screens and buttons line up. Nothing sticks out, nothing is cut.
- **Colour:** no area shouts over the text. One accent per project. Both themes feel equally calm.
- **Text:** no single word on a last line, no line that starts with a separator, no code that wraps.
- **Spacing:** the same distance between the same things.
- **First screen:** at 1280×800 the chart and its caption are visible.

Done when every view has been opened and every item checked.

## 3. Fix

Fix the cause in the shared style, not the single page. Report separately what is a defect and what is taste: fix the defects, and ask Francesco about a change of taste that he did not request.

## 4. Verify

Build, run the check again and look at the same views. If the first screen changed, replace `preview.png` and `preview-dark.png`: the English home page at 1280×800.

Tell Francesco what you did not test: a real phone, Safari, Firefox.

## Outside references

When he asks for them, or for a wider review: the `frontend-design` plugin, [impeccable](https://github.com/pbakaus/impeccable) (`reference/critique.md`, `polish.md`) and [Google's web guides](https://github.com/GoogleChrome/modern-web-guidance). Read them on GitHub, without installing them.
