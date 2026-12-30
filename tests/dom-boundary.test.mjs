// Architecture rule 6: only one file touches the DOM (js/app.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const DOM_WORDS = /\b(document|window|HTMLElement|querySelector|innerHTML|addEventListener)\b/;

function jsFiles(dir) {
  const url = new URL(dir, root);
  if (!existsSync(url)) return [];
  return readdirSync(url).filter(n => n.endsWith('.js')).map(n => dir + n);
}

test('shared code never touches the DOM', () => {
  for (const file of jsFiles('shared/')) {
    assert.doesNotMatch(readFileSync(new URL(file, root), 'utf8'), DOM_WORDS, file);
  }
});

test('js/app.js is the only site script that touches the DOM', () => {
  for (const file of jsFiles('js/').filter(f => f !== 'js/app.js')) {
    assert.doesNotMatch(readFileSync(new URL(file, root), 'utf8'), DOM_WORDS, file);
  }
});
