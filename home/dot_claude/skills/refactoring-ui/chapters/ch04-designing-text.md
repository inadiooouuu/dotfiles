# Chapter 4: Designing Text

## Core Idea
Type is a system, not a series of guesses: a hand-picked scale in px or rem, 45–75 characters per line, baseline alignment for mixed sizes, and line-height that varies **inversely** with font size and **proportionally** with line length.

## Frameworks Introduced

- **Establish a type scale**: Most interfaces use way too many font sizes — without a rigid system it's common to find every pixel value from 10px to 24px used somewhere.
  - When to use: Before styling any text on a real project.
  - Why: (1) It leads to annoying inconsistencies. (2) It slows down your workflow.
  - **A linear scale won't work** (same as spacing): small jumps are useful at the bottom of the scale, but you don't want to waste time deciding between 46px and 48px for a large headline.
  - **Modular scales** — calculate from a ratio: 4:5 (a "major third"), 2:3 (a "perfect fifth"), or the golden ratio 1:1.618. Start from a sensible base (16px is common — the browser default), apply the ratio to get the next value, then apply it again, and so on.
    - Problem 1: **fractional values**. A 16px base with a 4:5 ratio gives 31.25px, 39.063px, 48.828px… Browsers handle subpixel rounding differently, so avoid fractional sizes. If you use this approach, round the values yourself when defining the scale to avoid off-by-one pixel issues across browsers.
    - Problem 2: **you usually need more sizes**. Modular jumps suit long-form content but are too limiting for interface design. A rounded 3:4 scale gives 12px, 16px, 21px, 28px — in practice you'll wish you had a size between 12 and 16, and another between 16 and 21. Tightening to 8:9 just means you're picking a ratio that happens to match the sizes you already wanted.
  - **Hand-crafted scales** (the recommendation for interface design): simply pick values by hand. No subpixel rounding errors, and total control over which sizes exist instead of outsourcing that to a formula. Aim for constrained enough to speed up decisions, not so limited that you feel a useful size is missing. Align it with your spacing and sizing scale (Ch 3).
  - **Avoid em units in your scale**: `em` is relative to the current font size, so computed sizes of nested elements often aren't values in your scale. Give an element `1.25em` (20px by default) and inside it `1em` now equals 20px — so a nested `.875em` computes to **17.5px**, not a scale value. Stick to **px or rem**; it's the only way to guarantee you're actually sticking to the system.

- **Use good fonts**: Five heuristics for picking quality typefaces without years of trained taste.
  - When to use: Any time you must choose a typeface and don't trust your eye yet.
  - How:
    1. **Play it safe** — for UI design, a fairly neutral sans-serif (think Helvetica). If you really don't trust your taste, use the system font stack: `-apple-system, Segoe UI, Roboto, Noto Sans, Ubuntu, Cantarell, Helvetica Neue`. Not ambitious, but users are already used to seeing it.
    2. **Ignore typefaces with fewer than five weights** — not always true, but typefaces with many weights tend to be crafted with more care. Many directories (e.g. Google Fonts) filter by "number of styles" (weights × italics); cranking that to **10+** cuts ~85% of Google Fonts, leaving under 50 sans-serifs.
    3. **Optimize for legibility** — fonts are designed for a purpose. Headline fonts have tighter letter-spacing and shorter x-heights; small-size fonts have wider letter-spacing and taller x-heights. Avoid condensed typefaces with short x-heights for main UI text.
    4. **Trust the wisdom of the crowd** — if a font is popular it's probably good. Sort directories by popularity; especially useful when picking something with personality, like a serif.
    5. **Steal from people who care** — inspect your favorite sites. Strong design teams often pick great fonts the safe approaches would never surface.

