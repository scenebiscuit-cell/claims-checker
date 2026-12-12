# Upwork listing draft (M4)

A draft for Nick to post himself. Nothing here has been posted. Fill in the blanks marked `[...]`, and check Upwork's current rules for fixed-price listings (title length, number of tiers, what you're allowed to promise) before posting.

Ground rules this draft follows (from `CLAUDE.md`):
- It's a review of **wording**, not legal advice, and never a guarantee of compliance.
- It never says whether a product works, and never calls a product a scam.
- When it mentions the FDA or FTC, it says what they can do.

---

## Title

Supplement Listing Claims Audit: FDA and FTC Wording Review

## Short description

I review the wording on your supplement or wellness product listing against published FDA and FTC rules. You get every risky phrase marked, a Hold, Review or Clear rating for each, the official source behind it, and suggested safer wording.

## What you get

- **Marked-up copy:** every flagged phrase in your listing, highlighted in place.
- **A rating for each finding:**
  - **Hold:** the wording itself breaks a rule. The FDA or FTC could send a warning letter or make you remove the claim.
  - **Review:** allowed only if you can back it up, or something required is missing.
  - **Clear:** nothing matched a rule I check.
- **The source for every finding:** a link to the FDA rule, FDA guidance or FTC guidance it comes from.
- **Suggested rewrites** for each Hold and Review finding.
- **A short checklist** for the things software can't check well: whether each claim is tied to the FDA disclaimer, whether the amounts in your copy match your Supplement Facts panel, and whether reviews you show name diseases or come from people who got free products.

## What I check

1. Disease claims ("cures," "treats," condition names)
2. Drug-like effects ("lowers blood pressure," "lowers cholesterol")
3. Brain-chemistry claims ("boosts serotonin")
4. The FDA disclaimer and where it sits
5. "FDA approved" and similar statements
6. "Clinically proven" and other claims about studies
7. Benefit tags like "immune support"
8. Doses shown, and whether they match the label
9. Customer reviews that name diseases
10. Whether paid or free-product reviews are disclosed

## What this is not

- **Not legal advice.** I'm not a lawyer. For a legal opinion, talk to an attorney who handles FDA and FTC matters.
- **Not a guarantee.** A clean audit doesn't promise the FDA or FTC will never contact you.
- **Not a product test.** I review wording only. I don't test products or judge whether they work or are safe.

## Tiers (fill in prices)

| | Starter | Standard | Advanced |
|---|---|---|---|
| Listings reviewed | 1 | [3] | [10] |
| Marked-up copy and ratings | Yes | Yes | Yes |
| Sources for each finding | Yes | Yes | Yes |
| Suggested rewrites | Yes | Yes | Yes |
| Review of customer reviews shown on the page | No | Yes | Yes |
| Follow-up check after you edit | No | [1] | [2] |
| Delivery | [3 days] | [5 days] | [7 days] |
| Price | [$...] | [$...] | [$...] |

## What I need from you

- A link to each listing, or the text copied into a document.
- A photo or PDF of the product label, including the Supplement Facts panel.
- Any studies you cite, if you want me to check that they're named.

## FAQ

**Is this legal advice?**
No. It's a wording review against published FDA and FTC rules, with the source for each point. For legal advice, talk to an attorney.

**What does "Hold" mean? Is my product in trouble?**
Hold means the wording itself breaks a rule, so the FDA or FTC could send a warning letter or make you remove the claim. It doesn't mean your product is unsafe, or that anyone has taken action.

**Can you make my product "FDA approved"?**
No. FDA doesn't approve dietary supplements before they're sold, so that phrase shouldn't appear on a supplement listing at all.

**Do you use a tool?**
I use my free checker, Claims Facts, to catch common problems quickly, then review everything by hand. [Link to the live site once it's on GitHub Pages.]

---

## After posting

1. Copy the listing's web address.
2. On the `how-fda-regulates.html` page, find the comment `AUDIT-OFFER-LINK` and replace "Coming soon." with a link to the listing.
3. Run `node --test`. The to-do test for the audit link should now pass. Then remove its `todo` option so it becomes a normal test.
