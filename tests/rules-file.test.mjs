import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadRulebook } from './helpers.mjs';

const rulebook = loadRulebook();

test('the rulebook has the 12 starter rules, numbered 1 to 12', () => {
  assert.deepEqual(rulebook.rules.map(r => r.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
});

test('rules 1 to 6 and 9 are automated; 7, 8, 10, 11 and 12 are manual', () => {
  const automated = rulebook.rules.filter(r => r.check === 'automated').map(r => r.number);
  assert.deepEqual(automated, [1, 2, 3, 4, 5, 6, 9]);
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
  for (const rule of rulebook.rules.filter(r => r.check === 'automated')) {
    for (const m of rule.matchers) {
      assert.ok(m.title && m.explanation, `${rule.number}/${m.id}`);
      assert.ok(['hold', 'review'].includes(m.verdict), `${rule.number}/${m.id}`);
    }
  }
});

test('every pattern in the rulebook is a valid regular expression', () => {
  const all = [
    ...Object.values(rulebook.parser).filter(Array.isArray).flat(),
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
