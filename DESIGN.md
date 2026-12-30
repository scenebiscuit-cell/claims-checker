# DESIGN.md: how the site looks

This project has its own look. Don't reuse the styles of Nick's other sites.

"Claims Facts" is a placeholder name.

## Style

- Styled like a **Supplement Facts label**: white page, black text, heavy black rules. Use thick bars between sections and thin lines between rows.
- No gradients, no dark header band, no illustration.

## Fonts

- **Archivo Black** for the wordmark, the panel title and the verdict.
- **Archivo** for everything else.
- Do not use IBM Plex.

## Colors

| Name        | Hex       | Use                                |
|-------------|-----------|------------------------------------|
| Black       | `#111111` | Text, rules, Hold background       |
| White       | `#FFFFFF` | Page, Hold text, Clear background  |
| Highlighter | `#FFE14D` | Review background, marked phrases  |

Only these three colors.

## Verdict styles

The three verdicts must differ by light and dark, not only by hue.

| Verdict | Look                                   |
|---------|----------------------------------------|
| Hold    | Black background, white text           |
| Review  | Highlighter background, black text     |
| Clear   | White background, black outline        |

## Layout

Two columns that stack into one on phones.

**Left column**
1. The pasted text, with flagged phrases marked in place.
2. "What the verdicts mean" (use the wording in `CLAUDE.md`).

**Right column: the "Claims Facts" panel**
1. Verdict.
2. Counts (how many Hold, Review findings).
3. One block per finding:
   - badge (Hold or Review),
   - short title quoting the phrase,
   - one or two plain sentences,
   - links labeled **"The rule: ..."** and **"The research: ..."**.

## Ingredient cards (M2)

- Recognized ingredients get a **dotted underline**.
- Cards with a safety note show it under a thin black line, starting with **NIH safety note:** in bold. No color, because yellow is for verdicts.
- Activating one opens a small bordered card: name, one-sentence description, other names, link.
- The card must open on **tap and keyboard focus**, not only on hover.

## Accessibility

- Must pass **WCAG 2.2 AA**.
- Buttons and links at least **44px tall**.

### Notes added in M0 (Claude's check of the colors above; Nick to confirm)

- Black `#111111` on highlighter `#FFE14D` is about 11.6:1, and white on black is about 18.9:1. Both pass for text.
- Highlighter on a white page is only about 1.6:1. So a Review badge and a marked phrase can't rely on the yellow alone to stand out from the page. Give the Review badge a black border, and give marked phrases a second cue such as an underline. This covers WCAG 1.4.1 (Use of Color) and 1.4.11 (Non-text Contrast).
