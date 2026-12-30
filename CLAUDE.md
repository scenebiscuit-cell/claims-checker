# CLAUDE.md: instructions for working on this project

Read this file, `DESIGN.md`, `PLAN.md` and `docs/RULES.md` before you change anything.

## What this project is

A website that checks the marketing claims on supplement and wellness product pages against FDA and FTC rules. A person pastes product text. The tool marks flagged phrases in place and gives a verdict of **Clear**, **Review** or **Hold**, with a source link on every finding.

- It reports on **wording only**. It never says whether a product works, and never calls a product a scam.
- It is **not legal or medical advice**. Say so on every page that shows results.
- Two audiences: shoppers, and sellers checking their own listings.
- A browser extension that reuses the same rules comes later (M5).
- The site links to Nick's fixed-price manual audit offer on Upwork (M3).

## Who you are working with

Nick Lax is a beginner programmer. He is strong in HTML and CSS, knows some JavaScript, and uses Git and the terminal.

- Explain each new concept in one or two plain sentences before you use it.
- Work in one small, testable step at a time. End every step with **"How to check it worked."**
- He uses Windows with PowerShell. Start every command block you give him with:
  ```powershell
  cd C:\Projects\claims-checker
  ```
- Do the work on a new branch based on current `main` and open a pull request. **Never push to `main`.** Merge only when Nick says "merge".
- Do one milestone at a time (see `PLAN.md`). Don't start the next milestone until Nick asks for it.

## Tools and hosting

- Free tools only.
- No build step and no dependencies: plain HTML, CSS and vanilla JavaScript, hosted on GitHub Pages.
- No license file. Never call the project "open source".
- Credit line: "Created by Nick Lax."

## Data and privacy

- Never commit secrets (keys, tokens, passwords).
- Never commit real client data. All test fixtures are **fictional products** with made-up names.
- No scraping of store pages. No copied review text. No medication-interaction checks.

## Architecture rules

1. **Reading and judging stay separate.** A *parser* turns pasted text into fields (claims, disclaimer, doses, reviews and so on). A *rules engine* turns those fields plus the rulebook into findings. The parser never decides a verdict, and the rules engine never reads raw page text.
2. **Rules live as data in one file** that both the website and the future extension read. Don't hard-code rule wording, keywords or source links in JavaScript logic.
3. **Every rule needs an official source link and a "verified" date.** If you can't find an official source (an FDA, FTC or eCFR page), mark the rule `UNVERIFIED` and list it for Nick in `docs/VERIFY.md`. **Never invent a citation.** Confirm a link loads and supports the rule before citing it.
4. **When a rule is unclear, return Review, not Hold.**
5. **Every finding shows its source.**
6. **Only one file touches the DOM.** Every other script stays pure: data in, data out, so it can be tested without a browser.
7. **Don't weaken tests to make them pass.** If a test fails, fix the code or ask Nick. Never loosen the expected result.
8. No scraping of store pages. No copied review text. No medication-interaction checks.
9. **The extension keeps copies of the shared files.** After changing `shared/`, `js/app.js` or `css/style.css`, run `tools/sync-extension.ps1`. A test fails if a copy is out of date. The extension never reads web pages: no host permissions, no content scripts.

## Verdict wording (use exactly this on the site)

- **Hold:** The wording itself breaks a rule. The FDA or FTC could send the seller a warning letter or make them remove the claim. It does not mean the product is unsafe, or that anyone has taken action.
- **Review:** The wording is allowed only if the seller can back it up, or something required is missing. It may be fine. The page just doesn't give you enough to tell.
- **Clear:** Nothing matched a rule we check. That is not a promise the product works.

Never write "regulator" without naming who (FDA or FTC) and what they can do.

## Where things are written down

- `DESIGN.md`: the look of the site. This project has its own style; don't reuse Nick's other sites' styles.
- `PLAN.md`: the roadmap and the decisions log. Add a dated entry when a decision is made.
- `docs/RULES.md`: the 12 rules, their sources and verified dates.
- `docs/VERIFY.md`: what was checked for each source link, and which rules are not fully verified yet.
