# PLAN.md: roadmap and decisions

## Roadmap

| Milestone | What                                                                                     | Status          |
|-----------|------------------------------------------------------------------------------------------|-----------------|
| M0        | Project docs: `CLAUDE.md`, `DESIGN.md`, `PLAN.md`, `docs/RULES.md`, `docs/VERIFY.md`, `README.md` | Done (pull request 1) |
| M1        | Paste-in web checker with rules 1 to 6 and 9, a source link on every finding, automated tests | Built (pull request 2) |
| M2        | Ingredient cards and tooltips, starting with ashwagandha                                 | Built (pull request 3; more cards in 7 and 11, safety notes in 12) |
| M3        | "How FDA regulates supplements" page, "Compare elsewhere" links, audit offer             | Built (pull request 4; audit link waits for M4) |
| M4        | Upwork listing                                                                           | Draft written (`docs/UPWORK-LISTING.md`, pull request 5); Nick posts it |
| M5        | Browser extension reading the same rules file                                            | Built (pull request 6; tried in Chrome on December 30, 2026) |
| Later     | Product lookup through the NIH supplement label database, if its API checks out         | Researched: the API checks out; needs Nick's decisions (`docs/IDEA-LABEL-LOOKUP.md`) |

Rules 8 and 11 are manual checks. Rules 7, 10 and 12 are partly automated (December 14, 2026) and are still listed under "Also check by hand". Details are in `docs/RULES.md`.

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

- **Rule 3 (brain chemistry) is Review, not Hold.** No official page says "raises serotonin" or "boosts dopamine" is a disease claim. FDA's guidance only gets close: "antidepressant" and "severe depression" are disease claims, while "mild mood changes" can be allowed. Unclear means Review. Move it to Hold only if an official FDA source is found, such as a warning letter (to-do in `docs/VERIFY.md`).
- **Rule 4 (missing FDA disclaimer) is Review for all pasted text in M1.** 21 CFR 101.93 requires the disclaimer on the product label, but the FTC says it isn't required in other advertising, and the tool can't tell label text from web copy. The finding says "Required on the product label. This text doesn't include it." Idea for later: a "This is label text" option that raises it to Hold, if sellers often paste label text.

### Open questions for Nick (raised December 12, 2026)

Details are in `docs/VERIFY.md`.

1. **Rules 9 and 10 (dose):** 21 CFR 101.36 requires a Supplement Facts panel on the *label*. No official page found says a web listing must show it. Keep both as Review (no change to the verdict), but the source only partly supports the rule.

### December 12, 2026 (M1 build)

Nick asked for M1 to M5 to be built in one go and reviewed at the end. These were decided while building M1; each can be changed.

