# Source check log

**Checked:** December 12, 2026, by Claude (Claude Code), for Nick Lax.

**How:** each link was opened and its text was searched for the passage the rule depends on. FDA and eCFR pages were fetched from the command line. The FTC site refuses command-line requests (even its home page returns an error), so FTC pages were opened in a real browser instead.

This is a check that each page says what the rule claims. It is not a legal review.

## Sources Nick provided

| Source | Loads? | Supports the rule? | Used for |
|--------|--------|--------------------|----------|
| [FDA: Structure/Function Claims](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/structurefunction-claims) (page dated 03/28/2024) | Yes | Yes. It says structure/function claims are not pre-approved by FDA. The maker must have substantiation, must notify FDA within 30 days, and the label must carry the disclaimer. It also says only a drug can claim to treat, cure or prevent disease. | 1, 4, 8 |
| [21 CFR 101.93](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-F/section-101.93) (eCFR, up to date as of 12/10/2026) | Yes | Yes. (b)–(c) give the disclaimer and its exact wording. (d) says it must be next to the claim or linked by a symbol such as an asterisk. (g) defines disease claims and names hypertension as an example. | 1, 2, 3, 4, 7 |
| [FTC Health Products Compliance Guidance (PDF)](https://www.ftc.gov/system/files/ftc_gov/pdf/Health-Products-Compliance-Guidance.pdf) | Yes (a 648 KB PDF, last changed December 2022) | Yes, read through the FTC's web version of the same guidance (next row). | 5, 6, 8, 10, 11 |
| [FDA: Registration & Listing of Cosmetic Product Facilities and Products](https://www.fda.gov/cosmetics/registration-listing-cosmetic-product-facilities-and-products) (page dated 11/30/2026) | Yes | Yes. It says registration "is neither a cosmetic approval program nor a promotional tool", and that a registration number "does not indicate FDA approval of the facility or its cosmetic products." | 5 |

## Sources added in M0

| Source | Loads? | Supports the rule? | Used for |
|--------|--------|--------------------|----------|
| [FTC Health Products Compliance Guidance (web page)](https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance) (December 2022) | Yes (in a browser) | Yes. III.D.1: marketers "must have at least the level of support that they claim to have". Examples 18 and 35 cover "clinically tested" and "clinically proven". III.E.1: testimonials can't make claims the advertiser couldn't back up directly. III.E.4: don't mischaracterize FDA approval. III.E.3: the DSHEA disclaimer is required on labels, not in other advertising. | 5, 6, 8, 10, 11 |
| [FDA: Small Entity Compliance Guide on Structure/Function Claims](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/small-entity-compliance-guide-structurefunction-claims) (page dated 11/10/2017) | Yes | Yes for rule 2: "reduces cholesterol" is an implied disease claim. Partly for rule 3: "antidepressants" and "severe depression" are disease claims, while "mild mood changes" with the menstrual cycle can be allowed. | 2, 3 |
| [FDA 101: Dietary Supplements](https://www.fda.gov/consumers/consumer-updates/fda-101-dietary-supplements) (page dated 06/02/2022) | Yes | Yes. It says FDA does not have the authority to approve dietary supplements for safety and effectiveness, or to approve their labeling, before they are sold. | 5 |
| [FDA: Questions and Answers on Dietary Supplements](https://www.fda.gov/food/information-consumers-using-dietary-supplements/questions-and-answers-dietary-supplements) (page dated 08/27/2026) | Yes | Yes. "FDA does not have the authority to approve dietary supplements before they are marketed." | 5 |
| [16 CFR 255.2: Consumer endorsements](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255/section-255.2) (FTC Endorsement Guides) | Yes | Yes. An advertiser must back up claims made through consumer endorsements "in the same manner the advertiser would be required to do if it had made the representation directly." | 11 |
| [16 CFR 255.5: Disclosure of material connections](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255/section-255.5) (FTC Endorsement Guides) | Yes | Yes. Connections such as payment or free or discounted products "must be disclosed clearly and conspicuously". | 12 |
| [21 CFR 101.36: Nutrition labeling of dietary supplements](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-C/section-101.36) | Yes | Partly. It requires the Supplement Facts panel with amounts on the **label**. It does not say a web listing must show it. | 9, 10 |

## Ingredient sources (added in M2; more added December 14, 2026)

| Source | Loads? | Supports the card? | Used for |
|--------|--------|--------------------|----------|
| [NCCIH: Ashwagandha](https://www.nccih.nih.gov/health/ashwagandha) (NIH, last updated March 2023; checked 2026-12-12) | Yes | Yes. It gives the common names (ashwagandha, Indian ginseng) and the Latin name (*Withania somnifera*). It describes the plant as an evergreen shrub used in traditional Ayurvedic medicine, and says supplements typically contain root or leaf extracts. | Ashwagandha card and "The research:" links |
| NIH Office of Dietary Supplements ashwagandha fact sheet | **Didn't load** from the command line on 2026-12-12 | Not checked | Not cited |
| [NCCIH: Melatonin: What You Need To Know](https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know) (NIH, last updated May 2024; checked 2026-12-14) | Yes | Yes. It says a hormone the brain makes in response to darkness that helps time the body's 24-hour clock and sleep, and that most supplements are made synthetically. | Melatonin card |
| [NCCIH: Valerian](https://www.nccih.nih.gov/health/valerian) (NIH, last updated May 2025; checked 2026-12-14) | Yes | Yes. It says a plant native to Europe and Asia whose roots and rhizomes are used; Latin name *Valeriana officinalis*; other name garden heliotrope. | Valerian card |
| [NCCIH: Chamomile](https://www.nccih.nih.gov/health/chamomile) (NIH, last updated November 2024; checked 2026-12-14) | Yes | Yes. It says two types, German and Roman; used since ancient times; Latin names *Matricaria recutita*, *Matricaria chamomilla*. | Chamomile card |
| [NCCIH: Lavender](https://www.nccih.nih.gov/health/lavender) (NIH, last updated February 2025; checked 2026-12-14) | Yes | Yes. It says an aromatic evergreen plant from the Mediterranean, used in bath products and perfumes and promoted as a supplement; *Lavandula angustifolia*; English lavender, common lavender. | Lavender card |
| [NCCIH: Asian Ginseng](https://www.nccih.nih.gov/health/asian-ginseng) (NIH, last updated February 2025; checked 2026-12-14) | Yes | Yes. It says native to Korea, northeastern China and far-eastern Siberia; the root is the part most used; one of several types of ginseng; other names Chinese, Korean, red and white ginseng; *Panax ginseng*. | Asian ginseng card |
| [NCCIH: Turmeric](https://www.nccih.nih.gov/health/turmeric) (NIH, last updated April 2025; checked 2026-12-14) | Yes | Yes. It says a plant in the ginger family whose rhizome is used; curcumin is a major component; other name Indian saffron; *Curcuma longa*. | Turmeric card |
| [NCCIH: Ginger](https://www.nccih.nih.gov/health/ginger) (NIH, last updated February 2025; checked 2026-12-14) | Yes | Yes. It says native to the warm parts of Asia; the rhizome is used in food and for health purposes; *Zingiber officinale*. | Ginger card |
| [NCCIH: Green Tea](https://www.nccih.nih.gov/health/green-tea) (NIH, last updated February 2025; checked 2026-12-14) | Yes | Yes. It says leaves of *Camellia sinensis* that are steamed, pan fried and dried, not fermented; extracts are sold as supplements. | Green tea card |
| [NCCIH: Omega-3 Supplements: What You Need To Know](https://www.nccih.nih.gov/health/omega3-supplements-what-you-need-to-know) (NIH, last updated November 2024; checked 2026-12-14) | Yes | Yes. It says a kind of fat in foods and the body, sold as supplements; also called n-3s; found in fish oil supplements. | Omega-3s card |
| [NCCIH: Probiotics: Usefulness and Safety](https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety) (NIH, last updated August 2019; checked 2026-12-14) | Yes | Yes. It says live microorganisms intended to have health benefits when eaten or applied to the body; in yogurt, fermented foods and supplements. The old address (probiotics-what-you-need-to-know) now redirects here. | Probiotics card |
| [NCCIH: Elderberry](https://www.nccih.nih.gov/health/elderberry) (NIH, last updated November 2024; checked 2026-12-14) | Yes | Yes. It says the dark purple berry of the European or black elder tree; *Sambucus nigra*. The old address (european-elder) now redirects here. | Elderberry card |
| [NCCIH: Echinacea](https://www.nccih.nih.gov/health/echinacea) (NIH, last updated November 2024; checked 2026-12-14) | Yes | Yes. It says related to sunflowers, daisies and ragweed; native east of the Rocky Mountains; purple coneflower; *Echinacea purpurea*. | Echinacea card |
| [NCCIH: Ginkgo](https://www.nccih.nih.gov/health/ginkgo) (NIH, last updated February 2025; checked 2026-12-14) | Yes | Yes. It says an ancient tree called a living fossil; leaf extract is the most common form; maidenhair tree; *Ginkgo biloba*. | Ginkgo card |
| [NCCIH: Saw Palmetto](https://www.nccih.nih.gov/health/saw-palmetto) (NIH, last updated April 2025; checked 2026-12-14) | Yes | Yes. It says a small tree native to the West Indies and the southeast coast of North America; the berries are used; *Serenoa repens*. | Saw palmetto card |
| [NCCIH: St. John’s Wort](https://www.nccih.nih.gov/health/st-johns-wort) (NIH, last updated May 2025; checked 2026-12-14) | Yes | Yes. It says a plant with yellow flowers used in Greek, Islamic and Chinese traditional medicine; hypericum, Klamath weed, goatweed; *Hypericum perforatum*. | St. John’s wort card |

**To do: vitamin and mineral cards** (magnesium, vitamin D, zinc and others). Their source would be the NIH Office of Dietary Supplements fact sheets, but that site was down on 2026-12-14: the command line got 403, and the browser got Cloudflare error 525 at 08:13 and again at 08:19 UTC. Nothing is cited until the pages load and are read.

The cards describe what each ingredient is. They never say whether it works, how much to take, or how it mixes with medicines, even where the NIH page covers those things. That's what the research link is for.

## Rules still not fully verified

No rule is fully **UNVERIFIED**: every rule has at least one official source. Rules 5, 11 and 12 now have their own sources (see above).

These rules were only **partly** supported when checked. Nick decided each one on December 12, 2026:

| Rule | What's missing | Decision (December 12, 2026) |
|------|----------------|------------------------------|
| 3. Brain-chemistry claims | No official page says "raises serotonin" or "boosts dopamine" is a disease claim. The FDA guide only gets close (antidepressants, severe depression). | **Review**, not Hold (architecture rule 4: unclear means Review). Move to Hold only if an official FDA source is found, for example a warning letter. |
| 4. Missing FDA disclaimer | The disclaimer is required on the label and labeling. The FTC says it isn't required in other advertising. Whether a store product page counts as "labeling" is not settled by these sources. | **Review** for all pasted text in M1. The finding says "Required on the product label. This text doesn't include it." A "This is label text" option that raises it to Hold may come later. |
| 9. No dose shown | 21 CFR 101.36 requires Supplement Facts on the label, not on a web page. | Keep **Review** and word the finding as "the page doesn't show", not "the seller broke a rule". |
| 10. Dose mismatch | Same as rule 9. A mismatch is likely misleading, but no source names this exact case. | Keep **Review** (manual check). |

## Gaps to look at later

- **FDA warning letters about serotonin or dopamine claims.** Searched December 14, 2026. Two letters load and quote serotonin claims as evidence that a product is a drug: [Mountain Peak Nutritionals, February 18, 2021](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/mountain-peak-nutritionals-612219-02182021) ("increases serotonin levels, which plays a significant role in treating depression") and [FDC Nutrition, February 18, 2021](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/fdc-nutrition-inc-612264-02182021) ("Reduce Anxiety by Affecting Serotonin"). Both tie serotonin to a disease word (depression, anxiety), and rule 1 already gives those words a Hold. Neither says serotonin wording **alone** is a disease claim, so rule 3 stays Review. Both letters are now listed on rule 3 findings, labeled "FDA example:" rather than "The rule:". No letter about dopamine claims was found.
- **"FDA-approved facility" for supplement makers.** The cosmetics page covers cosmetic facilities. No FDA page was found yet that says the same for supplement or food facility registration. The FTC guidance (III.E.4) covers misstating FDA approval in general.
- **The FTC rule on consumer reviews and testimonials (16 CFR Part 465)** loads and covers buying reviews and insider reviews. Only its section titles were checked, so it is not cited yet. It may help rule 12 later.
