// The ONLY file that touches the page (the DOM). Architecture rule 6.
// It reads what the person typed, asks the pure code in shared/ for results,
// and draws them. All judging happens in shared/engine.js.

import { parse } from '../shared/parser.js';
import { evaluate } from '../shared/engine.js';
import { markSegments } from '../shared/marks.js';

const RULES_URL = new URL('../shared/rules.json', import.meta.url);

// A made-up product, used by the "Try an example" button.
const EXAMPLE_TEXT = `Glowmere Night Calm (fictional product)

Clinically proven to melt away stress. Glowmere boosts serotonin so you wake up feeling like yourself again. Lowers blood pressure naturally while you sleep.

Made in an FDA-approved facility. Supports a calm, steady mood.`;

const VERDICT_LABEL = { hold: 'Hold', review: 'Review', clear: 'Clear' };

const $ = id => document.getElementById(id);

const els = {
  form: $('check-form'),
  textarea: $('product-text'),
  error: $('form-error'),
  exampleButton: $('example-button'),
  clearButton: $('clear-button'),
  editButton: $('edit-button'),
  markedView: $('marked-view'),
  markedText: $('marked-text'),
  panelTitle: $('panel-title'),
  panelEmpty: $('panel-empty'),
  panelResults: $('panel-results'),
  verdictBadge: $('verdict-badge'),
  verdictMeaning: $('verdict-meaning'),
  countHold: $('count-hold'),
  countReview: $('count-review'),
  findingsList: $('findings-list'),
  noFindings: $('no-findings'),
  manualList: $('manual-list'),
  status: $('status'),
};

let rulebook = null;

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') node.className = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.append(child);
  }
  return node;
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

function showError(message) {
  els.error.textContent = message;
  els.error.hidden = !message;
}

// The verdict wording lives once, in the "What the verdicts mean" list on the page.
function verdictMeaning(verdict) {
  const node = document.querySelector(`[data-verdict-meaning="${verdict}"]`);
  return node ? node.textContent.trim() : '';
}

function sourceLink(kind, source) {
  return el('li', {},
    el('a', { href: source.url, rel: 'noopener', target: '_blank' },
      el('span', { className: 'source-links__kind' }, `${kind}:`),
      `${source.title} (${source.publisher})`,
      el('span', { className: 'visually-hidden' }, ' (opens in a new tab)')));
}

function renderMarkedText(text, findings) {
  els.markedText.replaceChildren();
  for (const piece of markSegments(text, findings)) {
    if (piece.findingIndex === null) {
      els.markedText.append(piece.text);
      continue;
    }
    const n = piece.findingIndex + 1;
    els.markedText.append(
      el('mark', { className: `flag flag--${piece.verdict}` },
        piece.text,
        el('span', { className: 'visually-hidden' }, ` (${VERDICT_LABEL[piece.verdict]}, finding ${n})`),
        el('span', { className: 'flag__num', 'aria-hidden': 'true' }, String(n))));
  }
}

function renderFinding(finding, index) {
  const links = el('ul', { className: 'source-links' },
    ...finding.sources.map(s => sourceLink('The rule', s)),
    ...(finding.research || []).map(s => sourceLink('The research', s)));
  return el('li', { className: 'finding', id: `finding-${index + 1}` },
    el('div', { className: 'finding__head' },
      el('span', { className: 'finding__num' }, `${index + 1}.`),
      el('span', { className: `badge badge--${finding.verdict}` }, VERDICT_LABEL[finding.verdict])),
    el('h4', { className: 'finding__title' }, finding.title),
    el('p', { className: 'finding__text' }, finding.explanation),
    el('p', { className: 'finding__rule' }, `Rule ${finding.ruleNumber}: ${finding.ruleName}`),
    links);
}

function renderManual(check) {
  return el('li', {},
    el('span', { className: 'manual__name' }, `Rule ${check.number}: ${check.name}. `),
    check.prompt,
    el('ul', { className: 'source-links' }, ...check.sources.map(s => sourceLink('The rule', s))));
}

function renderResults(text, result) {
  renderMarkedText(text, result.findings);

  els.verdictBadge.className = `badge badge--large badge--${result.verdict}`;
  els.verdictBadge.textContent = VERDICT_LABEL[result.verdict];
  els.verdictMeaning.textContent = verdictMeaning(result.verdict);
  els.countHold.textContent = String(result.counts.hold);
  els.countReview.textContent = String(result.counts.review);

  els.findingsList.replaceChildren(...result.findings.map(renderFinding));
  els.noFindings.hidden = result.findings.length > 0;
  els.manualList.replaceChildren(...result.manualChecks.map(renderManual));

  els.form.hidden = true;
  els.markedView.hidden = false;
  els.panelEmpty.hidden = true;
  els.panelResults.hidden = false;

  els.status.textContent = `Verdict: ${VERDICT_LABEL[result.verdict]}. ` +
    `${plural(result.counts.hold, 'Hold finding')} and ${plural(result.counts.review, 'Review finding')}.`;
  els.panelTitle.focus();
}

function runCheck(text) {
  if (!rulebook) {
    showError('The rules haven’t loaded yet. Wait a moment and try again.');
    return;
  }
  if (!text.trim()) {
    showError('Paste some product text first.');
    els.textarea.focus();
    return;
  }
  showError('');
  renderResults(text, evaluate(parse(text, rulebook.parser), rulebook));
}

function showEditor() {
  els.markedView.hidden = true;
  els.form.hidden = false;
  els.textarea.focus();
}

function resetPanel() {
  els.panelResults.hidden = true;
  els.panelEmpty.hidden = false;
  els.status.textContent = '';
}

async function loadRulebook() {
  try {
    const response = await fetch(RULES_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    rulebook = await response.json();
  } catch {
    showError('The rules file couldn’t load. If you opened this page straight from a folder, run it through a local web server instead (see README).');
  }
}

els.form.addEventListener('submit', event => {
  event.preventDefault();
  runCheck(els.textarea.value);
});

els.exampleButton.addEventListener('click', () => {
  els.textarea.value = EXAMPLE_TEXT;
  runCheck(EXAMPLE_TEXT);
});

els.clearButton.addEventListener('click', () => {
  els.textarea.value = '';
  showError('');
  resetPanel();
  els.textarea.focus();
});

els.editButton.addEventListener('click', showEditor);

await loadRulebook();

// The browser extension passes selected text in through this hook (see extension/).
if (globalThis.claimsFactsPendingText) {
  const pending = await globalThis.claimsFactsPendingText();
  if (pending) {
    els.textarea.value = pending;
    runCheck(pending);
  }
}