- **Rules file:** `shared/rules.json`. It holds every rule, keyword, pattern, verdict, explanation and source. The site and the extension both read it.
- **Code layout:** `shared/parser.js` reads text into fields, `shared/engine.js` judges the fields, `shared/marks.js` splits text into marked pieces, and `js/app.js` is the only file that touches the page. A test fails if any other script touches the page.
- **Tests:** Node's built-in test runner (`node --test`). Node is only needed to run the tests; the site itself has no dependencies.
- **Rule 1 split into three parts.** Disease names (like arthritis) and drug-class words (like antibiotic, from FDA's compliance guide) are Hold. "Cure", "treat", "heal" or "prevent" with *no* disease named in the same sentence is Review, because FDA says context decides, and phrases like "treat yourself" or "prevents clumping" are harmless. Nick confirmed this on December 12, 2026.
- **Overlaps:** when two rules flag the same words, the page shows one finding: the more serious verdict, then the longer phrase.
- **Fonts** load from Google Fonts (free). This means visitors' browsers contact Google to fetch the fonts. Self-hosting the font files would avoid that. Nick chose to keep Google Fonts on December 13, 2026.
- **Pasted text never leaves the browser.** The page only downloads the rules file.

### December 12, 2026 (M2 build)

- **Ingredient data** lives in `shared/rules.json` under `ingredients`, so the site and the extension still read one file.
- **Ashwagandha card** cites the NIH National Center for Complementary and Integrative Health (NCCIH) page. The NIH Office of Dietary Supplements fact sheet didn't load during the check, so it isn't cited.
- **Cards describe the ingredient, not whether it works.** One plain sentence, other names, and a research link. No safety, dose or medication-interaction advice.
- **"The research:" links** appear on a finding when the same sentence names a recognized ingredient.
- **Cards open** on tap or click, keyboard focus and hover. Escape closes them. The tap area is about 44px tall without changing the line spacing.

### December 12, 2026 (M3 build)

- **"How FDA regulates supplements"** (`how-fda-regulates.html`): five short sections, each with its official source (FDA 101, FDA Q&A, FDA structure/function page, 21 CFR 101.93, FDA compliance guide, FTC guidance, 16 CFR 255.5). Plain language, no new claims beyond what those pages say.
- **"Compare elsewhere"** was read as: free government sites where a shopper can look up a specific product or company. NIH Dietary Supplement Label Database, FDA warning letters, FDA recalls, and the FTC's report-fraud site. They appear in the results panel and on the FDA page. Nick confirmed this on December 13, 2026.
- **Audit offer:** a "For sellers" section on the FDA page and a footer link on the checker. It says "Coming soon" with no link, because the Upwork listing doesn't exist yet. A test marked "to do" reminds us to add the link after M4.
- **Page tests** check that every page says "Not legal or medical advice." and "Created by Nick Lax.", never says "regulator", "scam" or "open source", only links to official sites, and that the checker's verdict wording matches `CLAUDE.md` exactly.

### December 12, 2026 (M4 draft)

- **Upwork listing** drafted in `docs/UPWORK-LISTING.md`: title, description, deliverables, what's checked, what it is not, three tiers, buyer requirements and FAQ. Prices and delivery times are blanks for Nick. Claude does not post it.
- The listing uses the same verdict wording as the site, says "not legal advice" and "not a guarantee", and never promises compliance.

### December 12, 2026 (M5 build)

- **Chrome and Edge extension** (Manifest V3) in `extension/`. It adds a right-click item, "Check wording with Claims Facts", for selected text, and a toolbar button that opens an empty checker.
- **No page reading.** The extension has no access to websites and no content scripts. Chrome hands it only the text the person selected. This keeps the "no scraping" rule.
- **Same rules and code.** Chrome can only load files inside the extension folder, so `tools/sync-extension.ps1` copies `shared/` files, `js/app.js` and `css/style.css` into `extension/`. A test fails if any copy is out of date.
- **No web fonts in the extension.** It uses the fallback fonts (Arial Black and Arial), so the extension never contacts Google.
- **Not yet tried in real Chrome** (done on December 30, 2026, see below). The tests and the local preview check the code and the page, but loading the extension and using the right-click menu has to be done by Nick (steps in the README).
- **Firefox** isn't supported yet. It needs a small manifest change.
- **No icons yet.** Chrome shows a default letter icon until icons are added. (Icons added December 14, 2026.)

### December 12, 2026 (accessibility check)

- **Lighthouse** (Google's automated audit) scored 100 for accessibility on the checker (before and after a check, phone and desktop) and on the FDA page. It only catches part of WCAG 2.2 AA.
- **Checked by hand:** keyboard use of the ingredient card (Tab opens it, Tab reaches its link, Escape closes it), every button and link outside a sentence is at least 44px tall, text contrast (black on highlighter is about 11.6:1), and no sideways scrolling at 320px wide (WCAG 1.4.10 Reflow).
- **Not checked yet:** a real screen reader (NVDA on Windows is free) and the right-click flow in real Chrome.
- Added a small site icon (`favicon.svg`) so browsers stop logging a missing-file error.

### December 12, 2026 (Nick's review)

- **Rule 1 confirmed:** "cure", "treat", "heal" or "prevent" with no disease named in the sentence stays Review. Disease names and drug-class words stay Hold. No code change.

### December 13, 2026 (Nick's review)

- **Fonts confirmed:** the site keeps loading Archivo and Archivo Black from Google Fonts. No self-hosting. The extension still uses fallback fonts and never contacts Google.
- **"Compare elsewhere" confirmed as is:** plain links to each site's own search page. No links pre-filled with the product or brand name, so pasted text never leaves the browser.

### December 14, 2026 (more ingredient cards)

Nick asked for as much of the rest as could be built without him, for review in the morning.

- **15 more ingredient cards:** melatonin, valerian, chamomile, lavender, Asian ginseng, turmeric, ginger, green tea, omega-3s, probiotics, elderberry, echinacea, ginkgo, saw palmetto and St. John's wort. Each cites its NIH NCCIH page, checked December 14, 2026 (`docs/VERIFY.md`).
- **Bare "ginseng" isn't matched.** Several different plants are called ginseng, and "Indian ginseng" is ashwagandha. Only names that point to one plant are used, such as "Korean ginseng" or "Panax ginseng". A test fails if one ingredient's name sits inside another's.
- **"Curcumin" opens the turmeric card**, because NCCIH calls it a major component of turmeric. "Fish oil" opens the omega-3 card.
- **Short titles don't end a sentence.** "St.", "Dr.", "Mr.", "Mrs.", "Ms.", "vs.", "e.g." and "i.e." are listed in the rules file, so "St. John's wort" stays in one sentence. "U.S." is left out on purpose, because it often really does end a sentence ("Made in the U.S.").
- **Bug fixed from M2:** with a mouse, hovering opened a card and the click then closed it. Now the first click keeps it open and a second click closes it.

### December 14, 2026 (polish)

- **Extension icons:** 16, 32, 48 and 128 pixel PNG files in `extension/icons/`, drawn from the same design as the site icon by `tools/make-icons.ps1`. That script uses Windows' built-in drawing library, so nothing is downloaded. A test checks that each file is a real PNG of the right size.
- **README screenshot:** `docs/screenshot.png`, the checker with the fictional Glowmere example.
- **Page not found (`404.html`):** GitHub Pages shows it for any address that doesn't exist. It uses `<base href="/claims-checker/">` so its styles and links work from any folder depth. If the site ever moves to its own domain, that line changes to `href="/"`.
- **Not done:** Firefox support. It needs a second `background` entry in the manifest, and it can't be tested here without Firefox.

### December 14, 2026 (rule 3 sources)

- **Rule 3 stays Review.** Two FDA warning letters (Mountain Peak Nutritionals and FDC Nutrition, both February 18, 2021) cite serotonin claims, but each time tied to depression or anxiety. The checker already gives a Hold to the disease word and a Review to the serotonin wording, which matches how FDA treated those claims. A test uses FDA's own example sentence to keep it that way.
- **Warning letters are shown as "FDA example:"**, not "The rule:", because a letter shows FDA applying a rule to one company rather than being the rule. A source in the rules file can now set its own label.

### December 14, 2026 (rules 7, 10 and 12 partly automated)

Nick asked for everything that can be done without him.

- **New check type, "partly":** the tool catches some cases, and the rule still appears under "Also check by hand". Partly automated rules only ever return Review.
- **Rule 7:** when the disclaimer starts with a symbol like `*`, each sentence with a benefit word should carry that symbol. The benefit words now live in one shared list (`termLists.benefitWords`) used by both rule 4 and rule 7.
- **Rule 10:** the parser pairs each recognized ingredient with the nearest amount in the same sentence or panel line, and notes whether it's inside the Supplement Facts panel. The panel ends at "Other ingredients", "Directions", "Suggested use", "Warning:" or the disclaimer. Grams and micrograms are converted to milligrams; IU is compared only with IU.
- **Rule 12:** flags a seller offering a reward (free product, discount, points, gift card) for reviews.
- **Rule 11 stays manual**, because automating it means deciding whether a disease word in a customer review is Hold (rule 1, today) or Review (rule 11). Decision for Nick.
- The "Also check by hand" note now says some of these rules are partly checked above.

### December 15, 2026 (25 more ingredient cards)

Nick said to keep building.

- **15 herbs** from NCCIH pages and **10 vitamins and minerals** from NIH Office of Dietary Supplements pages, for 41 cards in total.
- **Open decision: safety notes on cards.** Kava is left out until Nick decides. Black cohosh, licorice root and hawthorn have cards, and their NIH pages carry serious warnings too. See `docs/VERIFY.md`.
- **Rule 10 reads mineral and vitamin labels better:** a form note like "(as calcium ascorbate)" no longer counts as an amount of calcium, and "25 mcg (1,000 IU)" is read as one amount in two units.
- **Iron skips everyday phrases** like "pump iron" and "iron-clad", listed as `ignorePhrases` in the rules file.

### December 15, 2026 (safety notes on ingredient cards)

Nick decided: **yes, add safety warnings to the cards.** This replaces the earlier decision that cards carry no safety information. Dose and medication-interaction advice stay out, with one exception below.

- **24 cards** have a one or two sentence "NIH safety note", taken from the NIH page the card links to. The test for adding one: the page reports serious harm (organ damage, poisoning, severe reactions, birth defects or death).
- **Every card** says it is not a full safety list, so a card with no note doesn't read as a promise of safety.
- **Kava** now has a card, for 42 in total.
- **One exception for medicines:** the St. John's wort card says it can weaken the effects of many medicines, including birth control pills. Nick approved this exception. It is one fixed sentence on one card. The tool still does no medication-interaction checks, and a test keeps medicine wording off every other card.
- Safety notes never change the verdict. The verdict is still about wording only.

### December 30, 2026 (disease words in customer reviews)

Nick decided: **keep Hold.** A disease name in a customer review gets the same Hold as anywhere else (rule 1). The tool can't reliably tell a review from the seller's own words, so going easier on reviews could let a real disease claim through. The downside: a page can get a Hold because of something a customer wrote. Rule 11 in `docs/RULES.md` now says this too, and a test keeps it that way.

### December 30, 2026 (final check before merging)

Nick asked to finish the project. Checked on a copy of the site served at `/claims-checker/`, the address path GitHub Pages will use:

- **All four pages** (checker, FDA page, page not found, extension page) load with styles, show "Not legal or medical advice.", and fit at 320, 375, 768 and 1280 pixels wide.
- **Lighthouse** (Google's page checker) scored the checker and the FDA page 100 for accessibility, best practices and SEO.
- **Firefox 162** runs the checker and opens the ingredient cards.
- **The extension in Chrome 159:** it loads, adds its menu item, opens the checker with the selected text and forgets that text afterwards. It asks for no access to websites. The menu click was sent by a script, so a real right-click is still worth one try.
- **All 58 links** on the site and in the rules file open.
- **Fixed:** the "Also check by hand" section had no sign that it opens, so it now shows a plus or minus.
- **Fixed:** the FTC guidance section letters in `docs/RULES.md` and `docs/VERIFY.md` were wrong (III.D and III.E should have been III.B and III.C). The website never showed them.
- **Added `.nojekyll`**, an empty file that tells GitHub Pages to publish the files as they are.

### December 31, 2026 (merged and published)

Nick said to merge, then to publish. All 13 pull requests were merged into `main` in order, and the repository was made public so GitHub Pages could publish it for free.

- **Live address:** <https://scenebiscuit.com/claims-checker/>. GitHub serves it from Nick's own domain because his main GitHub Pages site already uses scenebiscuit.com. The `scenebiscuit-cell.github.io/claims-checker/` address forwards there.
- **The path is still `/claims-checker/`,** so the `<base>` line in `404.html` is right as it is.
- **Secure addresses only:** "Enforce HTTPS" is on, so `http://` addresses forward to `https://`.
- **Checked live:** the published pages, styles, script and rules file match `main`, the example gives Hold (2 Hold, 4 Review), and the FDA page and the page-not-found page load with styles.
- **Still to do:** the Upwork link on the "For sellers" section, and one real right-click try of the extension.