- **Keep your line length in check**: For the best reading experience, make paragraphs wide enough to fit **45–75 characters per line**.
  - When to use: Any paragraph text.
  - How: On the web, `em` units are the easiest lever — a width of **20–35em** lands in the right ballpark. (Note the distinction: `em` is wrong for a *type scale* but right for *measure*, because here you actually want the width to track the font size.)
  - Going a bit wider than 75 characters can sometimes work, but it's risky territory — stick to 45–75 to play it safe.
  - **Dealing with wider content**: When mixing paragraph text with images or other large components, still limit the paragraph width even if the overall content area must be wider. Different widths in the same content area seems counterintuitive but almost always looks more polished.
  - Failure mode: Fitting the text to your layout instead of creating the best reading experience — usually producing lines that are too long.

- **Baseline, not center**: When mixing font sizes on a single line, align by **baseline** — the imaginary line letters rest on — not by vertical center.
  - When to use: Any line combining sizes, e.g. a card with a large title top-left and smaller actions top-right.
  - Why it works: Baseline alignment uses a reference your eyes already perceive, giving a simpler, cleaner look than centering two pieces of text and offsetting their baselines.
  - Detection: With a lot of space between the different sizes the centering error often isn't bad enough to catch your attention; when the text is close together the awkward alignment becomes obvious.

- **Line-height is proportional**: The common advice "1.5 is a good starting point" isn't untrue, but one value across all situations is wrong.
  - Why we add space between lines: to make it easy for the reader to find the next line when text wraps. Ever read the same line twice or skipped a line? Line-height was probably too short.
  - **Accounting for line length**: The further your eyes must jump horizontally, the easier it is to lose your place. Line-height and paragraph width should be proportional — narrow content can use a shorter line-height like **1.5**, wide content might need as tall as **2**.
  - **Accounting for font size**: Small text needs extra line spacing to help the eye find the next line. As text gets larger the eye needs less help — for large headline text a line-height of **1** is perfectly fine.
  - **The rule**: line-height and font size are **inversely proportional** — taller line-height for small text, shorter for large text.

- **Not every link needs a color**: A treatment designed to make links pop inside paragraph text is overbearing in an interface where almost everything is a link.
  - When to use: App UIs (as opposed to prose with occasional links).
  - How: Emphasize most links subtly — a heavier font weight or a darker color. For links that are truly ancillary and not on the main path, consider adding an underline or changing color **only on hover**. Still discoverable to anyone who tries, but not competing with more important actions.

- **Align with readability in mind**: Text should be aligned to match the direction of its language — for English and most others, the vast majority of text is left-aligned. Other alignments have their place if used effectively.
  - **Don't center long form text**: Center-alignment looks great for headlines or short independent blocks, but anything longer than two or three lines almost always looks better left-aligned. If one of several centered blocks is a bit too long, the easiest fix is to **rewrite the content shorter** — which also makes the design feel more consistent.
  - **Right-align numbers**: In tables, right-align numbers so the decimal is always in the same place and values are easy to compare at a glance.
  - **Hyphenate justified text**: Justified text looks great in print and can work on the web for a formal look, but without care it creates awkward gaps between words. Whenever you justify, **also enable hyphenation**. Justification suits print-mimicking contexts (online magazine, newspaper); even then left-aligned works fine, so it's largely preference.

- **Use letter-spacing effectively**: As a general rule, trust the typeface designer and leave letter-spacing alone. Two exceptions:
  - **Tightening headlines**: A family like Open Sans is designed for legibility at small sizes, so its built-in letter-spacing is much wider than a headline-designed family like Oswald. If you want to use a wide-spaced family for headlines or titles, **decrease** letter-spacing to mimic the condensed look of a purpose-built headline family. Don't try the reverse — headline fonts rarely work at small sizes even with increased letter-spacing.
  - **Improving all-caps legibility**: Default letter-spacing is optimized for sentence case. Lowercase letters have visual variety — `n`, `v`, `e` fit within the x-height; `y`, `g`, `p` have descenders; `b`, `f`, `t` have ascenders. All-caps text has no such diversity: every letter is the same height, so default spacing leaves fewer distinguishing characteristics and harder reading. **Increase** letter-spacing on all-caps text.

