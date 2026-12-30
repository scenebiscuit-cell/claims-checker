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
function findIngredients(text, ingredients) {
  const found = [];
  for (const ingredient of ingredients) {
    const terms = [...ingredient.matchTerms].sort((a, b) => b.length - a.length).map(escapeRegExp);
    const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${terms.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
    for (const m of text.matchAll(re)) {
      found.push({ id: ingredient.id, start: m.index, end: m.index + m[0].length, text: m[0] });
    }
  }
  return found.sort((a, b) => a.start - b.start);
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

  return {
    segments,
    disclaimer: disclaimerMatches.length
      ? { present: true, start: disclaimerMatches[0].start, end: disclaimerMatches[0].end }
      : { present: false, start: null, end: null },
    factsPanel: panel
      ? { present: true, start: panel.start, end: panel.end }
      : { present: false, start: null, end: null },
    doses: findDoses(text, lexicon.doseUnits),
    citations: findAll(text, lexicon.citationPatterns),
    ingredients: findIngredients(text, ingredients),
  };
}
