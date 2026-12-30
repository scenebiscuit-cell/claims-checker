# The rulebook (12 starter rules)

This is the human-readable list. The same rules live as data in [`shared/rules.json`](../shared/rules.json), which the website and the extension both read. If you change a rule, change both, and run the tests.

**Verified** means a source link was opened on that date and its text supports the rule. **Partial** means the source supports the general idea but not every part of the rule. Details for each source are in [`VERIFY.md`](VERIFY.md).

| # | Rule | What it looks for | Verdict | Why | Source link | Verified | Automated or manual |
|---|------|-------------------|---------|-----|-------------|----------|---------------------|
| 1 | Disease words | Condition names (for example cancer, diabetes, arthritis, hypertension) and drug-class words (antidepressant, antibiotic, antiviral). Also "cure", "treat", "heal", "prevent". | Hold for condition names and drug-class words. Review for "cure", "treat", "heal" or "prevent" when the sentence names no disease. | Only drugs can claim to treat disease. FDA says context decides for the verbs alone. | [21 CFR 101.93(g)][cfr10193]; [FDA: Structure/Function Claims][fda-sf]; [FDA: Small Entity Compliance Guide][fda-seg] (drug-class names) | 2026-12-12 | Automated (M1) |
| 2 | Drug-like effects | "lowers blood pressure", "lowers cholesterol", "lowers blood sugar" | Hold | Reads as treating a medical condition. | [FDA: Small Entity Compliance Guide on Structure/Function Claims][fda-seg] ("reduces cholesterol" is an implied disease claim); [21 CFR 101.93(g)][cfr10193] (hypertension named as a disease) | 2026-12-12 | Automated (M1) |
| 3 | Brain-chemistry claims | "raises serotonin", "boosts dopamine" | Review | Implies a mood-disorder effect. FDA warning letters cite serotonin claims as drug claims when they are tied to a disease such as depression or anxiety. No source says the serotonin wording alone is a disease claim, so it stays Review (architecture rule 4). The disease word next to it gets its own Hold from rule 1. | [FDA: Small Entity Compliance Guide on Structure/Function Claims][fda-seg]; [21 CFR 101.93(g)][cfr10193]; FDA examples: [warning letter to Mountain Peak Nutritionals, 2021][wl-mp], [warning letter to FDC Nutrition, 2021][wl-fdc] | Partial, 2026-12-12 | Automated (M1) |
| 4 | Missing FDA disclaimer | Benefit claims with no "not been evaluated by the Food and Drug Administration" notice | Review | The disclaimer is required on the product label with structure/function claims. The tool can't tell label text from web copy, and the FTC says the disclaimer isn't required in other advertising. | [21 CFR 101.93(b)–(c)][cfr10193]; [FDA: Structure/Function Claims][fda-sf]; [FTC Health Products Compliance Guidance, III.C.3][ftc-hpcg] | 2026-12-12 | Automated (M1) |
| 5 | False FDA status | "FDA approved", "FDA-approved facility" | Hold | FDA doesn't approve supplements, and cosmetic facility registration is not FDA approval. | [FDA 101: Dietary Supplements][fda-101]; [FDA: Q&A on Dietary Supplements][fda-qa]; [FDA: Cosmetics Registration & Listing][fda-cos]; [FTC Health Products Compliance Guidance, III.C.4][ftc-hpcg] | 2026-12-12 | Automated (M1) |
| 6 | Unnamed study | "clinically proven", "clinically studied", "clinically shown" with no citation | Review | The seller must hold proof at the level the claim states. | [FTC Health Products Compliance Guidance, III.B.1 (Example 18) and III.B.5 (Example 35)][ftc-hpcg] | 2026-12-12 | Automated (M1) |
| 7 | Claim not tied to disclaimer | A benefit claim with no asterisk or other symbol linking it to the disclaimer | Review | The disclaimer must sit next to the claim or be linked to it by a symbol. | [21 CFR 101.93(d)][cfr10193] | 2026-12-12 | Partly automated: when the disclaimer starts with a symbol (like `*`), each sentence with a benefit word should carry it. Also listed under "check by hand". |
| 8 | Unsupported benefit tag | A tag such as "immune support" with nothing behind it | Review | Structure/function claims need substantiation. | [FDA: Structure/Function Claims][fda-sf]; [FTC Health Products Compliance Guidance][ftc-hpcg] | 2026-12-12 | Manual |
| 9 | No dose shown | No milligram amounts and no Supplement Facts | Review | Shoppers can't compare what's in it. Supplement Facts is required on the label. | [21 CFR 101.36][cfr10136] | Partial, 2026-12-12 | Automated (M1) |
| 10 | Dose mismatch | Copy and Supplement Facts panel give different amounts | Review | One of the two amounts is wrong or misleading. | [21 CFR 101.36][cfr10136]; [FTC Health Products Compliance Guidance][ftc-hpcg] | Partial, 2026-12-12 | Partly automated: compares amounts for ingredients the tool recognizes, in the same unit. Also listed under "check by hand". |
| 11 | Disease outcomes in reviews | Customer reviews or testimonials that name conditions ("cured my arthritis") | Hold for condition names, given by rule 1. | A seller can't make a claim through a testimonial that it couldn't make directly. | [16 CFR 255.2][cfr2552]; [FTC Health Products Compliance Guidance, III.C.1][ftc-hpcg] | 2026-12-12 | Manual |
| 12 | Review disclosure | Incentivized reviews (free product, payment, discounts) not labeled | Review | Material connections between reviewer and seller must be disclosed clearly. | [16 CFR 255.5][cfr2555] | 2026-12-12 | Partly automated: catches the page offering a reward for reviews. It can't tell whether shown reviews disclose a reward. Also listed under "check by hand". |

