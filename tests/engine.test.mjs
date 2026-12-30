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
// Nick decided on December 30, 2026: a customer review gets no easier treatment.
test('rule 1: a disease named in a customer review is still a Hold', () => {
  const r = check('Customer reviews: "This cured my arthritis!" says a happy buyer. 600 mg.');
  const f = r.findings.find(x => x.phrase === 'arthritis');
  assert.equal(f.ruleNumber, 1);
  assert.equal(f.verdict, 'hold');
  assert.equal(r.verdict, 'hold');
});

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

// Rule 12 (partly automated): the page offers a reward for reviews.
test('rule 12: a reward offered for reviews is a Review', () => {
  for (const text of [
    'Leave a 5-star review and get a free bottle!',
    'Get 20% off your next order when you leave a review.',
    'A $10 gift card for every review.',
    'Write us an honest review to earn 500 reward points.',
  ]) {
    const found = phrases(check(text), 12);
    assert.equal(found.length, 1, text);
    assert.equal(check(text).findings.find(f => f.ruleNumber === 12).verdict, 'review');
  }
});

test('rule 12: a reviewer saying they got the product free is a disclosure, not a finding', () => {
  for (const text of [
    'I received a free sample in exchange for my honest review.',
    'I got a free bottle for my review and I love it.',
    'Free shipping on orders over $50. Read our reviews below.',
  ]) assert.deepEqual(phrases(check(text), 12), [], text);
});

test('rule 12 is still listed under "Also check by hand"', () => {
  assert.ok(check('Leave a review and get a free bottle.').manualChecks.some(m => m.number === 12));
});

// Rule 7 (partly automated): when the disclaimer starts with a symbol, each
// benefit claim should carry that symbol too.
const DISCLAIMER = '*These statements have not been evaluated by the Food and Drug Administration.';

test('rule 7: a benefit claim without the disclaimer’s symbol is a Review', () => {
  const r = check(`Supports restful sleep.* Helps you unwind at night. 3 mg. ${DISCLAIMER}`);
  assert.deepEqual(phrases(r, 7), ['Helps']);
  assert.equal(r.findings.find(f => f.ruleNumber === 7).verdict, 'review');
});

test('rule 7: claims that carry the symbol are fine', () => {
  assert.deepEqual(phrases(check(`Supports restful sleep.* Helps you unwind.* 3 mg. ${DISCLAIMER}`), 7), []);
});

test('rule 7: no finding when the disclaimer has no symbol, or there is no disclaimer', () => {
  assert.deepEqual(phrases(check('Helps you unwind. 3 mg. These statements have not been evaluated by the FDA.'), 7), []);
  assert.deepEqual(phrases(check('Helps you unwind. 3 mg.'), 7), []);
});

test('rule 7: the "Clear" fixture stays Clear', () => {
  const r = check(loadFixture('quietoak-sleep.txt'));
  assert.equal(r.verdict, 'clear');
});

test('rule 7 uses the same benefit words as rule 4, from one list in the rules file', () => {
  const byNumber = n => rulebook.rules.find(r => r.number === n);
  assert.equal(byNumber(4).matchers[0].onlyIfAnyTerms, 'benefitWords');
  assert.equal(byNumber(7).matchers[0].terms, 'benefitWords');
  assert.ok(rulebook.termLists.benefitWords.includes('supports'));
});

// Rule 10 (partly automated): an amount in the description that doesn't match
// the Supplement Facts panel, for an ingredient the tool recognizes.
const panel = (copy, panelLine) => `${copy}\nSupplement Facts\nServing Size 2 capsules\n${panelLine}\nOther ingredients: rice flour.`;

test('rule 10: a description amount that differs from the panel is a Review', () => {
  const r = checkWithIngredients(panel('Each serving has 600 mg of ashwagandha.', 'Ashwagandha root extract 500 mg'));
  assert.deepEqual(phrases(r, 10), ['600 mg']);
  assert.equal(r.findings.find(f => f.ruleNumber === 10).verdict, 'review');
});

test('rule 10: matching amounts are fine, even written in different units', () => {
  assert.deepEqual(phrases(checkWithIngredients(panel('600 mg of ashwagandha.', 'Ashwagandha 600 mg')), 10), []);
  assert.deepEqual(phrases(checkWithIngredients(panel('A full 1 g of turmeric.', 'Turmeric root 1,000 mg')), 10), []);
});

test('rule 10: no finding without a panel, or when the panel doesn’t list that ingredient', () => {
  assert.deepEqual(phrases(checkWithIngredients('Each serving has 600 mg of ashwagandha.'), 10), []);
  assert.deepEqual(phrases(checkWithIngredients(panel('Each serving has 600 mg of ashwagandha.', 'Melatonin 3 mg')), 10), []);
});

test('rule 10: IU and milligrams are never compared with each other', () => {
  assert.deepEqual(phrases(checkWithIngredients(panel('1,000 IU of fish oil.', 'Fish oil 1,000 mg')), 10), []);
});

test('rule 10: the "Clear" fixture stays Clear with ingredients turned on', () => {
  assert.equal(checkWithIngredients(loadFixture('quietoak-sleep.txt')).verdict, 'clear');
});

test('rule 7: a product name or heading (no end punctuation) is not read as a claim', () => {
  const r = check(`Driftwell Calm Caps\nSupports a calm mood.* 3 mg. ${DISCLAIMER}`);
  assert.deepEqual(phrases(r, 7), []);
});

test('rule 12: the marked phrase includes what is offered', () => {
  assert.deepEqual(phrases(check('Leave a 5-star review and get a free bottle!'), 12), ['Leave a 5-star review and get a free bottle']);
});

test('rule 12: "free" inside a longer word doesn’t count', () => {
  assert.deepEqual(phrases(check('A carefree bottle for every review season.'), 12), []);
});

test('rule 10: a mineral amount that matches a "(as ...)" panel line is fine', () => {
  assert.deepEqual(phrases(checkWithIngredients(panel('With 100 mg of magnesium.', 'Magnesium (as magnesium citrate) 100 mg')), 10), []);
});

test('rule 10: the finding says a compound can weigh more than the mineral alone', () => {
  const r = checkWithIngredients(panel('With 500 mg of magnesium citrate.', 'Magnesium 80 mg'));
  const finding = r.findings.find(f => f.ruleNumber === 10);
  assert.equal(finding.verdict, 'review');
  assert.match(finding.explanation, /compound/);
});

test('rule 10: "vitamin C (as calcium ascorbate)" is not an amount of calcium', () => {
  assert.deepEqual(phrases(checkWithIngredients(panel('With 200 mg of calcium.', 'Vitamin C (as calcium ascorbate) 500 mg')), 10), []);
});

test('rule 10: compares IU with the IU amount in brackets on the panel', () => {
  assert.deepEqual(phrases(checkWithIngredients(panel('Has 5,000 IU of vitamin D3.', 'Vitamin D3 25 mcg (1,000 IU)')), 10), ['5,000 IU']);
  assert.deepEqual(phrases(checkWithIngredients(panel('Has 1,000 IU of vitamin D3.', 'Vitamin D3 25 mcg (1,000 IU)')), 10), []);
});
