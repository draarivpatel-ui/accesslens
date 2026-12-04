# AccessLens Devpost submission text

Verified facts for the seven Devpost prompts, ready to paste and edit. Every number below was recomputed from the repository on 3 December 2026 with `npm test`, `npm run eval` and a real headless browser. Each blockquote is a note for the author and is not meant to be pasted.

> The sentences in the first person are yours to write. The facts under each prompt are checked, and the note in each blockquote says what only you can add.

## Inspiration

- Many schools, clubs and small nonprofits run their websites on volunteer time, often with a student webmaster who is learning as they go.
- A page can lock out a screen reader user or a keyboard user without anyone noticing. The fictional club page in this project carries 13 such findings in 46 words. They include a missing page language, a missing page title, low contrast text, an image with no alternative text, a link that only says "Click here", a form field with no label and a frame with no title.
- An audit written in rulebook language does not help a volunteer repair the page. A volunteer needs to know which characters cause each problem, who it blocks and what to type instead.

> Say in your own words where you saw this problem, such as a club or school page you were asked to fix. Keep names of schools, clubs and places out of it.

## What it does

- AccessLens checks a document in plain text or HTML with 12 checks. They cover page language, page title, heading order, empty headings, image alternatives, link purpose, form field labels, button names, frame titles, inline text contrast, long all-caps passages and tiny inline text.
- Every finding points at the exact characters behind it. One click selects them in the source editor.
- Key points are ranked with TextRank. Difficult terms get a plain explanation, and long sentences and passive voice are listed.
- A reading copy is proposed beside the original, and the two are compared. On the club page the estimated grade falls from 6.40 to 2.73 and the findings fall from 13 to 0.
- Barrier previews show the page as four groups meet it. They are blurred and enlarged for low vision, the order a screen reader announces, the Tab order a keyboard or switch user steps through, and a cognitive-load view where long sentences fade and hard words are marked.
- Fix Cards group the findings by fix and rank them by WCAG 2.2 level. Each card names the success criterion, who it blocks, the source lines, the effort and the steps, all in plain words.
- One click turns the Fix Cards into a handoff. The handoff can be a GitHub issue, an email or a printable checklist, written for a local nonprofit, a school or a student club.
- The page opens on the club page with its 13 findings already listed. Each example chip shows how many findings its document has, and one button on the first screen opens the fix handoff.
- A drawer shows how each WCAG 2.2 threshold is computed, with this document's own counts.
- A study deck turns key points and terms into flashcards with a spaced-review schedule.
- Exports include an audit certificate with a SHA-256 fingerprint that detects later edits. The fingerprint is a tamper check, not a signature.
- Everything runs in the browser tab. The page makes no network request, and pasted text never leaves the page.

> Add one or two sentences on the moment you decided the handoff mattered more than another score.

## How we built it

- Static HTML, CSS and browser ES modules with no dependencies and no build step. Node runs the local server and the tests.
- A custom tokenizer reads pasted HTML without ever building a DOM from it, so the page never interprets what a user pastes.
- TextRank, four readability formulas and the WCAG contrast math are written in plain JavaScript.
- The SHA-256 implementation is dependency free and checked against the FIPS 180-4 known answers.
- The page ships 23 in-page self-tests that run the same code the page uses.
- The test suite has 711 tests and all 711 pass.
- A headless browser check drives the real page at 1440 by 900 and 390 by 844 with real pointer events. It reports 0 console errors, 0 uncaught exceptions and 0 external requests.

> Name the tools you used to write the code and the terms on which you used them. See the note on automated tools at the end of this file.

## Challenges we ran into

- Readability formulas measure sentence and word length. They do not measure understanding, and syllable estimates miss irregular words.
- Ranking can push an isolated warning down. In the project's own benchmark the ranking misses the hot plate warning, so the top sentences must never be used as a safety checklist.
- The checks read inline styles only. Stylesheets, images behind text and browser defaults are not measured, so a page with no contrast flag is not proven to have enough contrast.
- The tokenizer is not a full HTML parser. It does not rebuild the browser's tree recovery or its accessible name algorithm, so a real browser and real assistive technology are still needed for a full audit.
- The strongest feature was the hardest to find. The fix handoff used to sit far below the first screen and was the ninth step in the README. It now opens with one click from the first screen.

