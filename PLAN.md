# PLAN.md: roadmap and decisions

## Roadmap

| Milestone | What                                                                                     | Status          |
|-----------|------------------------------------------------------------------------------------------|-----------------|
| **M0**    | Project docs: `CLAUDE.md`, `DESIGN.md`, `PLAN.md`, `docs/RULES.md`, `docs/VERIFY.md`, `README.md` | **In progress** |
| M1        | Paste-in web checker with rules 1 to 6 and 9, a source link on every finding, automated tests | Not started     |
| M2        | Ingredient cards and tooltips, starting with ashwagandha                                 | Not started     |
| M3        | "How FDA regulates supplements" page, "Compare elsewhere" links, audit offer             | Not started     |
| M4        | Upwork listing                                                                           | Not started     |
| M5        | Browser extension reading the same rules file                                            | Not started     |
| Later     | Product lookup through the NIH supplement label database, if its API checks out         | Idea            |

Rules 7, 8, 10, 11 and 12 are manual checks. They are recorded in `docs/RULES.md`, but automating them is not part of M1.

## Pricing

- The site and the extension launch free.
- A paid tier comes only after usage shows what people return for.
- A Hold verdict is never hidden behind a paywall.

## Decisions log

### December 12, 2026

- **Project set up (M0).** Docs only, no app code.
- **Stack:** plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, free tools only, hosted on GitHub Pages.
- **No license file.** The project is never described as open source.
- **Architecture:** a parser turns text into fields, and a rules engine turns fields plus the rulebook into findings. Rules live as data in one file shared by the site and the future extension. Only one file touches the DOM.
- **Verdicts:** Hold, Review and Clear, with the wording in `CLAUDE.md`. When a rule is unclear, the verdict is Review, not Hold.
- **Sources:** every rule has an official FDA, FTC or eCFR source and a verified date. Rules without a source are marked UNVERIFIED.
- **Scope limits:** wording only, never whether a product works, never "scam". No scraping, no copied review text, no medication-interaction checks. Not legal or medical advice.
- **M1 scope:** keyword matching for rules 1 to 6 and 9. Rules 7, 8, 10, 11 and 12 stay manual.
- **Pricing:** launch free. Hold is never paywalled.
- **Credit:** "Created by Nick Lax."
- **Design:** Supplement Facts label style (see `DESIGN.md`). "Claims Facts" is a placeholder name.
- **Sources found for rules 5, 11 and 12** (see `docs/VERIFY.md`): FDA's "FDA 101: Dietary Supplements" and FDA's Q&A page for rule 5, and the FTC Endorsement Guides (16 CFR 255.2 and 255.5) for rules 11 and 12.

### Open questions for Nick (raised December 12, 2026)

These came up while checking sources. Each one needs Nick's decision before M1 builds the rule. Details are in `docs/VERIFY.md`.

1. **Rule 3 (brain chemistry):** no official page says "raises serotonin" is a disease claim. FDA's guidance only gets close: "antidepressant" and "severe depression" are disease claims, while "mild mood changes" can be allowed. Should rule 3 be Review instead of Hold?
2. **Rule 4 (missing FDA disclaimer):** 21 CFR 101.93 requires the disclaimer on the product *label and labeling*. The FTC guidance says it isn't required in other advertising. A product web page may or may not count as labeling. Should rule 4 be Hold only for label text, and Review for web page text?
3. **Rules 9 and 10 (dose):** 21 CFR 101.36 requires a Supplement Facts panel on the *label*. No official page found says a web listing must show it. Keep both as Review (no change to the verdict), but the source only partly supports the rule.
4. **Rules file format:** to decide in M1. JSON is the likely choice because both the site and an extension can read it with no extra tools.