## Key Concepts
- **Type scale**: The constrained, pre-defined set of font sizes a project may use.
- **Modular scale**: A scale generated by repeatedly applying a ratio to a base value.
- **Major third (4:5), perfect fifth (2:3), golden ratio (1:1.618)**: Common modular ratios.
- **Hand-crafted scale**: Values picked by hand — the book's recommendation for interface design.
- **Subpixel rounding**: Browser-specific handling of fractional px values; the reason to avoid fractional sizes.
- **Baseline**: The imaginary line letters rest on; the correct alignment reference for mixed sizes.
- **Measure / line length**: Characters per line; target 45–75.
- **x-height**: Height of lowercase letters; short x-heights suit headlines, tall ones suit small text.
- **Ascender / descender**: Strokes above the x-height (`b`, `f`, `t`) and below the baseline (`y`, `g`, `p`).
- **System font stack**: The OS-native font list, a safe default.

## Mental Models
- Think of `em` as **contextual** and `rem`/`px` as **absolute** — a scale needs absolute values; a measure wants a contextual one.
- Think of line-height as **help finding the next line**: more help for small text and long lines, less for large text and short lines.
- Think of a typeface's built-in letter-spacing as **a bet about size** — you may re-bet when you use it at a different size than intended.
- Treat "number of weights" as a **proxy for craft**.

## Anti-patterns
- **Every pixel value from 10px to 24px used somewhere**: The symptom of no type system.
- **`em`-based type scale**: Nesting produces computed sizes (17.5px) that aren't in your scale.
- **Unrounded modular scale values** (31.25px, 39.063px): Cross-browser off-by-one pixel issues.
- **Condensed typeface with a short x-height as main UI text**: Designed for headlines, illegible small.
- **Fitting paragraph width to the layout**: Produces lines well past 75 characters.
- **Vertically centering mixed font sizes**: Offsets baselines; reads as sloppy when text is close together.
- **One line-height everywhere** (e.g. 1.5 on a 48px headline): Headlines get airy gaps; wide small text still loses the reader.
- **Paragraph-style colored links in a link-dense UI**: Overbearing, and everything competes.
- **Centering long-form text**: Ragged left edge kills readability past 2–3 lines.
- **Justified text without hyphenation**: Awkward word gaps ("rivers").
- **Default letter-spacing on all-caps text**: Fewer distinguishing characteristics, harder to read.
- **Increasing letter-spacing to rescue a headline font at small sizes**: Doesn't work.

## Reference Tables

Type scale approaches:

| Approach | How | Pros | Cons |
|---|---|---|---|
| Linear | Constant step | Trivial | Doesn't help choose 46 vs 48 |
| Modular | Base × ratio, repeatedly | Mathematically pure | Fractional values; too few sizes for UI |
| Hand-crafted | Pick values by hand | No rounding issues; full control; UI-appropriate | Requires taste (and the ~25% instinct from Ch 3) |

Named modular ratios:

| Name | Ratio |
|---|---|
| Major third | 4:5 |
| Perfect fifth | 2:3 |
| Golden ratio | 1:1.618 |

Line-height selection:

| Factor | Condition | Line-height |
|---|---|---|
| Line length | Narrow content | ~1.5 |
| Line length | Wide content | up to 2 |
| Font size | Small text | Taller |
| Font size | Large headline text | 1 is fine |

Alignment:

| Content | Alignment |
|---|---|
| Body / long-form (LTR languages) | Left |
| Headlines, short independent blocks | Center OK |
| Longer than 2–3 lines | Left |
| Numbers in a table | Right |
| Justified text | Always enable hyphenation |

Letter-spacing:

| Situation | Adjust |
|---|---|
| Wide-spaced family used for headlines | Decrease |
| All-caps text | Increase |
| Headline family used at small sizes | Don't — pick another font |
| Everything else | Leave it alone |

## Code Examples

