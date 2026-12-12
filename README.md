# Claims Facts (working name)

A free website that checks the marketing wording on supplement and wellness product pages against FDA and FTC rules. Paste the product text, and it marks flagged phrases in place and gives a verdict of Clear, Review or Hold, with a link to the official source for every finding. It looks at wording only. It doesn't judge whether a product works.

**Not legal or medical advice.**

Status: M1 (paste-in checker), M2 (ingredient cards) and M3 ("How FDA regulates supplements" page) built. See [PLAN.md](PLAN.md).

## Use it

1. Copy the text from a supplement or wellness product page: description, claims, label text.
2. Paste it into the box and choose **Check wording**.
3. Flagged phrases are marked in your text. The **Claims Facts** panel shows the verdict and one block per finding, each with a link to the official FDA or FTC source.
4. Use the **Compare elsewhere** links to look the product up in NIH and FDA databases.
5. Recognized ingredients (starting with ashwagandha) have a dotted underline. Tap, click or tab to one to see a short card with a link to NIH research.

Your text stays in your browser. It isn't sent anywhere.

## Run it on your computer

The page loads its rules from a file, and browsers only allow that through a web server. Python has a small one built in:

```powershell
cd C:\Projects\claims-checker
python -m http.server 8000
```

Then open http://localhost:8000 in your browser. Press Ctrl+C in the terminal to stop the server.

## Run the tests

The tests use Node's built-in test runner. No packages to install.

```powershell
cd C:\Projects\claims-checker
node --test
```

## How it's built

- Plain HTML, CSS and JavaScript. No build step, no dependencies. Hosted on GitHub Pages.
- `shared/rules.json`: the rulebook (every rule, keyword, verdict and source).
- `shared/parser.js` reads text into fields. `shared/engine.js` judges those fields against the rulebook.
- `js/app.js` is the only file that changes the page.
- Sources and how they were checked: [docs/RULES.md](docs/RULES.md) and [docs/VERIFY.md](docs/VERIFY.md).

All example products in this project are fictional.

Created by Nick Lax.
