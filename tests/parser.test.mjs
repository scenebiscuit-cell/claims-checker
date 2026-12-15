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

// Rule 7 needs to know which symbol (if any) starts the FDA disclaimer.
test('reads the symbol that starts the FDA disclaimer', () => {
  const d = t => parse(t, lexicon).disclaimer.symbol;
  assert.equal(d('Calms. *These statements have not been evaluated by the Food and Drug Administration.'), '*');
  assert.equal(d('Calms. † This statement has not been evaluated by the FDA.'), '†');
  assert.equal(d('Calms. **These statements have not been evaluated by the FDA.'), '**');
  assert.equal(d('Calms. These statements have not been evaluated by the FDA.'), null);
  assert.equal(d('Calms.'), null);
});

// Rule 10 needs each recognized ingredient's amount, and whether that amount
// sits in the description or in the Supplement Facts panel.
const PANEL_TEXT = [
  'Each serving has 600 mg of ashwagandha and 3 mg melatonin.',
  'Supplement Facts',
  'Serving Size 2 capsules',
  'Ashwagandha root extract 500 mg',
  'Melatonin 3 mg',
  'Other ingredients: rice flour, 2 mg silica.',
].join('\n');

test('pairs each ingredient with its nearest amount, in the description and in the panel', () => {
  const amounts = parse(PANEL_TEXT, lexicon, ingredients).amounts
    .map(a => [a.ingredientId, a.text, a.inPanel, a.milligrams]);
  assert.deepEqual(amounts, [
    ['ashwagandha', '600 mg', false, 600],
    ['melatonin', '3 mg', false, 3],
    ['ashwagandha', '500 mg', true, 500],
    ['melatonin', '3 mg', true, 3],
  ]);
});

test('the panel ends at "Other ingredients", so amounts after it are not panel amounts', () => {
  const parsed = parse(PANEL_TEXT, lexicon, ingredients);
  assert.ok(parsed.factsPanel.areaEnd < PANEL_TEXT.indexOf('2 mg silica'));
});

test('converts grams and micrograms to milligrams; IU stays separate', () => {
  const amt = t => parse(t, lexicon, ingredients).amounts.map(a => [a.text, a.milligrams, a.unit]);
  assert.deepEqual(amt('Turmeric 1.5 g.'), [['1.5 g', 1500, 'mass']]);
  assert.deepEqual(amt('Melatonin 300 mcg.'), [['300 mcg', 0.3, 'mass']]);
  assert.deepEqual(amt('Fish oil 1,000 mg.'), [['1,000 mg', 1000, 'mass']]);
  assert.deepEqual(amt('Fish oil 400 IU.'), [['400 IU', null, 'IU']]);
});

test('an ingredient with no amount in its sentence has no amount', () => {
  assert.deepEqual(parse('Made with ashwagandha. 600 mg per serving.', lexicon, ingredients).amounts, []);
});

// Review fixes
test('an amount is not paired with an ingredient across "and" or a comma', () => {
  const ids = t => parse(t, lexicon, ingredients).amounts.map(a => [a.ingredientId, a.text]);
  assert.deepEqual(ids('Made with ashwagandha and 200 mg of collagen.'), []);
  assert.deepEqual(ids('Made with ashwagandha and 200 mg of magnesium.'), [['magnesium', '200 mg']]);
  assert.deepEqual(ids('Blend of ashwagandha, chamomile 500 mg.'), [['chamomile', '500 mg']]);
  assert.deepEqual(ids('Ashwagandha root extract (Withania somnifera) 500 mg'), [['ashwagandha', '500 mg']]);
});

test('"μg" written with the Greek letter mu is read like "µg"', () => {
  assert.deepEqual(parse('Melatonin 300 μg.', lexicon, ingredients).amounts.map(a => [a.text, a.milligrams]), [['300 μg', 0.3]]);
});

// Second batch of ingredient cards (December 15, 2026)
test('finds the second batch of herbs', () => {
  const text = 'Milk thistle (silymarin), black cohosh, rhodiola, garlic, cranberry, fenugreek, peppermint oil, ' +
    'flaxseed oil, aloe vera, hawthorn, passionflower, licorice root, evening primrose oil, bilberry and cinnamon.';
  assert.deepEqual(parse(text, lexicon, ingredients).ingredients.map(i => i.id), [
    'milk-thistle', 'milk-thistle', 'black-cohosh', 'rhodiola', 'garlic', 'cranberry', 'fenugreek', 'peppermint',
    'flaxseed', 'aloe-vera', 'hawthorn', 'passionflower', 'licorice-root', 'evening-primrose-oil', 'bilberry', 'cinnamon',
  ]);
});

test('finds vitamins and minerals, including common spellings', () => {
  const text = 'Magnesium, calcium, zinc, iron, selenium, vitamin C, vitamin D3, vitamin B-12, biotin and folic acid.';
  assert.deepEqual(parse(text, lexicon, ingredients).ingredients.map(i => i.id), [
    'magnesium', 'calcium', 'zinc', 'iron', 'selenium', 'vitamin-c', 'vitamin-d', 'vitamin-b12', 'biotin', 'folate',
  ]);
});

test('a panel line that names a mineral twice still gives one amount', () => {
  const amounts = parse('Supplement Facts\nMagnesium (as magnesium citrate) 100 mg', lexicon, ingredients).amounts;
  assert.deepEqual(amounts.map(a => [a.ingredientId, a.text, a.inPanel]), [['magnesium', '100 mg', true]]);
});

test('a "(as ...)" note names the form, so its amount belongs to the ingredient before it', () => {
  const amounts = line => parse(`Supplement Facts\n${line}`, lexicon, ingredients).amounts.map(a => [a.ingredientId, a.text]);
  assert.deepEqual(amounts('Vitamin C (as calcium ascorbate) 500 mg'), [['vitamin-c', '500 mg']]);
  assert.deepEqual(amounts('Pantothenic Acid (as D-calcium pantothenate) 10 mg'), []);
  assert.deepEqual(amounts('Magnesium (as magnesium oxide and magnesium citrate) 100 mg'), [['magnesium', '100 mg']]);
});

test('an amount repeated in brackets in another unit counts for the same ingredient', () => {
  const amounts = line => parse(line, lexicon, ingredients).amounts.map(a => [a.ingredientId, a.text]);
  assert.deepEqual(amounts('Vitamin D3 25 mcg (1,000 IU)'), [['vitamin-d', '25 mcg'], ['vitamin-d', '1,000 IU']]);
  assert.deepEqual(amounts('Omega-3 1,000 mg (300 mg EPA)'), [['omega-3', '1,000 mg']]);
});

test('"pump iron" and "iron-clad" are not the mineral', () => {
  const ids = t => parse(t, lexicon, ingredients).ingredients.map(i => i.id);
  assert.deepEqual(ids('For days you pump iron. An iron-clad promise, tough as cast iron.'), []);
  assert.deepEqual(ids('With 18 mg of iron per capsule.'), ['iron']);
});

test('finds kava', () => {
  assert.deepEqual(parse('Kava kava root (Piper methysticum).', lexicon, ingredients).ingredients.map(i => i.id), ['kava', 'kava']);
});
