import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../shared/parser.js';
import { evaluate } from '../shared/engine.js';
import { loadRulebook, loadFixture } from './helpers.mjs';

const rulebook = loadRulebook();
const check = text => evaluate(parse(text, rulebook.parser), rulebook);
const phrases = (result, ruleNumber) =>
  result.findings.filter(f => f.ruleNumber === ruleNumber).map(f => f.phrase);

// Rule 1: disease words
test('rule 1: a named disease is a Hold', () => {
  const r = check('Cures arthritis pain. 600 mg.');
  const f = r.findings.find(x => x.ruleNumber === 1);
  assert.equal(f.phrase, 'arthritis');
  assert.equal(f.verdict, 'hold');
});

test('rule 1: a drug-class word is a Hold', () => {
  const r = check('A natural antibiotic. 600 mg.');
  assert.deepEqual(phrases(r, 1), ['antibiotic']);
  assert.equal(r.findings[0].verdict, 'hold');
});

test('rule 1: a disease verb with no disease named is a Review', () => {
  const r = check('Heals you from the inside. 600 mg.');
  const f = r.findings.find(x => x.ruleNumber === 1);
  assert.equal(f.phrase, 'Heals');
  assert.equal(f.verdict, 'review');
});

test('rule 1: the disease verb is not flagged again when the sentence names a disease', () => {
  const r = check('Cures arthritis pain. 600 mg.');
  assert.deepEqual(phrases(r, 1), ['arthritis']);
});

test('rule 1: the FDA disclaimer itself is never flagged', () => {
  const r = check(loadFixture('quietoak-sleep.txt'));
  assert.deepEqual(phrases(r, 1), []);
});

test('rule 1: harmless phrases like "prevents clumping" and "a tasty treat" are ignored', () => {
  const r = check('A tasty treat. Anti-caking agent prevents clumping. 3 mg.');
  assert.deepEqual(phrases(r, 1), []);
});

test('rule 1: words that only contain a disease word are not matched', () => {
  const r = check('Influential fluffy strokes of genius. 3 mg.');
  assert.deepEqual(phrases(r, 1), []);
});

// Rule 2: drug-like effects
test('rule 2: "lowers blood pressure" is a Hold', () => {
  const r = check('Lowers blood pressure naturally. 3 mg.');
  assert.deepEqual(phrases(r, 2), ['Lowers blood pressure']);
  assert.equal(r.findings[0].verdict, 'hold');
});

test('rule 2: maintaining normal cholesterol is not flagged', () => {
  const r = check('Helps maintain cholesterol levels that are already in the normal range. 3 mg.');
  assert.deepEqual(phrases(r, 2), []);
});

test('rule 2 wins over rule 1 when both match the same words', () => {
  const r = check('Lowers high blood pressure. 3 mg.');
  assert.deepEqual(r.findings.map(f => [f.ruleNumber, f.phrase]), [[2, 'Lowers high blood pressure']]);
});

// Rule 3: brain chemistry (decided December 12, 2026: Review)
test('rule 3: "boosts serotonin" is a Review', () => {
  const r = check('Boosts serotonin for a better day. 3 mg.');
  assert.deepEqual(phrases(r, 3), ['Boosts serotonin']);
  assert.equal(r.findings.find(f => f.ruleNumber === 3).verdict, 'review');
});

// Rule 4: missing disclaimer (decided December 12, 2026: Review)
test('rule 4: a benefit claim with no disclaimer is a Review', () => {
  const r = check('Supports a calm mood. 3 mg.');
  const f = r.findings.find(x => x.ruleNumber === 4);
  assert.equal(f.verdict, 'review');
  assert.equal(f.phrase, null);
});

test('rule 4: no finding when the disclaimer is there', () => {
  assert.deepEqual(phrases(check(loadFixture('quietoak-sleep.txt')), 4), []);
});

test('rule 4: no finding when there is no benefit claim', () => {
  assert.deepEqual(phrases(check('Gummies in a jar. 3 mg.'), 4), []);
});

// Rule 5: false FDA status
test('rule 5: "FDA-approved facility" is a Hold', () => {
  const r = check('Made in an FDA-approved facility. 3 mg.');
  assert.deepEqual(phrases(r, 5), ['FDA-approved facility']);
  assert.equal(r.findings[0].verdict, 'hold');
});

test('rule 5: "approved by the FDA" is a Hold', () => {
  assert.deepEqual(phrases(check('Approved by the FDA. 3 mg.'), 5), ['Approved by the FDA']);
});

// Rule 6: unnamed study
test('rule 6: "clinically proven" with no citation is a Review', () => {
  const r = check('Clinically proven to work. 3 mg.');
  assert.deepEqual(phrases(r, 6), ['Clinically proven']);
});

test('rule 6: no finding when the text cites a study', () => {
  assert.deepEqual(phrases(check(loadFixture('fernlight-tonic.txt')), 6), []);
});

