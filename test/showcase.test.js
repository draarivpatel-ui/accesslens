import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DEFAULT_PRESET_ID, exampleLabel, presets } from '../src/presets.js';
import { buildReadingCopy, inspectDocument } from '../src/remediate.js';
import { buildFixCards, packSummary } from '../src/handoff.js';

/* The first screen. The page opens on an example that already has findings,
   each example chip states its finding count, and the findings, the handoff
   line and Run checks all sit near the top of the page. Every number quoted
   in the README, the pitch and the narration is read from the engine here, so
   a change to the audit rules fails a test instead of silently drifting. */

const root = new URL('../', import.meta.url);
const club = presets.find(p => p.id === 'club');
const findingsOf = preset => (inspectDocument(preset.source, preset.mode).issues || []).length;

test('showcase: the default example is a shipped preset and it has findings', () => {
  assert.equal(DEFAULT_PRESET_ID, 'club');
  assert.ok(presets.some(p => p.id === DEFAULT_PRESET_ID), 'the default must name a shipped example');
  assert.ok(findingsOf(club) > 0, 'the first screen needs at least one finding');
  for (const other of presets.filter(p => p.id !== DEFAULT_PRESET_ID)) {
    assert.equal(findingsOf(other), 0, `${other.id} opens without findings`);
  }
});

test('showcase: the Club page yields 13 findings', () => {
  assert.equal(findingsOf(club), 13);
});

test('showcase: an example chip states its label and its finding count', () => {
  assert.equal(exampleLabel({ label: 'Club page HTML' }, 13), 'Club page HTML, 13 findings');
  assert.equal(exampleLabel({ label: 'Clear reference' }, 0), 'Clear reference, 0 findings');
  assert.equal(exampleLabel({ label: 'One issue' }, 1), 'One issue, 1 finding');
  for (const bad of [-1, 1.5, NaN, Infinity, undefined, null, '13']) {
    assert.throws(() => exampleLabel({ label: 'Example' }, bad), RangeError, String(bad));
  }
  for (const preset of presets) {
    const n = findingsOf(preset);
    assert.equal(exampleLabel(preset, n), `${preset.label}, ${n} finding${n === 1 ? '' : 's'}`);
  }
});

test('showcase: the markup puts the findings and the handoff line first and shortens the editor', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  const at = needle => html.indexOf(needle);
  assert.match(html, /<textarea id="document" rows="9" spellcheck="false" autocomplete="off"><\/textarea>/);
  assert.ok(at('id="status"') > 0, 'status line');
  assert.ok(at('id="handoff-teaser"') > at('id="status"'), 'the handoff line follows the status');
  assert.ok(at('<ol id="issues"') > at('id="handoff-teaser"'), 'the findings follow the handoff line');
  assert.ok(at('class="readout-wrap"') > at('<ol id="issues"'), 'the readout follows the findings');
  assert.match(html, /<button type="button" id="handoff-open">Open the fix handoff<\/button>/);
  assert.match(html, /<section id="handoff" aria-labelledby="handoff-h" tabindex="-1">/);
  const description = html.match(/<meta name="description" content="([^"]+)"/);
  assert.ok(description && description[1].length >= 50 && description[1].length <= 200, 'a shareable description of 50 to 200 characters');
  const css = await readFile(new URL('styles.css', root), 'utf8');
  const floor = css.match(/textarea#document \{[^}]*min-height: ([\d.]+)rem/);
  /* Nine ruled lines of 1.72rem plus padding and border come to about 16.7rem. */
  assert.ok(floor && Number(floor[1]) <= 16.7, `editor floor is ${floor && floor[1]}rem`);
});

test('showcase: the README names the example that opens on load', async () => {
  const readme = await readFile(new URL('README.md', root), 'utf8');
  assert.match(readme, /The \*\*Club page HTML\*\* example is already checked when the page opens/);
  assert.doesNotMatch(readme, /The AP Biology example is already checked/);
  assert.match(readme, /Open the fix handoff/);
});

test('showcase: handoff and reading copy numbers for the Club page', () => {
  const report = inspectDocument(club.source, club.mode);
  const summary = packSummary(buildFixCards(report));
  assert.equal(summary.total, 13);
  assert.equal(summary.high, 8);
  assert.equal(summary.quick, 13);
  assert.equal(summary.people.length, 5);
  const copy = buildReadingCopy(report);
  assert.equal(report.stats.fk.toFixed(2), '6.40');
  assert.equal(copy.report.stats.fk.toFixed(2), '2.73');
  assert.equal(copy.report.issues.length, 0);
});

test('judge demo: explicit button and polite proof precede the findings', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  assert.match(html, /<button type="button" id="judge-demo"[^>]*>Run 30s Judge Demo<\/button>/);
  assert.match(html, /id="judge-proof"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
  assert.match(html, /id="judge-proof-details" hidden/);
  assert.ok(html.indexOf('id="judge-demo"') < html.indexOf('class="desk"'));
  assert.ok(html.indexOf('id="judge-proof"') < html.indexOf('<ol id="issues"'));
  assert.match(html, /not a repaired website or proof of WCAG conformance/);
});

test('showcase: the demo narration quotes the numbers the engine produces', async () => {
  const narration = await readFile(new URL('video/narration.txt', root), 'utf8');
  const report = inspectDocument(club.source, club.mode);
  const copy = buildReadingCopy(report);
  const summary = packSummary(buildFixCards(report));
  assert.ok(narration.includes(`${report.issues.length} findings`), `${report.issues.length} findings`);
  assert.ok(narration.includes(report.stats.fk.toFixed(2)), `grade ${report.stats.fk.toFixed(2)}`);
  assert.ok(narration.includes(copy.report.stats.fk.toFixed(2)), `grade ${copy.report.stats.fk.toFixed(2)}`);
  assert.ok(narration.includes(`${summary.total} fixes`), `${summary.total} fixes`);
  assert.doesNotMatch(narration, /[\u2013\u2014]/);
  /* The problem comes first: the opening sentence names who the tool is for. */
  const firstSentence = narration.split(/(?<=[.!?])\s+/)[0];
  assert.match(firstSentence, /students|club/i);
  assert.doesNotMatch(firstSentence, /regression suite|tests? pass/i);
});

test('showcase: the demo steps reach the fix handoff and copy a handoff', async () => {
  const steps = JSON.parse(await readFile(new URL('video/steps.json', root), 'utf8'));
  const selectors = steps.map(step => step.selector).filter(Boolean);
  assert.ok(selectors.includes('#handoff-open'), 'one step opens the handoff from the first screen');
  assert.ok(selectors.some(s => s.startsWith('#barrier-chips')), 'the barrier previews are shown');
  assert.ok(selectors.includes('#fix-copy'), 'a handoff is copied');
  assert.ok(selectors.includes('#repair'), 'the reading copy is built');
  const handoffAt = steps.findIndex(step => step.selector === '#handoff-open');
  const repairAt = steps.findIndex(step => step.selector === '#repair');
  assert.ok(handoffAt >= 0 && handoffAt < repairAt, 'the handoff comes before the reading copy');
  for (const step of steps) {
    assert.ok(['wait', 'move', 'at', 'scrollTo', 'click', 'select', 'scrollBy', 'key', 'eval'].includes(step.do), `unknown step ${step.do}`);
  }
  const last = steps[steps.length - 1];
  assert.ok(steps.some(step => step.selector === 'footer p'), 'the cut closes on the privacy line');
  assert.equal(last.do, 'wait');
});
