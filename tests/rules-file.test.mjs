import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadRulebook } from './helpers.mjs';

const rulebook = loadRulebook();

test('the rulebook has the 12 starter rules, numbered 1 to 12', () => {
  assert.deepEqual(rulebook.rules.map(r => r.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
});

// "partly": the tool catches some cases, and the rule still appears in
// "Also check by hand" because it can't catch them all.
test('rules 1 to 6 and 9 are automated; 7, 10 and 12 are partly automated; 8 and 11 are manual', () => {
  const numbers = check => rulebook.rules.filter(r => r.check === check).map(r => r.number);
  assert.deepEqual(numbers('automated'), [1, 2, 3, 4, 5, 6, 9]);
  assert.deepEqual(numbers('partly'), [7, 10, 12]);
  assert.deepEqual(numbers('manual'), [8, 11]);
});

test('a partly automated rule has matchers and still has a prompt for checking by hand', () => {
  for (const rule of rulebook.rules.filter(r => r.check === 'partly')) {
    assert.ok(rule.matchers && rule.matchers.length, `rule ${rule.number} matchers`);
    assert.ok(rule.manualPrompt, `rule ${rule.number} manualPrompt`);
    assert.ok(rule.matchers.every(m => m.verdict === 'review'), `rule ${rule.number} is Review only`);
  }
});

test('every rule cites at least one source that exists in the sources list', () => {
  for (const rule of rulebook.rules) {
    assert.ok(rule.sources.length > 0, `rule ${rule.number} has no source`);
    for (const id of rule.sources) assert.ok(rulebook.sources[id], `rule ${rule.number}: unknown source ${id}`);
  }
});

test('every source is an official FDA, FTC or eCFR page with a verified date', () => {
  for (const [id, s] of Object.entries(rulebook.sources)) {
    assert.match(s.url, /^https:\/\/www\.(fda|ftc|ecfr)\.gov\//, id);
    assert.match(s.verified, /^\d{4}-\d{2}-\d{2}$/, id);
  }
});

test('every rule has a status of verified, partial or UNVERIFIED', () => {
  for (const rule of rulebook.rules) assert.ok(['verified', 'partial', 'UNVERIFIED'].includes(rule.status), `rule ${rule.number}`);
});

test('rules 3 and 4 return Review (decision of December 12, 2026)', () => {
  for (const n of [3, 4]) {
    const rule = rulebook.rules.find(r => r.number === n);
    assert.ok(rule.matchers.every(m => m.verdict === 'review'), `rule ${n}`);
  }
});

test('a rule that is not fully verified never returns Hold (unclear means Review)', () => {
  for (const rule of rulebook.rules.filter(r => r.status !== 'verified' && r.matchers)) {
    assert.ok(rule.matchers.every(m => m.verdict === 'review'), `rule ${rule.number}`);
  }
});

test('every automated matcher has a title, an explanation and a verdict', () => {
  for (const rule of rulebook.rules.filter(r => r.check !== 'manual')) {
    for (const m of rule.matchers) {
      assert.ok(m.title && m.explanation, `${rule.number}/${m.id}`);
      assert.ok(['hold', 'review'].includes(m.verdict), `${rule.number}/${m.id}`);
    }
  }
});

test('every pattern in the rulebook is a valid regular expression', () => {
  const all = [
    // Only lists named "...Patterns" are regular expressions. The others (dose
    // units, abbreviations, claim symbols) are plain text the parser escapes.
    ...Object.entries(rulebook.parser).filter(([key]) => key.endsWith('Patterns')).flatMap(([, list]) => list),
    ...rulebook.rules.flatMap(r => (r.matchers || []).flatMap(m => m.patterns || [])),
  ];
  for (const p of all) assert.doesNotThrow(() => new RegExp(p, 'giu'), p);
});

test('no rule text uses the word "regulator"', () => {
  assert.doesNotMatch(JSON.stringify(rulebook), /\bregulators?\b/i);
});

// M2: ingredient cards
test('every ingredient has a name, a one-sentence description, other names and an NIH research link', () => {
  assert.ok(rulebook.ingredients.length >= 1);
  assert.ok(rulebook.ingredients.some(i => i.id === 'ashwagandha'));
  for (const i of rulebook.ingredients) {
    assert.ok(i.name && Array.isArray(i.otherNames) && i.matchTerms.length, i.id);
    assert.equal(i.description.split(/[.!?](\s|$)/).filter(s => s && s.trim()).length, 1, `${i.id}: one sentence`);
    assert.ok(i.research.length > 0, i.id);
    for (const s of i.research) {
      assert.match(s.url, /^https:\/\/(www\.)?(nccih|ods\.od)\.nih\.gov\//, i.id);
      assert.match(s.verified, /^\d{4}-\d{2}-\d{2}$/, i.id);
    }
  }
});

test('no ingredient name sits inside another ingredient’s name, so one word never opens two cards', () => {
  const owners = rulebook.ingredients.flatMap(i => i.matchTerms.map(t => ({ id: i.id, term: t.toLowerCase() })));
  for (const a of owners) {
    for (const b of owners) {
      if (a.id === b.id) continue;
      const inside = new RegExp(`(?<![\\p{L}\\p{N}])${a.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u');
      assert.doesNotMatch(b.term, inside, `"${a.term}" (${a.id}) is inside "${b.term}" (${b.id})`);
    }
  }
});

test('ingredient descriptions describe the ingredient, never whether it works', () => {
  for (const i of rulebook.ingredients) {
    assert.doesNotMatch(i.description, /\b(works?|effective|proven|helps? (with|you)|treats?|cures?|prevents?|heals?|safe)\b/i, i.id);
  }
});

test('a warning letter is labeled as an FDA example, never as "The rule:"', () => {
  const letters = Object.entries(rulebook.sources).filter(([, s]) => s.url.includes('/warning-letters/'));
  assert.ok(letters.length >= 2);
  for (const [id, s] of letters) assert.equal(s.label, 'FDA example', id);
  assert.match(readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), /source\.label \|\| kind/);
});

test('every shared word list a matcher names exists', () => {
  for (const rule of rulebook.rules) {
    for (const m of rule.matchers || []) {
      for (const key of ['terms', 'onlyIfAnyTerms', 'ignoreWithin']) {
        if (typeof m[key] === 'string') assert.ok(Array.isArray(rulebook.termLists?.[m[key]]), `${rule.number}/${m.id}: no list "${m[key]}"`);
      }
    }
  }
});

// Safety notes (December 15, 2026)
const WITH_SAFETY_NOTE = [
  'aloe-vera', 'ashwagandha', 'asian-ginseng', 'black-cohosh', 'calcium', 'chamomile', 'echinacea', 'elderberry',
  'fenugreek', 'folate', 'green-tea', 'hawthorn', 'iron', 'kava', 'licorice-root', 'magnesium', 'melatonin',
  'peppermint', 'probiotics', 'selenium', 'st-johns-wort', 'turmeric', 'valerian', 'vitamin-d',
];

test('ingredients whose NIH page reports serious harm carry a safety note', () => {
  const withNote = rulebook.ingredients.filter(i => i.safetyNote).map(i => i.id).sort();
  assert.deepEqual(withNote, WITH_SAFETY_NOTE);
});

// Nick's one exception (December 15, 2026): this card may mention medicines.
const MAY_MENTION_MEDICINES = ['st-johns-wort'];

test('safety notes are short, factual and leave medicine interactions to the NIH page', () => {
  const notes = rulebook.ingredients.filter(i => i.safetyNote);
  assert.ok(notes.length);
  for (const i of notes) {
    assert.ok(i.safetyNote.length <= 200, `${i.id}: ${i.safetyNote.length} characters`);
    assert.match(i.safetyNote, /\.$/, i.id);
    assert.doesNotMatch(i.safetyNote, /\b(you should|don’t take)\b/i, i.id);
    if (MAY_MENTION_MEDICINES.includes(i.id)) continue;
    assert.doesNotMatch(i.safetyNote, /\b(medicines?|medications?|drugs?)\b/i, i.id);
  }
});

test('the St. John’s wort note says it can weaken medicines and keeps the skin reaction warning', () => {
  const { safetyNote } = rulebook.ingredients.find(i => i.id === 'st-johns-wort');
  assert.match(safetyNote, /can weaken the effects of many medicines, including birth control pills/);
  assert.match(safetyNote, /severe skin reactions after sun exposure/);
});

test('every card says it is not a full safety list', () => {
  assert.match(rulebook.ingredientCardNote || '', /not a full safety list/i);
});
