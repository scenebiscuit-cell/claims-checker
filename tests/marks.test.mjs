import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markSegments } from '../shared/marks.js';

const f = (start, end, verdict = 'hold') => ({ start, end, verdict });

test('pieces join back into the original text', () => {
  const text = 'Cures arthritis fast.';
  const pieces = markSegments(text, [f(6, 15)]);
  assert.equal(pieces.map(p => p.text).join(''), text);
});

test('the flagged phrase is its own piece, pointing at its finding', () => {
  const pieces = markSegments('Cures arthritis fast.', [f(6, 15)]);
  assert.deepEqual(pieces, [
    { text: 'Cures ', findingIndex: null, verdict: null },
    { text: 'arthritis', findingIndex: 0, verdict: 'hold' },
    { text: ' fast.', findingIndex: null, verdict: null },
  ]);
});

test('findings with no position (like a missing disclaimer) are skipped', () => {
  const pieces = markSegments('Hello.', [{ start: null, end: null, verdict: 'review' }]);
  assert.deepEqual(pieces, [{ text: 'Hello.', findingIndex: null, verdict: null }]);
});

test('overlapping findings are never marked twice', () => {
  const text = 'abcdefghij';
  const pieces = markSegments(text, [f(0, 5), f(3, 8, 'review')]);
  assert.equal(pieces.map(p => p.text).join(''), text);
  assert.equal(pieces.filter(p => p.findingIndex !== null).length, 1);
});

test('no findings gives one plain piece', () => {
  assert.deepEqual(markSegments('Plain.', []), [{ text: 'Plain.', findingIndex: null, verdict: null }]);
});

// M2: ingredient mentions are marked too, but never on top of a flagged phrase
test('ingredient mentions become their own pieces', () => {
  const text = 'With ashwagandha root.';
  const pieces = markSegments(text, [], [{ id: 'ashwagandha', start: 5, end: 16 }]);
  assert.equal(pieces.map(p => p.text).join(''), text);
  assert.deepEqual(pieces[1], { text: 'ashwagandha', findingIndex: null, verdict: null, ingredientId: 'ashwagandha' });
});

test('a flagged phrase wins over an ingredient mention in the same place', () => {
  const pieces = markSegments('abcdefghij', [f(0, 5)], [{ id: 'x', start: 2, end: 7 }]);
  assert.equal(pieces.filter(p => p.ingredientId).length, 0);
  assert.equal(pieces.filter(p => p.findingIndex !== null).length, 1);
});
