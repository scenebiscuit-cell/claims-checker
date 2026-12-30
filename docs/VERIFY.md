# Source check log

**Checked:** December 12, 2026, by Claude (Claude Code), for Nick Lax. The links used on the site were opened again on December 30, 2026, and the FTC guidance passages were re-read.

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
| [FTC Health Products Compliance Guidance (web page)](https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance) (December 2022) | Yes (in a browser) | Yes. III.B.1: marketers "must have at least the level of support that they claim to have". Example 18 (III.B.1) and Example 35 (III.B.5) cover "clinically tested" and "clinically proven". III.C.1: testimonials can't make claims the advertiser couldn't back up directly. III.C.4: don't mischaracterize FDA approval. III.C.3: the DSHEA disclaimer is required on labels, not in other advertising. | 5, 6, 8, 10, 11 |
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
| [NCCIH: Milk Thistle](https://www.nccih.nih.gov/health/milk-thistle) (NIH, last updated February 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a tall plant with large purple flowers, native to Europe, whose extract is mainly a mixture of compounds called silymarin. | Milk thistle card |
| [NCCIH: Black Cohosh](https://www.nccih.nih.gov/health/black-cohosh) (NIH, last updated November 2024; checked 2026-12-15) | Yes | Yes. It supports the card: a North American plant in the buttercup family whose root or underground stem is used in herbal products. | Black cohosh card |
| [NCCIH: Rhodiola](https://www.nccih.nih.gov/health/rhodiola) (NIH, last updated April 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a plant that grows in cold regions and at high altitudes in Europe, Asia and North America. | Rhodiola card |
| [NCCIH: Garlic](https://www.nccih.nih.gov/health/garlic) (NIH, last updated February 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a plant grown around the world that has long been used in food and is also sold as a supplement. | Garlic card |
| [NCCIH: Cranberry](https://www.nccih.nih.gov/health/cranberry) (NIH, last updated November 2024; checked 2026-12-15) | Yes | Yes. It supports the card: an evergreen shrub that grows in wet parts of North America and whose fruit is used in food and supplements. | Cranberry card |
| [NCCIH: Fenugreek](https://www.nccih.nih.gov/health/fenugreek) (NIH, last updated February 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a clover-like herb from the Mediterranean region, southern Europe and western Asia whose seeds smell and taste like maple syrup. | Fenugreek card |
| [NCCIH: Peppermint Oil](https://www.nccih.nih.gov/health/peppermint-oil) (NIH, last updated May 2025; checked 2026-12-15) | Yes | Yes. It supports the card: an herb that is a natural cross between water mint and spearmint, with an essential oil taken from its leaves and flowering parts. | Peppermint card |
| [NCCIH: Flaxseed and Flaxseed Oil](https://www.nccih.nih.gov/health/flaxseed-and-flaxseed-oil) (NIH, last updated February 2025; checked 2026-12-15) | Yes | Yes. It supports the card: the seed of the flax plant, sold whole or as an oil that contains an omega-3 fat called alpha-linolenic acid (ALA). | Flaxseed card |
| [NCCIH: Aloe Vera](https://www.nccih.nih.gov/health/aloe-vera) (NIH, last updated February 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a cactus-like plant from hot, dry climates whose leaf gives a gel and a separate outer layer called latex. | Aloe vera card |
| [NCCIH: Hawthorn](https://www.nccih.nih.gov/health/hawthorn) (NIH, last updated April 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a flowering shrub or tree in the rose family that grows in mild climates around the world. | Hawthorn card |
| [NCCIH: Passionflower](https://www.nccih.nih.gov/health/passionflower) (NIH, last updated April 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a climbing vine with white and purple flowers, native to the southeastern United States and Central and South America. | Passionflower card |
| [NCCIH: Licorice Root](https://www.nccih.nih.gov/health/licorice-root) (NIH, last updated April 2025; checked 2026-12-15) | Yes | Yes. It supports the card: the root of an herb grown in Europe, Asia and the Middle East that is also used to flavor candy and other foods. | Licorice root card |
| [NCCIH: Evening Primrose Oil](https://www.nccih.nih.gov/health/evening-primrose-oil) (NIH, last updated November 2024; checked 2026-12-15) | Yes | Yes. It supports the card: the oil from the seeds of a yellow-flowered plant, which contains omega-6 fats including gamma-linolenic acid (GLA). | Evening primrose oil card |
| [NCCIH: Bilberry](https://www.nccih.nih.gov/health/bilberry) (NIH, last updated November 2024; checked 2026-12-15) | Yes | Yes. It supports the card: a bush from northern Europe, the northern United States and Canada with dark berries that look like blueberries. | Bilberry card |
| [NCCIH: Cinnamon](https://www.nccih.nih.gov/health/cinnamon) (NIH, last updated November 2024; checked 2026-12-15) | Yes | Yes. It supports the card: a spice made from the dried bark of several kinds of Cinnamomum trees, with cassia cinnamon the type most often sold in North America. | Cinnamon card |
| [NIH ODS: Magnesium: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Magnesium-Consumer/) (NIH, last updated March 22, 2021; checked 2026-12-15) | Yes | Yes. It supports the card: a mineral the body needs, sold in supplements in forms such as magnesium citrate and magnesium chloride. | Magnesium card |
| [NIH ODS: Calcium: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Calcium-Consumer/) (NIH, last updated September 14, 2023; checked 2026-12-15) | Yes | Yes. It supports the card: the most abundant mineral in the body, stored almost entirely in bones and teeth, and sold mainly as calcium carbonate or calcium citrate. | Calcium card |
| [NIH ODS: Zinc: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Zinc-Consumer/) (NIH, last updated October 4, 2022; checked 2026-12-15) | Yes | Yes. It supports the card: a nutrient found in cells throughout the body, sold in supplements in forms such as zinc gluconate and zinc sulfate. | Zinc card |
| [NIH ODS: Iron: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Iron-Consumer/) (NIH, last updated August 17, 2023; checked 2026-12-15) | Yes | Yes. It supports the card: a mineral the body uses to make hemoglobin, the protein in red blood cells that carries oxygen. | Iron card |
| [NIH ODS: Selenium: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Selenium-Consumer/) (NIH, last updated June 18, 2025; checked 2026-12-15) | Yes | Yes. It supports the card: a nutrient the body needs in order to make DNA and thyroid hormones, sold in several forms including selenomethionine. | Selenium card |
| [NIH ODS: Vitamin C: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/VitaminC-Consumer/) (NIH, last updated March 22, 2021; checked 2026-12-15) | Yes | Yes. It supports the card: a nutrient that dissolves in water, is found in some foods, and is usually sold in supplements as ascorbic acid. | Vitamin C card |
| [NIH ODS: Vitamin D: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/VitaminD-Consumer/) (NIH, last updated November 8, 2022; checked 2026-12-15) | Yes | Yes. It supports the card: a nutrient that dissolves in fat and is sold in supplements in two forms, D2 and D3. | Vitamin D card |
| [NIH ODS: Vitamin B12: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/) (NIH, last updated December 15, 2023; checked 2026-12-15) | Yes | Yes. It supports the card: a nutrient the body uses to make DNA, usually sold in supplements in a form called cyanocobalamin. | Vitamin B12 card |
| [NIH ODS: Biotin: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Biotin-Consumer/) (NIH, last updated January 15, 2021; checked 2026-12-15) | Yes | Yes. It supports the card: a B vitamin found in many foods and sold alone, in B-complex products and in some multivitamins. | Biotin card |
| [NIH ODS: Folate: Fact Sheet for Consumers](https://ods.od.nih.gov/factsheets/Folate-Consumer/) (NIH, last updated November 1, 2022; checked 2026-12-15) | Yes | Yes. It supports the card: a B vitamin found naturally in many foods, usually sold in supplements in a form called folic acid. | Folate card |
| [NCCIH: Kava](https://www.nccih.nih.gov/health/kava) (NIH, last updated April 2025; checked 2026-12-15) | Yes | Yes. It says kava is native to the South Pacific, is in the pepper family, and has been used in drinks for thousands of years; *Piper methysticum*. | Kava card |

The NIH Office of Dietary Supplements (ODS) site refuses command-line requests (403), so those ten pages were opened and read in a browser on 2026-12-15.

## Safety notes on ingredient cards (checked 2026-12-15)

Nick decided on 2026-12-15 that cards should carry safety notes. The safety section of all 42 NIH pages was read. A card gets a note when its page reports serious harm: organ damage, poisoning, severe reactions, birth defects or death. The source is the same page the card links to.

| Card | Note on the card |
| --- | --- |
| Ashwagandha | Rare cases of liver injury have been linked to ashwagandha supplements. |
| Melatonin | Poison control calls and hospital stays after children and teens took melatonin rose from 2012 to 2021. Most calls were about children 5 and younger who took it by accident. |
| Valerian | Liver injury has been reported in very rare cases, most often when valerian was combined with other herbs. |
| Chamomile | Uncommon side effects include severe allergic reactions. They're more likely in people allergic to related plants such as ragweed. |
| Asian ginseng | Uncommon side effects that have been reported include severe rash, liver damage and severe allergic reactions. |
| Turmeric | Liver damage has been reported in some people who took turmeric or curcumin products made to be absorbed more easily. |
| Green tea | Uncommon cases of liver injury have been reported, mainly with green tea extracts in tablets or capsules. |
| Probiotics | Severe or fatal infections have been reported in premature infants given probiotics, and FDA has warned health care providers about this risk. |
| Elderberry | Raw or unripe elderberries, and the leaves and stem, contain substances that produce cyanide, a poison. Cooking removes it. |
| Echinacea | Some people have allergic reactions to echinacea, which may be severe. |
| St. John’s wort | It can weaken the effects of many medicines, including birth control pills. Large doses by mouth, or use on the skin, might cause severe skin reactions after sun exposure. |
| Black cohosh | Rare cases of liver damage, some very serious, have been reported in people taking products labeled black cohosh. It's uncertain whether black cohosh was the cause. |
| Fenugreek | It can cause serious allergic reactions in some people. Larger amounts than in food are not safe during pregnancy and are linked to birth defects. |
| Peppermint | Peppermint oil should not go on the face of infants or young children. Breathing in its menthol may cause serious side effects. |
| Aloe vera | Taking aloe leaf extracts by mouth has been related to cases of acute hepatitis (liver inflammation). |
| Hawthorn | FDA warned in 2024 that some products labeled “tejocote root”, a type of hawthorn, contain a toxic plant and may cause severe harm or death. |
| Licorice root | It contains glycyrrhizin, which can cause an irregular heartbeat and cardiac arrest, especially in large amounts or over a long time. |
| Magnesium | Extremely high intakes can lead to an irregular heartbeat and cardiac arrest. |
| Calcium | Some research suggests that high calcium intakes might increase the risk of heart disease and prostate cancer. |
| Iron | Accidental overdose of products with iron is a leading cause of fatal poisoning in children under 6. Extremely high doses can cause organ failure and death. |
| Selenium | Very high amounts can cause severe stomach and nervous system problems, kidney or heart failure and, in rare cases, death. |
| Vitamin D | Extremely high levels, almost always from supplements, can cause kidney failure, an irregular heartbeat and even death. |
| Folate | Large amounts from supplements might hide a vitamin B12 deficiency, which can lead to permanent nerve damage. |
| Kava | Kava products have been linked to rare cases of liver injury, some of them serious or fatal. |

Pages that mention milder or narrower concerns, with no note on the card: cinnamon (high coumarin in some cassia products, for people with liver disease), garlic (bleeding), ginkgo (toxic seeds, bleeding), flaxseed (raw or unripe seeds), passionflower (pregnancy), milk thistle (contaminated products), vitamin C (an iron storage condition), zinc (long-term high intake) and biotin (false lab results).

Every card also says it is not a full safety list, because the notes leave out medicine interactions. **St. John's wort is the one exception.** Its page says it can weaken the effects of many medicines, including birth control pills, and Nick decided on 2026-12-15 that the card should say so. It is a fixed sentence. The tool still never asks about or checks anyone's medicines.

The cards describe what each ingredient is. Some add a short NIH safety note. They never say whether it works or how much to take, and only the St. John's wort card mentions medicines, even where the NIH page covers those things. That's what the research link is for.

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
- **"FDA-approved facility" for supplement makers.** The cosmetics page covers cosmetic facilities. No FDA page was found yet that says the same for supplement or food facility registration. The FTC guidance (III.C.4) covers misstating FDA approval in general.
- **The FTC rule on consumer reviews and testimonials (16 CFR Part 465)** loads and covers buying reviews and insider reviews. Only its section titles were checked, so it is not cited yet. It may help rule 12 later.
