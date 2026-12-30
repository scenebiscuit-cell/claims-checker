// The rules engine: JUDGES the fields the parser produced, using the rulebook.
// It never reads the raw pasted text, only parser fields (segments, disclaimer,
// doses, and so on). Every keyword, verdict and source comes from rules.json.

const SEVERITY = { hold: 2, review: 1 };

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// "Alzheimer's" should also match "Alzheimer’s" (curly apostrophe), and
// "high blood pressure" should match across any spacing.
function termToRegExpSource(term) {
  return escapeRegExp(term).replace(/'/g, "['’]").replace(/ /g, '\\s+');
}

function termsRegExp(terms) {
  const sorted = [...terms].sort((a, b) => b.length - a.length).map(termToRegExpSource);
  return new RegExp(`(?<![\\p{L}\\p{N}'’-])(?:${sorted.join('|')})(?![\\p{L}\\p{N}-])`, 'giu');
}

function matchesInSegment(segment, regexes) {
  const found = [];
  for (const re of regexes) {
    re.lastIndex = 0;
    for (const m of segment.text.matchAll(re)) {
      found.push({ start: segment.start + m.index, end: segment.start + m.index + m[0].length, phrase: m[0] });
    }
  }
  return found;
}

function isInsideIgnoredPhrase(match, segment, ignoreWithin) {
  if (!ignoreWithin || !ignoreWithin.length) return false;
  const re = termsRegExp(ignoreWithin);
  for (const m of segment.text.matchAll(re)) {
    const start = segment.start + m.index;
    const end = start + m[0].length;
    if (match.start >= start && match.end <= end) return true;
  }
  return false;
}

function fieldPresent(parsed, field) {
  const value = parsed[field];
  if (Array.isArray(value)) return value.length > 0;
  return Boolean(value && value.present);
}

function resolveSources(ids, rulebook) {
  return ids.map(id => ({ id, ...rulebook.sources[id] }));
}

function makeFinding(rule, matcher, rulebook, match) {
  const phrase = match ? match.phrase : null;
  return {
    ruleId: rule.id,
    ruleNumber: rule.number,
    ruleName: rule.name,
    ruleStatus: rule.status,
    matcherId: matcher.id,
    verdict: matcher.verdict,
    title: phrase === null ? matcher.title : matcher.title.replace('{phrase}', phrase),
    explanation: matcher.explanation,
    phrase,
    start: match ? match.start : null,
    end: match ? match.end : null,
    sources: resolveSources(rule.sources, rulebook),
  };
}

// A matcher can name a shared word list (like "benefitWords") instead of
// listing the words itself, so two rules can't drift apart.
function resolveTerms(terms, rulebook) {
  return typeof terms === 'string' ? rulebook.termLists[terms] : terms;
}