## Notes on the partly automated rules (December 14, 2026)

- **Rule 7** only runs when the disclaimer starts with a symbol, because that's the only way pasted text shows the link. Lines with no end punctuation, like a product name, are skipped. Customer reviews can be flagged by mistake; the finding says reviews don't need the symbol.
- **Rule 10** only compares ingredients the tool has a card for, and never compares milligrams with IU. Different serving counts (one capsule against two) can cause a finding that's actually fine; the finding says so.
- **Rule 12** looks for the seller offering something (free product, discount, points, gift card) for a review. A reviewer saying "I got this free" is a disclosure, so it isn't flagged.
- **Rule 11 stays manual, and a disease name in a customer review is a Hold.** Rule 1 marks it like any other text. Nick decided this on December 30, 2026, because the tool can't reliably tell a review from the seller's own words. Check by hand for reviews that describe a disease without naming it.

## Notes for M1

- **Don't flag the disclaimer itself.** The required FDA disclaimer contains "diagnose, treat, cure, or prevent any disease". Rule 1 must skip that sentence, or every compliant page gets a Hold.
- **Watch for false matches.** For example, "prevent" in "prevents clumping" or "heal" in a brand name. Test fixtures should include these cases.
- **Rule 2 has an allowed version.** FDA's guide says "maintain cholesterol levels that are already in the normal range" can be a structure/function claim. "Lowers cholesterol" is the disease claim.
- **Rule 3 can move to Hold later.** (Searched December 14, 2026: the FDA warning letters found pair serotonin with a named disease, which rule 1 already Holds. None says the serotonin wording alone is a disease claim, so rule 3 stays Review.) If an official FDA source is found (for example, an FDA warning letter that calls a serotonin or dopamine claim a disease claim), change its verdict in the rules file and record the decision in `PLAN.md`.
- **Rule 4 finding wording:** "Required on the product label. This text doesn't include it." Don't say the seller broke a rule, because pasted web copy may not need the disclaimer.
- All test fixtures use fictional products.

[cfr10193]: https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-F/section-101.93
[cfr10136]: https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-C/section-101.36
[cfr2552]: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255/section-255.2
[cfr2555]: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255/section-255.5
[fda-sf]: https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/structurefunction-claims
[fda-seg]: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/small-entity-compliance-guide-structurefunction-claims
[fda-101]: https://www.fda.gov/consumers/consumer-updates/fda-101-dietary-supplements
[fda-qa]: https://www.fda.gov/food/information-consumers-using-dietary-supplements/questions-and-answers-dietary-supplements
[fda-cos]: https://www.fda.gov/cosmetics/registration-listing-cosmetic-product-facilities-and-products
[ftc-hpcg]: https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance
[wl-mp]: https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/mountain-peak-nutritionals-612219-02182021
[wl-fdc]: https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/fdc-nutrition-inc-612264-02182021
