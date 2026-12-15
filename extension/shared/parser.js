// The parser: READS pasted text and turns it into fields.
// It never decides a verdict. That is the rules engine's job (engine.js).
// The words it looks for (the "lexicon") come from shared/rules.json.

// A sentence ends at . ! or ? (plus any closing marks like * or ”) followed by a
// space or the end of the text, or at a line break.
const SENTENCE_END = /[.!?]+[*"'”’)\]]*(?=\s|$)|\r?\n/g;

function findAll(text, patterns) {
  const found = [];
  for (const source of patterns) {
    const re = new RegExp(source, 'giu');
    for (const m of text.matchAll(re)) {
      found.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
    }
  }
  return found.sort((a, b) => a.start - b.start);
}

// True when the period at `index` belongs to a short title like "St." or
// "Dr.", so it doesn't end the sentence. The list is in the lexicon.
function endsWithAbbreviation(text, index, abbreviations) {
  const before = text.slice(0, index + 1).toLowerCase();
  return abbreviations.some(a => {
    const word = a.toLowerCase();
    return before.endsWith(word) && !/[\p{L}\p{N}]/u.test(before.charAt(before.length - word.length - 1));
  });
}

function splitSegments(text, abbreviations = []) {
  const pieces = [];
  let from = 0;
  for (const m of text.matchAll(SENTENCE_END)) {
    if (m[0] === '.' && endsWithAbbreviation(text, m.index, abbreviations)) continue;
    const isLineBreak = m[0].endsWith('\n');
    pieces.push([from, isLineBreak ? m.index : m.index + m[0].length]);
    from = m.index + m[0].length;
  }
  pieces.push([from, text.length]);

  const segments = [];
  for (let [start, end] of pieces) {
    while (start < end && /\s/.test(text[start])) start++;
    while (end > start && /\s/.test(text[end - 1])) end--;
    const piece = text.slice(start, end);
    if (/[\p{L}\p{N}]/u.test(piece)) segments.push({ start, end, text: piece });
  }
  return segments;
}

function overlaps(a, b) {
  return a.start < b.end && b.start < a.end;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findDoses(text, units) {
  const unitGroup = [...units].sort((a, b) => b.length - a.length).map(escapeRegExp).join('|');
  const re = new RegExp(`(?<![\\p{L}\\p{N}.,])(?:\\d{1,3}(?:,\\d{3})+|\\d+(?:\\.\\d+)?)\\s?(?:${unitGroup})(?![\\p{L}\\p{N}])`, 'giu');
  return [...text.matchAll(re)].map(m => ({ start: m.index, end: m.index + m[0].length, text: m[0] }));
}

// Ingredient names, matched as whole words. Each mention keeps the ingredient's id.
// An ingredient can list everyday phrases to skip, like "pump iron".
function findIngredients(text, ingredients) {
  const found = [];
  for (const ingredient of ingredients) {
    const terms = [...ingredient.matchTerms].sort((a, b) => b.length - a.length).map(escapeRegExp);
    const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${terms.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
    const skip = findAll(text, (ingredient.ignorePhrases || []).map(p => `\\b${escapeRegExp(p)}\\b`));
    for (const m of text.matchAll(re)) {
      if (skip.some(s => m.index >= s.start && m.index < s.end)) continue;
      found.push({ id: ingredient.id, start: m.index, end: m.index + m[0].length, text: m[0] });
    }
  }
  return found.sort((a, b) => a.start - b.start);
}

// Turns "1,000 mg" into { milligrams: 1000, unit: 'mass', value: 1000 }. Units
// without a milligram value in the lexicon (like IU) keep their own unit, and
// only `value` is set.
function readAmount(doseText, scale) {
  const m = doseText.match(/^([\d,]*\.?\d+)\s?(.+)$/u);
  const value = Number(m[1].replace(/,/g, ''));
  const key = Object.keys(scale).find(u => u.toLowerCase() === m[2].toLowerCase());
  if (key === undefined) return { milligrams: null, unit: m[2], value };
  return { milligrams: Math.round(value * scale[key] * 1e6) / 1e6, unit: 'mass', value };
}

// Pairs each ingredient mention with the nearest amount in the same sentence or
// panel line (each amount used once, closest pairs first, at most 40
// characters apart), and notes whether the amount is inside the panel. Words
// like "and" or a comma between them mean the amount belongs to something else.
// A form note like "(as calcium ascorbate)" is skipped: it describes the
// ingredient before it.
function pairAmounts(text, segments, mentions, doses, panelArea, scale, breaks, formPatterns) {
  const forms = findAll(text, formPatterns);
  const candidates = [];
  for (const mention of mentions) {
    if (forms.some(f => mention.start >= f.start && mention.end <= f.end)) continue;
    const segment = segments.find(s => mention.start >= s.start && mention.start < s.end);
    if (!segment) continue;
    for (const dose of doses) {
      if (dose.start < segment.start || dose.end > segment.end) continue;
      const after = dose.start >= mention.end;
      if (!after && dose.end > mention.start) continue;
      const [from, to] = after ? [mention.end, dose.start] : [dose.end, mention.start];
      let between = text.slice(from, to);
      for (const f of forms) {
        if (f.start >= from && f.end <= to) between = between.replace(text.slice(f.start, f.end), '');
      }
      const gap = between.length;
      if ( gap <= 40 && !breaks.some(re => re.test(between))) candidates.push({ mention, dose, gap });
    }
  }
  candidates.sort((a, b) => a.gap - b.gap || a.dose.start - b.dose.start);
  const usedMentions = new Set();
  const usedDoses = new Set();
  const amounts = [];
  for (const { mention, dose } of candidates) {
    if (usedMentions.has(mention) || usedDoses.has(dose)) continue;
    usedMentions.add(mention);
    usedDoses.add(dose);
    const toAmount = d => ({
      ingredientId: mention.id,
      text: d.text,
      start: d.start,
      end: d.end,
      inPanel: Boolean(panelArea) && d.start >= panelArea.start && d.start < panelArea.end,
      ...readAmount(d.text, scale),
    });
    const amount = toAmount(dose);
    amounts.push(amount);

    // "25 mcg (1,000 IU)" is one amount written in two units.
    const other = doses.find(d => d.start > dose.end && /^\s*\(\s*$/.test(text.slice(dose.end, d.start)));
    if (other && !usedDoses.has(other) && /^\s*\)/.test(text.slice(other.end)) && toAmount(other).unit !== amount.unit) {
      usedDoses.add(other);
      amounts.push(toAmount(other));
    }
  }
  return amounts.sort((a, b) => a.start - b.start);
}

export function parse(text, lexicon, ingredients = []) {
  const segments = splitSegments(text, lexicon.abbreviations);

  const disclaimerMatches = findAll(text, lexicon.disclaimerPatterns);
  const relatedMatches = findAll(text, lexicon.disclaimerRelatedPatterns);
  const disclaimerRanges = [...disclaimerMatches, ...relatedMatches];

  for (const segment of segments) {
    segment.kind = disclaimerRanges.some(r => overlaps(r, segment)) ? 'disclaimer' : 'claim';
  }

  const panel = findAll(text, lexicon.factsPanelPatterns)[0];

  // The symbol (like * or †) that starts the disclaimer's sentence, if any.
  // Labels use it to link each claim to the disclaimer (rule 7).
  let symbol = null;
  if (disclaimerMatches.length) {
    const at = disclaimerMatches[0].start;
    const segment = segments.find(s => at >= s.start && at < s.end);
    const symbols = (lexicon.claimSymbols || []).map(escapeRegExp).join('');
    const lead = segment && symbols && segment.text.match(new RegExp(`^[${symbols}]+`, 'u'));
    if (lead) symbol = lead[0];
  }

  // The panel runs from "Supplement Facts" to the first thing that usually
  // follows it, like "Other ingredients" or the disclaimer, or the end.
  let areaEnd = null;
  if (panel) {
    const after = findAll(text, lexicon.factsPanelEndPatterns || []).find(m => m.start > panel.end);
    areaEnd = after ? after.start : text.length;
  }
  const doses = findDoses(text, lexicon.doseUnits);
  const mentions = findIngredients(text, ingredients);

  return {
    segments,
    disclaimer: disclaimerMatches.length
      ? { present: true, start: disclaimerMatches[0].start, end: disclaimerMatches[0].end, symbol }
      : { present: false, start: null, end: null, symbol: null },
    factsPanel: panel
      ? { present: true, start: panel.start, end: panel.end, areaEnd }
      : { present: false, start: null, end: null, areaEnd: null },
    doses,
    citations: findAll(text, lexicon.citationPatterns),
    ingredients: mentions,
    amounts: pairAmounts(text, segments, mentions, doses,
      panel ? { start: panel.start, end: areaEnd } : null, lexicon.doseUnitMilligrams || {},
      (lexicon.amountBreakPatterns || []).map(p => new RegExp(p, 'iu')),
      lexicon.formPatterns || []),
  };
}
