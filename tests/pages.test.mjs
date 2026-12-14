// Checks on the HTML pages themselves (M3).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const pages = readdirSync(root).filter(name => name.endsWith('.html'));
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

// Outside links may only go to official sources, the font service, or Upwork.
const ALLOWED_HOSTS = /^https:\/\/((www\.|reportfraud\.)?ftc\.gov|www\.fda\.gov|www\.ecfr\.gov|(www\.)?nccih\.nih\.gov|dsld\.od\.nih\.gov|ods\.od\.nih\.gov|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.upwork\.com)(\/|$)/;

test('there are at least two pages', () => {
  assert.ok(pages.includes('index.html'));
  assert.ok(pages.includes('how-fda-regulates.html'));
});

for (const page of pages) {
  test(`${page}: says "Not legal or medical advice." and credits Nick Lax`, () => {
    const t = text(read(page));
    assert.match(t, /Not legal or medical advice\./);
    assert.match(t, /Created by Nick Lax\./);
  });

  test(`${page}: has a language, a title and a mobile viewport`, () => {
    const html = read(page);
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /name="viewport"/);
  });

  test(`${page}: never says "regulator", "scam" or "open source"`, () => {
    assert.doesNotMatch(text(read(page)), /\bregulators?\b|\bscams?\b|open source/i);
  });

  test(`${page}: every outside link goes to an official source`, () => {
    for (const [, url] of read(page).matchAll(/(?:href|src)="(https?:[^"]+)"/g)) {
      assert.match(url, ALLOWED_HOSTS, url);
    }
  });

  test(`${page}: links to the other pages`, () => {
    const html = read(page);
    assert.match(html, /href="how-fda-regulates\.html"/);
    assert.match(html, /href="\.\/"/);
  });
}

test('the verdict wording on the checker matches CLAUDE.md exactly', () => {
  const claude = read('CLAUDE.md');
  const page = text(read('index.html'));
  for (const verdict of ['Hold', 'Review', 'Clear']) {
    const wording = claude.match(new RegExp(`- \\*\\*${verdict}:\\*\\* (.+)`))[1].trim();
    assert.ok(page.includes(wording), `${verdict} wording differs from CLAUDE.md`);
  }
});

test('the checker shows "Compare elsewhere" links with its results', () => {
  const html = read('index.html');
  assert.match(html, /Compare elsewhere/);
  assert.match(html, /dsld\.od\.nih\.gov/);
});

test('the FDA page cites a source in every section', () => {
  const html = read('how-fda-regulates.html');
  const sections = html.split('<h2').slice(1, 6); // the five rule sections
  for (const s of sections) assert.match(s, /class="source-links__kind">Source:/);
});

test('the seller audit offer links to the Upwork listing', { todo: 'Add the Upwork offer link after the listing goes live (M4)' }, () => {
  assert.match(read('how-fda-regulates.html'), /href="https:\/\/www\.upwork\.com\/[^"]+"/);
});

// GitHub Pages shows 404.html for any address that doesn't exist, at that
// address. A base link makes its styles and links work from any depth.
test('404.html exists, links back to the checker and works at any address depth', () => {
  assert.ok(pages.includes('404.html'));
  const html = read('404.html');
  assert.match(html, /<base href="\/claims-checker\/">/);
  // A full-size button, so the only way out of the page is easy to tap (44px).
  assert.match(html, /<a href="\.\/" class="button[^"]*">[^<]*checker[^<]*<\/a>/i);
  assert.match(html, /name="robots" content="noindex"/);
});