function runRule(rule, parsed, rulebook) {
  const claims = parsed.segments.filter(s => s.kind === 'claim');
  const findings = [];
  // Which matchers hit in which segment, so a later matcher can step aside.
  const hitsBySegment = new Map(claims.map(s => [s, new Set()]));

  for (const matcher of rule.matchers) {
    if (matcher.type === 'missing') {
      const allMissing = matcher.fields.every(f => !fieldPresent(parsed, f));
      const onlyIf = resolveTerms(matcher.onlyIfAnyTerms, rulebook);
      const needsTerms = onlyIf && onlyIf.length;
      const termsFound = !needsTerms ||
        claims.some(s => matchesInSegment(s, [termsRegExp(onlyIf)]).length > 0);
      if (allMissing && termsFound) findings.push(makeFinding(rule, matcher, rulebook, null));
      continue;
    }

    // "unlinked" (rule 7): the disclaimer starts with a symbol, so every claim
    // sentence with a benefit word should carry that symbol too. One finding
    // per sentence, on its first benefit word. Lines with no end punctuation,
    // like a product name or heading, aren't treated as claims.
    if (matcher.type === 'unlinked') {
      const symbol = parsed.disclaimer && parsed.disclaimer.symbol;
      if (!symbol) continue;
      const words = termsRegExp(resolveTerms(matcher.terms, rulebook));
      for (const segment of claims) {
        if (segment.text.includes(symbol)) continue;
        if (!/[.!?]\P{L}*$/u.test(segment.text)) continue;
        const [first] = matchesInSegment(segment, [words]);
        if (first) findings.push(makeFinding(rule, matcher, rulebook, first));
      }
      continue;
    }

    // "amountMismatch" (rule 10): an amount in the description for an
    // ingredient the panel also lists, where no panel amount matches it.
    // Amounts are only compared within the same unit (mass with mass, IU with IU).
    if (matcher.type === 'amountMismatch') {
      const amounts = parsed.amounts || [];
      const same = (a, b) => a.unit === 'mass'
        ? Math.abs(a.milligrams - b.milligrams) < 1e-6
        : a.value === b.value;
      for (const amount of amounts.filter(a => !a.inPanel)) {
        const listed = amounts.filter(p => p.inPanel && p.ingredientId === amount.ingredientId && p.unit === amount.unit);
        if (listed.length && !listed.some(p => same(amount, p))) {
          findings.push(makeFinding(rule, matcher, rulebook, { start: amount.start, end: amount.end, phrase: amount.text }));
        }
      }
      continue;
    }

    if (matcher.unlessFieldPresent && fieldPresent(parsed, matcher.unlessFieldPresent)) continue;

    const regexes = matcher.type === 'terms'
      ? [termsRegExp(resolveTerms(matcher.terms, rulebook))]
      : matcher.patterns.map(p => new RegExp(p, 'giu'));

    for (const segment of claims) {
      const skipFor = matcher.skipIfSegmentMatches || [];
      if (skipFor.some(id => hitsBySegment.get(segment).has(id))) continue;
      for (const match of matchesInSegment(segment, regexes)) {
        if (isInsideIgnoredPhrase(match, segment, matcher.ignoreWithin)) continue;
        hitsBySegment.get(segment).add(matcher.id);
        findings.push(makeFinding(rule, matcher, rulebook, match));
      }
    }
  }
  return findings;
}

// When two findings cover the same words, keep one: the more serious verdict,
// then the longer phrase, then the lower rule number.
function removeOverlaps(findings) {
  const placed = findings.filter(f => f.start !== null);
  const unplaced = findings.filter(f => f.start === null);
  placed.sort((a, b) =>
    SEVERITY[b.verdict] - SEVERITY[a.verdict] ||
    (b.end - b.start) - (a.end - a.start) ||
    a.ruleNumber - b.ruleNumber);
  const kept = [];
  for (const f of placed) {
    if (!kept.some(k => f.start < k.end && k.start < f.end)) kept.push(f);
  }
  kept.sort((a, b) => a.start - b.start || a.ruleNumber - b.ruleNumber);
  unplaced.sort((a, b) => a.ruleNumber - b.ruleNumber);
  return [...kept, ...unplaced];
}

// "The research:" links: the research sources of any ingredient named in the
// same sentence as the finding.
function attachResearch(findings, parsed, rulebook) {
  const mentions = parsed.ingredients || [];
  const byId = new Map((rulebook.ingredients || []).map(i => [i.id, i]));
  for (const finding of findings) {
    finding.research = [];
    if (finding.start === null) continue;
    const segment = parsed.segments.find(s => finding.start >= s.start && finding.start < s.end);
    if (!segment) continue;
    const ids = new Set(mentions.filter(m => m.start >= segment.start && m.end <= segment.end).map(m => m.id));
    for (const id of ids) {
      const ingredient = byId.get(id);
      if (ingredient) finding.research.push(...ingredient.research);
    }
  }
  return findings;
}

export function evaluate(parsed, rulebook) {
  const automated = rulebook.rules.filter(r => r.check !== 'manual');
  const findings = attachResearch(
    removeOverlaps(automated.flatMap(rule => runRule(rule, parsed, rulebook))),
    parsed, rulebook);

  const counts = {
    hold: findings.filter(f => f.verdict === 'hold').length,
    review: findings.filter(f => f.verdict === 'review').length,
  };
  const verdict = counts.hold ? 'hold' : counts.review ? 'review' : 'clear';

  const manualChecks = rulebook.rules
    .filter(r => r.check !== 'automated')
    .map(r => ({ number: r.number, name: r.name, prompt: r.manualPrompt, sources: resolveSources(r.sources, rulebook) }));

  return { verdict, counts, findings, manualChecks };
}
