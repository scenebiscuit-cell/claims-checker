import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../shared/parser.js';
import { loadRulebook, loadFixture } from './helpers.mjs';

const { parser: lexicon } = loadRulebook();

test('segments point back to the exact text they came from', () => {
  const text = 'First claim. Second claim!\nThird line';
  const parsed = parse(text, lexicon);
  assert.deepEqual(parsed.segments.map(s => s.text), ['First claim.', 'Second claim!', 'Third line']);
  for (const s of parsed.segments) assert.equal(text.slice(s.start, s.end), s.text);
});

test('finds the FDA disclaimer and marks both of its sentences as disclaimer', () => {
  const parsed = parse(loadFixture('brightpeak-heart.txt'), lexicon);
  assert.equal(parsed.disclaimer.present, true);
  const kinds = parsed.segments.filter(s => s.kind === 'disclaimer').map(s => s.text);
  assert.equal(kinds.length, 2);
  assert.match(kinds[1], /not intended to diagnose/);
});

test('reports no disclaimer when it is missing', () => {
  const parsed = parse(loadFixture('moonfern-calm.txt'), lexicon);
  assert.equal(parsed.disclaimer.present, false);
  assert.ok(parsed.segments.every(s => s.kind === 'claim'));
});

test('finds a Supplement Facts panel', () => {
  assert.equal(parse(loadFixture('quietoak-sleep.txt'), lexicon).factsPanel.present, true);
  assert.equal(parse(loadFixture('moonfern-calm.txt'), lexicon).factsPanel.present, false);
});

test('finds doses with their units', () => {
  const parsed = parse('Take 600 mg daily, 1,000 IU of D3, 50mcg B12 and 2 g fiber. Great for 2 great days.', lexicon);
  assert.deepEqual(parsed.doses.map(d => d.text), ['600 mg', '1,000 IU', '50mcg', '2 g']);
});

test('finds citations', () => {
  assert.equal(parse(loadFixture('fernlight-tonic.txt'), lexicon).citations.length, 1);
  assert.equal(parse(loadFixture('moonfern-calm.txt'), lexicon).citations.length, 0);
});

test('handles Windows line endings', () => {
  const parsed = parse('Line one\r\nLine two', lexicon);
  assert.deepEqual(parsed.segments.map(s => s.text), ['Line one', 'Line two']);
});

test('empty text gives no segments', () => {
  const parsed = parse('   ', lexicon);
  assert.equal(parsed.segments.length, 0);
});

// M2: ingredient mentions
const { ingredients } = loadRulebook();

test('finds ingredient mentions by name and other names', () => {
  const parsed = parse('Made with Ashwagandha. Also called Indian ginseng (Withania somnifera).', lexicon, ingredients);
  assert.deepEqual(parsed.ingredients.map(i => [i.id, i.text]), [
    ['ashwagandha', 'Ashwagandha'],
    ['ashwagandha', 'Indian ginseng'],
    ['ashwagandha', 'Withania somnifera'],
  ]);
});

test('no ingredient list means no ingredient mentions', () => {
  assert.deepEqual(parse('Made with ashwagandha.', lexicon).ingredients, []);
});

// More ingredient cards (after M5)
test('finds the newer ingredients by name, including common product spellings', () => {
  const text = 'Night blend: melatonin, valerian root, chamomile, lavender and Korean ginseng. ' +
    'Daily pack: turmeric (curcumin), ginger, green tea, fish oil, omega-3s, probiotics, ' +
    'black elderberry, echinacea, Ginkgo biloba, saw palmetto and St. John’s wort.';
  assert.deepEqual(parse(text, lexicon, ingredients).ingredients.map(i => i.id), [
    'melatonin', 'valerian', 'chamomile', 'lavender', 'asian-ginseng',
    'turmeric', 'turmeric', 'ginger', 'green-tea', 'omega-3', 'omega-3', 'probiotics',
    'elderberry', 'echinacea', 'ginkgo', 'saw-palmetto', 'st-johns-wort',
  ]);
});

test('"Indian ginseng" stays ashwagandha and is not read as Asian ginseng', () => {
  const ids = parse('Made with Indian ginseng.', lexicon, ingredients).ingredients.map(i => i.id);
  assert.deepEqual(ids, ['ashwagandha']);
});

test('ingredient names inside longer words are not matched', () => {
  assert.deepEqual(parse('Gingerbread flavor with a lavendery scent.', lexicon, ingredients).ingredients, []);
});

test('the straight apostrophe in "St. John\'s wort" matches too', () => {
  const ids = parse("Contains St. John's wort.", lexicon, ingredients).ingredients.map(i => i.id);
  assert.deepEqual(ids, ['st-johns-wort']);
});

test('a period after a short title like "St." or "Dr." does not end the sentence', () => {
  const parsed = parse('St. John’s wort supports mood. Dr. Rowe’s blend, e.g. for sleep, is new.', lexicon);
  assert.deepEqual(parsed.segments.map(s => s.text), [
    'St. John’s wort supports mood.',
    'Dr. Rowe’s blend, e.g. for sleep, is new.',
  ]);
});

test('a word that only ends like a title still ends the sentence', () => {
  const parsed = parse('We tested it first. Then we shipped it.', lexicon);
  assert.equal(parsed.segments.length, 2);
});
