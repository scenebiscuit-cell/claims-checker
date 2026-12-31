# Claims Facts (working name)

A free website that checks the marketing wording on supplement and wellness product pages against FDA and FTC rules. Paste the product text, and it marks flagged phrases in place and gives a verdict of Clear, Review or Hold, with a link to the official source for every finding. It looks at wording only. It doesn't judge whether a product works.

**Use it here: <https://scenebiscuit.com/claims-checker/>**

**Not legal or medical advice.**

![The checker with the fictional example product: flagged phrases are marked in the text, and the Claims Facts panel shows a Hold verdict.](docs/screenshot.png)

Status: the website is live and the extension is built. The seller audit offer on Upwork is still to come. See [PLAN.md](PLAN.md).

## Use it

1. Copy the text from a supplement or wellness product page: description, claims, label text.
2. Paste it into the box and choose **Check wording**.
3. Flagged phrases are marked in your text. The **Claims Facts** panel shows the verdict and one block per finding, each with a link to the official FDA or FTC source.
4. Use the **Compare elsewhere** links to look the product up in NIH and FDA databases.
5. Recognized ingredients (42 so far, such as ashwagandha, melatonin and magnesium) have a dotted underline. Tap, click or tab to one to see a short card with a link to NIH research, and a safety note where the NIH page reports serious harm.

Your text stays in your browser. It isn't sent anywhere.

## Run it on your computer

The page loads its rules from a file, and browsers only allow that through a web server. Python has a small one built in:

```powershell
cd C:\Projects\claims-checker
python -m http.server 8000
```

Then open http://localhost:8000 in your browser. Press Ctrl+C in the terminal to stop the server.

The page-not-found page (`404.html`) only looks right on GitHub Pages, because it loads its styles from `/claims-checker/`. That's expected in the local preview.

## Run the tests

The tests use Node's built-in test runner. No packages to install.

```powershell
cd C:\Projects\claims-checker
node --test
```

## Browser extension (Chrome or Edge)

The extension adds a right-click option: select text on any page, right-click, and choose **Check wording with Claims Facts**. It only gets the text you selected. It never reads the rest of the page.

To try it before it's in the Chrome Web Store:

1. Open `chrome://extensions` (or `edge://extensions` in Edge).
2. Turn on **Developer mode** (top right). This lets the browser load an extension from a folder on your computer.
3. Choose **Load unpacked** and pick the `C:\Projects\claims-checker\extension` folder.

The extension's icons are drawn by a script from the same design as the site icon. To redraw them:

```powershell
cd C:\Projects\claims-checker
powershell -ExecutionPolicy Bypass -File .\tools\make-icons.ps1
```

If you change anything in `shared/`, `js/app.js` or `css/style.css`, copy the changes into the extension, then reload it on the extensions page:

```powershell
cd C:\Projects\claims-checker
powershell -ExecutionPolicy Bypass -File .\tools\sync-extension.ps1
```

## How it's built

- Plain HTML, CSS and JavaScript. No build step, no dependencies. Hosted on GitHub Pages.
- `shared/rules.json`: the rulebook (every rule, keyword, verdict and source).
- `shared/parser.js` reads text into fields. `shared/engine.js` judges those fields against the rulebook.
- `js/app.js` is the only file that changes the page.
- Sources and how they were checked: [docs/RULES.md](docs/RULES.md) and [docs/VERIFY.md](docs/VERIFY.md).

All example products in this project are fictional.

Created by Nick Lax.
