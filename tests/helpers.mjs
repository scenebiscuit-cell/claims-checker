// Shared helpers for the tests. Tests run with Node's built-in test runner:
//   node --test
import { readFileSync } from 'node:fs';

export function loadRulebook() {
  return JSON.parse(readFileSync(new URL('../shared/rules.json', import.meta.url), 'utf8'));
}

export function loadFixture(name) {
  return readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');
}
