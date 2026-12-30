// M5: the browser extension reuses the site's rules file and code.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
// Git may store line endings differently on Windows; compare the text itself.
const normalized = path => read(path).replace(/\r\n/g, '\n');

// The files the extension copies from the site. Run tools/sync-extension.ps1 to update them.
const SHARED_FILES = [
  'shared/rules.json',
  'shared/parser.js',
  'shared/engine.js',
  'shared/marks.js',
  'js/app.js',
  'css/style.css',
];

test('the extension manifest is Manifest V3', () => {
  const manifest = JSON.parse(read('extension/manifest.json'));
  assert.equal(manifest.manifest_version, 3);
  assert.ok(manifest.name && manifest.version && manifest.description);
});

test('the extension asks only for the right-click menu and its own storage', () => {
  const manifest = JSON.parse(read('extension/manifest.json'));
  assert.deepEqual([...manifest.permissions].sort(), ['contextMenus', 'storage']);
  assert.equal(manifest.host_permissions, undefined, 'no access to websites');
  assert.equal(manifest.content_scripts, undefined, 'never reads pages (no scraping)');
});

for (const file of SHARED_FILES) {
  test(`extension/${file} is an exact copy of ${file}`, () => {
    assert.ok(existsSync(new URL(`extension/${file}`, root)), `missing extension/${file}: run tools/sync-extension.ps1`);
    assert.equal(normalized(`extension/${file}`), normalized(file),
      `extension/${file} is out of date: run tools/sync-extension.ps1`);
  });
}

test('the extension checker page has every element the shared app.js needs', () => {
  const html = read('extension/checker.html');
  const ids = [...read('js/app.js').matchAll(/\$\('([^']+)'\)/g)].map(m => m[1]);
  assert.ok(ids.length > 10);
  for (const id of ids) assert.match(html, new RegExp(`id="${id}"`), `checker.html is missing id="${id}"`);
});

test('the extension checker page uses the same verdict wording as the site', () => {
  const pick = html => [...html.matchAll(/data-verdict-meaning="(\w+)">([^<]+)</g)].map(m => [m[1], m[2].trim()]);
  assert.deepEqual(pick(read('extension/checker.html')), pick(read('index.html')));
});

test('the extension checker page says "Not legal or medical advice." and credits Nick Lax', () => {
  const text = read('extension/checker.html').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(text, /Not legal or medical advice\./);
  assert.match(text, /Created by Nick Lax\./);
});

test('the extension loads no fonts or scripts from the web', () => {
  assert.doesNotMatch(read('extension/checker.html'), /(href|src)="https?:\/\/fonts/);
  assert.doesNotMatch(read('extension/checker.html'), /<script[^>]+src="https?:/);
});

test('only the shared app.js touches the page; the extension\'s own scripts do not', () => {
  const DOM_WORDS = /\b(document|window|HTMLElement|querySelector|innerHTML|addEventListener)\b/;
  for (const file of ['extension/background.js', 'extension/pending.js']) {
    assert.doesNotMatch(read(file), DOM_WORDS, file);
  }
});

// pending.js hands the selected text to app.js once, then forgets it.
test('pending.js returns the selected text once, then nothing', async () => {
  const store = { pendingText: 'Cures arthritis.' };
  globalThis.chrome = { storage: { session: {
    get: async key => ({ [key]: store[key] }),
    remove: async key => { delete store[key]; },
  } } };
  await import(`../extension/pending.js?first`);
  assert.equal(await globalThis.claimsFactsPendingText(), 'Cures arthritis.');
  assert.equal(await globalThis.claimsFactsPendingText(), '');
  delete globalThis.chrome;
});

test('pending.js returns nothing (and no error) outside the extension', async () => {
  delete globalThis.chrome;
  await import(`../extension/pending.js?second`);
  assert.equal(await globalThis.claimsFactsPendingText(), '');
});

// Icons: Chrome shows these in the toolbar, the menu and the extensions page.
const pngSize = path => {
  const bytes = readFileSync(new URL(path, root));
  assert.equal(bytes.toString('latin1', 1, 4), 'PNG', `${path} is not a PNG file`);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
};

test('the extension has 16, 32, 48 and 128 pixel icons, each the size it claims', () => {
  const manifest = JSON.parse(read('extension/manifest.json'));
  assert.deepEqual(Object.keys(manifest.icons).sort((a, b) => a - b), ['16', '32', '48', '128']);
  for (const [size, path] of Object.entries(manifest.icons)) {
    assert.deepEqual(pngSize(`extension/${path}`), [Number(size), Number(size)], path);
  }
  for (const [size, path] of Object.entries(manifest.action.default_icon)) {
    assert.equal(path, manifest.icons[size], `toolbar icon ${size} should match the main icon`);
  }
});