```css
/* System font stack — the safe default */
font-family: -apple-system, Segoe UI, Roboto, Noto Sans, Ubuntu, Cantarell, Helvetica Neue;
```

```css
/* Scale in rem/px, measure in em — the two units do different jobs */
h1 { font-size: 2rem;   line-height: 1;   letter-spacing: -0.02em; }
p  { font-size: 1rem;   line-height: 1.5; max-width: 32em; }  /* ~45-75 chars */
.caption { font-size: 0.875rem; line-height: 1.6; }           /* smaller text, taller leading */
.eyebrow { text-transform: uppercase; letter-spacing: 0.05em; }
```
- **What it demonstrates**: `rem` keeps every size on the scale regardless of nesting; `em` on `max-width` keeps the measure tracking the font size; line-height falls as size rises; all-caps gets extra tracking.

```css
/* Baseline, not center — mixed sizes on one line */
.card-header { display: flex; align-items: baseline; justify-content: space-between; }
```
- **What it demonstrates**: `align-items: baseline` is the native implementation of the chapter's alignment rule.

```css
/* Justified text must be hyphenated */
.justified { text-align: justify; hyphens: auto; }
```

## Worked Example

**Why an `em`-based type scale silently breaks.**

You define the scale in `em`, anchored to a 16px root:

```css
.text-sm  { font-size: 0.875em; }  /* 14px */
.text-base{ font-size: 1em;     }  /* 16px */
.text-lg  { font-size: 1.25em;  }  /* 20px */
```

Now build a card: the card title gets `.text-lg`, and inside the card a caption gets `.text-sm`.

- Card title computes to **20px** — correct, it's on the scale.
- But inside that element, `1em` is now **20px**, not 16px.
- The caption's `0.875em` computes to **17.5px**.

17.5px is not a value in your scale. It's not even a value you'd have picked — and it's fractional, so browsers round it inconsistently. You built a system and then nested your way out of it without any error to warn you.

Swap `em` for `rem` and every one of those classes resolves against the root regardless of nesting depth: `0.875rem` = 14px inside a card, inside a modal, inside anything.

**Then fix the same card's header alignment.** Title at 20px on the left, "Edit · Delete" actions at 14px on the right, `align-items: center`. The two text blocks have different cap heights, so centering their boxes leaves their baselines offset by a couple of pixels — invisible when they're far apart, obviously wrong when they sit close together. Change to `align-items: baseline` and both sit on the same line your eye was already reading against.

## Key Takeaways
1. Hand-pick a constrained type scale; skip modular ratios for interface work (fractional values, too few sizes).
2. Define the scale in px or rem — never `em`, which breaks under nesting.
3. Use `em` where you *want* size-relative behavior: paragraph `max-width` of 20–35em for a 45–75 character measure.
4. Filter fonts by weight count (10+ styles), popularity, and legibility-appropriate x-height; the system font stack is a safe default.
5. Align mixed font sizes by baseline, never by vertical center.
6. Line-height is inversely proportional to font size and proportional to line length: 1 for large headlines, 1.5 for narrow body, up to 2 for wide body.
7. In link-dense UIs, emphasize links with weight or a darker color — and hover-only treatment for ancillary ones.
8. Left-align prose, right-align table numbers, always hyphenate justified text, tighten headline tracking, loosen all-caps.

## Connects To
- **Ch 1 (Starting from Scratch)**: The type scale is "Limit your choices" applied to text.
- **Ch 2 (Hierarchy is Everything)**: "Size isn't everything" limits how much of the hierarchy job this scale should do; "Not every link needs a color" is emphasize-by-de-emphasizing.
- **Ch 3 (Layout and Spacing)**: Same non-linear scale logic; the type scale should align with the spacing scale. Line length is width-constrained independently of layout width.
- **Ch 8 (Finishing Touches)**: "Supercharge the defaults" restyles links and list markers built on this typography.
- **CSS `align-items: baseline`, `hyphens: auto`, `rem` units**: The native features implementing these rules.
