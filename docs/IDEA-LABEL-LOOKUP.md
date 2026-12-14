# Idea: look up a product's label in NIH's database

Status: **researched, not built.** Researched December 14, 2026. It needs Nick's decisions (at the end) before any code.

## What it would do

A shopper could ask the checker to find the product in the NIH Dietary Supplement Label Database (DSLD), which holds copies of real supplement labels. They could then compare what the store page says with what the label says: the amounts in Supplement Facts, the claims on the label, and the disclaimer.

Today, "Compare elsewhere" only links to the database's search page, and the shopper types the name in themselves.

## What was checked

| Question | Answer | How it was checked |
|----------|--------|--------------------|
| Is there an official API? | Yes. The DSLD API, version 9, run by the NIH Office of Dietary Supplements. | [DSLD API Guide](https://dsld.od.nih.gov/api-guide), opened 2026-12-14 |
| Does it need a key or an account? | No. Up to 1,000 requests per hour per IP address without a key. A free data.gov key raises that to 10,000. | API Guide, "Gaining Access" and "Rate Limits" |
| Can it be used for free? | Yes. The data is public domain (CC0 1.0). NIH asks that apps list DSLD as the source. | API Guide, "Licensing" |
| Can a web page call it directly? | Yes. A test call returned `Access-Control-Allow-Origin: *`, which means browsers allow any website to read the answer. No server is needed, so it still fits GitHub Pages. | `curl` with an `Origin` header, 2026-12-14 |
| Does search work? | Yes. A search for "ashwagandha" returned 3,773 labels with brand, product name and claim types. | `search-filter?q=ashwagandha` |
| Does a full label have amounts? | Yes. `ingredientRows` lists each ingredient with its amount, unit and serving size, for example 1,200 mg per 3 capsules. | `label/{id}` |

## How it would fit the project's rules

- **Privacy changes.** Today, pasted text never leaves the browser. A lookup would send a search word (a brand or product name) to NIH. It would have to be a separate button the shopper presses, with a note saying what gets sent and to whom. It would never run on its own, and it would never send the pasted text.
- **Not scraping.** It reads an official public API, not a store page.
- **Reading and judging stay separate.** A new pure file (for example `shared/label-lookup.js`) would build the search address and turn NIH's answer into fields. The rules engine could then reuse the rule 10 comparison against the label's amounts. Only `js/app.js` would make the network request.
- **The extension** would need to be tested before saying it works there. Calling the API might need a new permission for `api.ods.od.nih.gov`, and the extension currently has no website permissions on purpose.
- **Wording.** A label match would be shown as "possible match", never "this is the product", because names and versions vary.

## Decisions for Nick

1. Is it OK for the checker to send a product name to NIH when the shopper presses a button?
2. Should it come to the extension too, if it needs a new permission?
3. Should a mismatch with the official label be Review (my recommendation, because the match may be the wrong product or version) or Hold?

Source to cite if built: National Institutes of Health, Office of Dietary Supplements. Dietary Supplement Label Database, 2026. https://dsld.od.nih.gov/