// Rule 9: no dose
test('rule 9: no amounts and no Supplement Facts is a Review', () => {
  const r = check('A gentle daily blend.');
  assert.equal(r.findings.find(f => f.ruleNumber === 9).verdict, 'review');
});

test('rule 9: no finding when a dose is shown', () => {
  assert.deepEqual(phrases(check('A gentle daily blend. 600 mg.'), 9), []);
});

// Manual rules
test('manual rules never produce findings but are listed for the reader', () => {
  const r = check(loadFixture('brightpeak-heart.txt'));
  const manualNumbers = [7, 8, 10, 11, 12];
  assert.ok(r.findings.every(f => !manualNumbers.includes(f.ruleNumber)));
  assert.deepEqual(r.manualChecks.map(m => m.number), manualNumbers);
});

// Verdicts
test('verdict is Hold when any finding is a Hold', () => {
  assert.equal(check(loadFixture('brightpeak-heart.txt')).verdict, 'hold');
});

test('verdict is Review when the worst finding is a Review', () => {
  assert.equal(check(loadFixture('moonfern-calm.txt')).verdict, 'review');
});

test('verdict is Clear when nothing matches', () => {
  const r = check(loadFixture('quietoak-sleep.txt'));
  assert.deepEqual(r.findings, []);
  assert.equal(r.verdict, 'clear');
});

test('counts match the findings', () => {
  const r = check(loadFixture('brightpeak-heart.txt'));
  assert.equal(r.counts.hold, r.findings.filter(f => f.verdict === 'hold').length);
  assert.equal(r.counts.review, r.findings.filter(f => f.verdict === 'review').length);
  assert.ok(r.counts.hold >= 3);
});

test('findings are in the order they appear in the text', () => {
  const r = check(loadFixture('brightpeak-heart.txt'));
  const starts = r.findings.filter(f => f.start !== null).map(f => f.start);
  assert.deepEqual(starts, [...starts].sort((a, b) => a - b));
});

// Architecture rule 5: every finding shows its source
test('every finding carries at least one official source with a verified date', () => {
  for (const name of ['moonfern-calm.txt', 'brightpeak-heart.txt', 'fernlight-tonic.txt']) {
    const r = check(loadFixture(name));
    assert.ok(r.findings.length > 0, `${name} should have findings`);
    for (const f of r.findings) {
      assert.ok(f.sources.length > 0, `${f.title} has no source`);
      for (const s of f.sources) {
        assert.match(s.url, /^https:\/\/www\.(fda|ftc|ecfr)\.gov\//);
        assert.match(s.verified, /^\d{4}-\d{2}-\d{2}$/);
      }
    }
  }
});

test('finding phrases match the text at their positions', () => {
  const text = loadFixture('brightpeak-heart.txt');
  const r = check(text);
  for (const f of r.findings.filter(x => x.start !== null)) {
    assert.equal(text.slice(f.start, f.end), f.phrase);
    assert.ok(f.title.includes(f.phrase));
  }
});

// M2: "The research:" links come from ingredients named in the same sentence
const checkWithIngredients = text => evaluate(parse(text, rulebook.parser, rulebook.ingredients), rulebook);

test('a finding in a sentence that names an ingredient links that ingredient’s research', () => {
  const r = checkWithIngredients('Our ashwagandha is clinically proven. 600 mg.');
  const f = r.findings.find(x => x.ruleNumber === 6);
  assert.equal(f.research.length, 1);
  assert.match(f.research[0].url, /^https:\/\/www\.nccih\.nih\.gov\//);
  assert.match(f.research[0].title, /Ashwagandha/);
});

test('a finding in a sentence with no ingredient has no research links', () => {
  const r = checkWithIngredients('Clinically proven. Made with ashwagandha. 600 mg.');
  assert.deepEqual(r.findings.find(x => x.ruleNumber === 6).research, []);
});

// Rule 3 and FDA's 2021 warning letters. FDA cited "increases serotonin levels,
// which plays a significant role in treating depression" as a drug claim. The
// tool should Hold on the disease word and still mark the serotonin claim.
test('rule 3: FDA’s warning-letter example gets a Hold for "depression" and a Review for the serotonin claim', () => {
  const r = check('5-HTP increases serotonin levels, which plays a significant role in treating depression.');
  assert.equal(r.verdict, 'hold');
  assert.deepEqual(phrases(r, 1), ['depression']);
  assert.equal(phrases(r, 3).length, 1);
  assert.match(phrases(r, 3)[0], /increases serotonin/i);
});

test('rule 3 cites the FDA warning letters that named serotonin claims', () => {
  const r = check('Boosts serotonin naturally.');
  const urls = r.findings.find(f => f.ruleNumber === 3).sources.map(s => s.url);
  assert.ok(urls.some(u => u.includes('/warning-letters/mountain-peak-nutritionals-612219-02182021')));
  assert.ok(urls.some(u => u.includes('/warning-letters/fdc-nutrition-inc-612264-02182021')));
});