> Pick one of these and describe the bug you remember best, including how you found it.

## Accomplishments that we're proud of

| Check | Result | How it was measured |
| --- | --- | --- |
| Term spans | 15 found, 2 false, 1 missed in 10 cases. Precision 88.2%, recall 93.8%, F1 90.9% | frozen synthetic suite with hand labels |
| Accessibility spans | 17 found in 16 cases, none false and none missed | frozen synthetic suite, all 12 checks |
| Key sentences | TextRank matches 13 of 18 labeled sentences (72.2%). Taking the first three sentences matches 8 of 18 (44.4%) | 6 labeled cases |
| Club page example | 13 findings, 13 fixes, 8 high priority, 5 groups of readers helped | the example that opens on load |
| In-page self-tests | 23 of 23 pass | the page's own self-test list |
| Unit tests | 711 of 711 pass | `npm test` on 3 December 2026 |

The suite is small and synthetic. It is a regression benchmark, not evidence of classroom or population-level performance.

> State what you are proud of in one sentence.

## What we learned

- A finding a volunteer can act on beats a score they cannot. The same 13 findings became more useful once each one named the characters, the people blocked and the fix.
- A signal is not a conformance decision. The page says so on every badge, and the README lists eight known failure modes.
- The first screen is part of the product. The fix handoff existed for weeks before it was placed where a visitor could see it.

> Add the lesson that changed how you work.

## What's next for AccessLens

- A readability study with real students. None has been run.
- More HTML examples, including pages with stylesheets and menus.
- Validation with a real screen reader and a real keyboard user.
- Evidence from one real user, such as a club or a teacher who used a Fix Card handoff to repair a page.

## Built with

HTML, CSS, JavaScript ES modules and the Node.js built-in test runner. No frameworks and no third-party packages.

## Try it

- Live demo at https://aariv.xyz/accesslens/
- Source at https://github.com/draarivpatel-ui/accesslens

## A 60-second walkthrough

The timings are approximate and follow the shipped narration script.

1. 0 to 16 seconds. The problem, over the club page and its 13 findings.
2. 16 to 24 seconds. Choose Show in source on the low contrast finding, and the exact style attribute is selected in the editor.
3. 24 to 32 seconds. Choose Open the fix handoff, then switch the barrier preview from what a screen reader announces to the Tab order.
4. 32 to 44 seconds. Show the Fix Cards, ranked by WCAG level, and choose Copy handoff to copy them as a GitHub issue.
5. 44 to 53 seconds. Choose Build reading copy and show the grade estimate falling from 6.40 to 2.73 and the findings from 13 to 0.
6. 53 to 60 seconds. Close on the privacy line. Pasted text never leaves the page.

## Limits, in plain words

- The checks are automated signals on what the source declares. They are not a WCAG conformance audit.
- The barrier previews approximate what assistive technology does. They do not replace testing with a real screen reader, a real keyboard and the people who use them.
- The reading copy is an editorial draft. It does not rebuild forms, links, media or table relationships.
- The certificate fingerprint detects edits unless someone recomputes it. It is not proof of who wrote the report.

## Note on automated tools

The first-screen showcase, its tests, the updated demo script and this file were written on 3 December 2026 with the help of an automated coding assistant, a large language model agent running in the author's editor. Each behavior claim was then checked by running the test suite and a real headless browser at 1440 by 900 and 390 by 844. Mistakes in the assistant's drafts were found and fixed before the commit.

> Complete this note for the earlier work. Say which tools, if any, helped build the first 22 commits, and keep to what you can show.

## Note on the event

The AccessLens repository's first commit is dated 21 November 2026. The first-screen showcase, its tests, the updated demo script and this submission text were added on 3 December 2026.

> Name the event and give its dates, and say which of this work falls inside its window.
