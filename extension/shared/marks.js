// Splits the pasted text into plain pieces, flagged pieces and ingredient pieces,
// so the page can show them in place. Pure: text, findings and ingredient
// mentions in, pieces out. A flagged phrase always wins over an ingredient
// mention in the same place.

export function markSegments(text, findings, ingredientMentions = []) {
  const flagged = findings
    .map((f, index) => ({ start: f.start, end: f.end, verdict: f.verdict, index }))
    .filter(f => f.start !== null && f.end !== null)
    .sort((a, b) => a.start - b.start);

  const overlapsFlag = m => flagged.some(f => m.start < f.end && f.start < m.end);
  const ingredients = ingredientMentions
    .filter(m => !overlapsFlag(m))
    .map(m => ({ start: m.start, end: m.end, ingredientId: m.id }));

  const marks = [...flagged, ...ingredients].sort((a, b) => a.start - b.start);

  const pieces = [];
  let cursor = 0;
  for (const m of marks) {
    if (m.start < cursor) continue; // overlaps something already marked
    if (m.start > cursor) pieces.push({ text: text.slice(cursor, m.start), findingIndex: null, verdict: null });
    const piece = m.ingredientId
      ? { text: text.slice(m.start, m.end), findingIndex: null, verdict: null, ingredientId: m.ingredientId }
      : { text: text.slice(m.start, m.end), findingIndex: m.index, verdict: m.verdict };
    pieces.push(piece);
    cursor = m.end;
  }
  if (cursor < text.length || pieces.length === 0) {
    pieces.push({ text: text.slice(cursor), findingIndex: null, verdict: null });
  }
  return pieces;
}
