// Splits the pasted text into plain pieces and marked pieces, so the page can
// show flagged phrases in place. Pure: text and findings in, pieces out.

export function markSegments(text, findings) {
  const placed = findings
    .map((f, index) => ({ start: f.start, end: f.end, verdict: f.verdict, index }))
    .filter(f => f.start !== null && f.end !== null)
    .sort((a, b) => a.start - b.start);

  const pieces = [];
  let cursor = 0;
  for (const f of placed) {
    if (f.start < cursor) continue; // overlaps a phrase already marked
    if (f.start > cursor) pieces.push({ text: text.slice(cursor, f.start), findingIndex: null, verdict: null });
    pieces.push({ text: text.slice(f.start, f.end), findingIndex: f.index, verdict: f.verdict });
    cursor = f.end;
  }
  if (cursor < text.length || pieces.length === 0) {
    pieces.push({ text: text.slice(cursor), findingIndex: null, verdict: null });
  }
  return pieces;
}
