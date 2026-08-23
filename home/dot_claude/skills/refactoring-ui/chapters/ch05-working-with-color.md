# Chapter 5: Working with Color

## Core Idea
Use **HSL**, not hex. You need far more colors than a palette generator gives you — roughly **8–10 shades each** of greys, primaries, and accents, all **defined up front**. Compensate for HSL's flaws by raising saturation at the lightness extremes and rotating hue to change perceived brightness.

## Frameworks Introduced

- **Ditch hex for HSL**: Hex and RGB are the most common web formats but not the most useful — colors with a lot in common visually look nothing alike in code. HSL represents colors using attributes the human eye intuitively perceives.
  - When to use: Always, when designing for the web.
  - The three components:
    - **Hue** — position on the color wheel, measured in degrees. **0° red, 120° green, 240° blue.** It's the attribute that lets us identify two colors as "blue" even when they aren't identical.
    - **Saturation** — how colorful or vivid a color looks. **0% is grey** (no color), **100%** is vibrant and intense. Without saturation, hue is irrelevant — rotating hue at 0% saturation doesn't change the color at all.
    - **Lightness** — how close a color is to black or white. **0% is pure black, 100% is pure white, 50% is a pure color at the given hue.**
  - **HSL vs HSB**: Lightness in HSL is *not* brightness in HSB. In HSB, 0% brightness is always black, but 100% brightness is only white when saturation is 0%. At 100% saturation, 100% HSB brightness equals 100% saturation + 50% lightness in HSL. HSB is more common in design software, but **browsers only understand HSL** — so for the web, HSL is your weapon of choice.

- **You need more colors than you think**: You can't build anything with five hex codes. Palette generators are seductive and not very useful.
  - When to use: Setting up any real project's palette.
  - **Three categories**:
    1. **Greys** — text, backgrounds, panels, form controls; almost everything in an interface is grey. Three or four shades sounds like plenty but soon you'll want something between shade #2 and #3. In practice you want **8–10 shades**. Not so many that you waste time between #77 and #78, but enough that you don't compromise. **True black looks unnatural** — start with a really dark grey and work up to white in steady increments.
    2. **Primary color(s)** — one, maybe two. Used for primary actions, active navigation, etc.; these determine the overall look (the colors that make you think of Facebook as "blue"). You need **5–10** lighter and darker shades. Ultra-light shades are useful as tinted backgrounds for things like alerts; darker shades work great for text.
    3. **Accent colors** — for communicating different things: an eye-grabbing yellow/pink/teal to highlight a new feature, plus **semantic states** — red for confirming a destructive action, yellow for a warning, green for a positive trend. You want multiple shades of these too, even though they're used sparingly. If you need color to distinguish or categorize similar elements (graph lines, calendar events, project tags), you may need even more accent colors.
  - Total: it's not uncommon to need **as many as ten different colors with 5–10 shades each** for a complex UI.

- **Define your shades up front**: Don't get clever with preprocessor `lighten()` / `darken()` to make shades on the fly — that's how you end up with 35 slightly different blues that all look the same. Define a fixed set you choose from as you work.
  - When to use: Before writing any real UI code.
  - **How — the interpolation procedure**:
    1. **Choose the base color first** — the middle color your lighter and darker shades derive from. No scientific method; for primary and accent colors a good rule of thumb is to pick a shade that **would work well as a button background**. There are no rules like "start at 50% lightness" — every color behaves differently, so rely on your eyes.
    2. **Find the edges** — pick your darkest and lightest shades, thinking about where they'll be used. The **darkest shade is usually reserved for text**; the **lightest might tint the background** of an element. A simple alert component combines both use cases, so it's a great place to pick them. Start from a color matching your base hue and adjust saturation and lightness.
    3. **Fill in the gaps** — you need at least 5 shades per color, probably closer to 10. **Nine is a great number** because it divides easily. Call the darkest **900**, base **500**, lightest **100**. Pick **700 and 300** first — the midpoints, each the perfect compromise between the shades on either side. That creates four more holes (**800, 600, 400, 200**) filled the same way.
  - **It's not a science**: A systematic approach gets you started, but don't be afraid to tweak. Once you use the colors it's almost inevitable you'll want to adjust a shade's saturation or lightness. **Trust your eyes, not the numbers.** Just avoid adding new shades too often — if you're not diligent about limiting the palette, you might as well have no color system at all.

- **Don't let lightness kill your saturation**: In HSL, as a color approaches 0% or 100% lightness, the impact of saturation weakens — the same saturation value at 50% lightness looks more colorful than at 90% lightness.
  - When to use: Building the light and dark ends of any shade scale.
  - How: **Increase the saturation as lightness gets further from 50%.** Subtle, but details like this add up, especially when a color covers a large section of UI.

- **Perceived brightness / changing brightness by rotating hue**: Every hue has an inherent perceived brightness due to how the human eye perceives color. Two colors with identical HSL lightness can look very different (yellow reads lighter than blue). Perceived brightness is computable from a color's RGB components.
  - When to use: When your base color is already at 100% saturation and you still need lighter/darker shades — or whenever adjusting lightness is washing out a color.
  - Key structure: Sampling hues at 100% saturation / 50% lightness, perceived brightness **does not change linearly** from darkest to lightest hue. There are **three local minimums — red, green, blue** — and **three local maximums — yellow, cyan, magenta**.
  - **How**: To make a color **lighter**, rotate the hue toward the nearest **bright** hue — **60°, 180°, or 300°**. To make a color **darker**, rotate toward the nearest **dark** hue — **0°, 120°, or 240°**. You can combine this with lightness adjustment, taking some brightness from each.
  - Why it works: Adjusting lightness alone moves the color toward white or black, costing intensity. Hue rotation changes apparent brightness while preserving intensity.
  - Payoff example: For a light color like yellow, gradually rotating the hue toward orange as you decrease lightness makes the darker shades feel **warm and rich instead of dull and brown**.
  - **Threshold**: Works best in small doses — **don't rotate the hue more than 20–30°**, or it looks like a totally different color rather than a lighter or darker one.

- **Greys don't have to be grey**: By definition true grey has 0% saturation, but many colors we think of as grey are saturated quite heavily. That saturation is what makes some greys feel cool and others warm.
  - When to use: Establishing the grey ramp — i.e. almost the entire interface.
  - **Color temperature** analogy: like choosing between "warm white" (yellow-ish) and "cool white" (blue-ish) light bulbs.
  - How: For **cool** greys, saturate with a bit of **blue**. For **warm** greys, saturate with a bit of **yellow or orange**. How much is completely up to you — a little to tip the temperature slightly, or crank it up to lean strongly.
  - **Don't forget**: To maintain a consistent temperature, **increase the saturation for the lighter and darker shades** too, or they'll look washed out compared to the greys near 50% lightness.

- **Accessible doesn't have to mean ugly**: WCAG recommends normal text (under ~18px) have a contrast ratio of at least **4.5:1**, and larger text at least **3:1**. Easy for dark-text-on-light-background; much trickier once color is involved.
  - **Flipping the contrast**: White text on a colored background often requires a surprisingly dark color to hit 4.5:1 — and dark colored backgrounds really grab attention, creating hierarchy problems for elements that aren't supposed to be the page's focus. Instead of light text on a dark colored background, use **dark colored text on a light colored background**. The color still supports the text but is far less in-your-face and interferes less with other actions on the page.
  - **Rotating the hue**: Colored text on a colored background is even harder — e.g. secondary text inside a dark-colored panel. Adjusting only lightness and saturation from the background color makes it hard to reach the ratio without getting very close to pure white, which erases the distinction from the primary text. Since some hues are brighter than others, **rotate the hue toward a brighter color — cyan, magenta, or yellow** — to raise contrast without moving toward white. Accessible *and* still colorful.

- **Don't rely on color alone**: Color can enhance information, but users with color blindness will struggle if it's the only channel.
  - When to use: Any status, trend, or category encoding.
  - How: Communicate the same information a second way. On metric cards showing better/worse, **add icons** to indicate positive or negative change. For graphs where each trend line is a different color, **rely on contrast** (light vs dark) instead of completely different hues — it's much easier for a colorblind user to distinguish light from dark than two distinct colors.
  - **The rule**: Always use color to **support** something your design is already saying; never use it as the only means of communication.

## Key Concepts
- **HSL**: Hue, saturation, lightness — the perceptually intuitive, browser-native color model.
- **Hue**: Position on the color wheel in degrees (0° red, 120° green, 240° blue).
- **Saturation**: Colorfulness; 0% grey, 100% vivid.
- **Lightness**: 0% black, 50% pure hue, 100% white.
- **HSB brightness**: A different model — 100% brightness is only white at 0% saturation. Common in design tools, unusable in browsers.
- **Perceived brightness**: A hue's inherent apparent lightness, computable from RGB; non-linear around the wheel.
- **Local maximums / minimums**: Bright hues 60° / 180° / 300° (yellow, cyan, magenta); dark hues 0° / 120° / 240° (red, green, blue).
- **Shade scale (100–900)**: The nine-step naming convention — 100 lightest, 500 base, 900 darkest.
- **Color temperature**: Warm (yellow/orange-saturated) vs cool (blue-saturated) greys.
- **Contrast ratio**: WCAG measure; 4.5:1 for normal text, 3:1 for large text.
- **Flipping the contrast**: Swapping light-on-dark for dark-on-light to hit a ratio without dominating the page.

## Mental Models
- Think of hue as **identity**, saturation as **intensity**, lightness as **distance from black/white**.
- Think of shade scales as built **edges-first, then bisected** — 900, 500, 100, then 700/300, then 800/600/400/200.
- Think of hue rotation as **a second brightness dial** that doesn't cost intensity.
- Treat "grey" as **a color with a temperature**, not the absence of color.
- Treat color as **reinforcement**, never as the sole carrier of meaning.

## Anti-patterns
- **Five hex codes from a palette generator**: You cannot build a real interface with them.
- **Hex/RGB as your working format**: Visually similar colors look unrelated in code.
- **Confusing HSL lightness with HSB brightness**: They diverge everywhere except 0% saturation.
- **Three or four greys**: You will immediately want one between shades #2 and #3.
- **True black**: Looks unnatural; start from a very dark grey.
- **`lighten()` / `darken()` on the fly**: 35 slightly different blues that all look the same.
- **Constant saturation across a shade scale**: Light and dark ends look washed out.
- **Rotating hue more than 20–30°**: Reads as a different color, not a lighter/darker one.
- **Forgetting to raise saturation on light/dark greys**: Temperature drifts, extremes look flat.
- **Dark colored background + white text for a non-focal element**: Meets contrast but hijacks hierarchy.
- **Pushing colored text toward white to hit contrast**: Loses the distinction from primary text.
- **Color as the only signal** (red/green metrics, multi-hue graph lines): Unusable for colorblind users.
- **Adding new shades casually**: Undoes the whole system.

## Reference Tables

HSL component ranges:

| Component | 0% / 0° | Middle | 100% / 360° |
|---|---|---|---|
| Hue | 0° red | 120° green | 240° blue |
| Saturation | Grey (hue irrelevant) | — | Vibrant, intense |
| Lightness | Pure black | 50% = pure color at that hue | Pure white |

Perceived brightness around the wheel (100% saturation, 50% lightness):

| Hue | Degrees | Perceived brightness |
|---|---|---|
| Red | 0° | Local minimum (dark) |
| Yellow | 60° | Local maximum (bright) |
| Green | 120° | Local minimum (dark) |
| Cyan | 180° | Local maximum (bright) |
| Blue | 240° | Local minimum (dark) |
| Magenta | 300° | Local maximum (bright) |

Palette inventory:

| Category | Count | Shades each | Used for |
|---|---|---|---|
| Greys | 1 ramp | 8–10 | Text, backgrounds, panels, form controls |
| Primary | 1–2 | 5–10 | Primary actions, active nav; the site's identity |
| Accents | Several (up to ~10 total colors) | 5–10 | New-feature highlights; red destructive, yellow warning, green positive; categories |

Shade fill order:

| Step | Shades picked |
|---|---|
| 1 | 500 (base — works as a button background) |
| 2 | 900 (darkest — text), 100 (lightest — background tint) |
| 3 | 700, 300 (midpoints of each gap) |
| 4 | 800, 600, 400, 200 (remaining holes) |

Brightness adjustment levers:

| Goal | Lever | Direction | Caution |
|---|---|---|---|
| Lighter | Lightness | Raise | Moves toward white, loses intensity |
| Lighter | Hue | Rotate toward 60° / 180° / 300° | Max 20–30° |
| Darker | Lightness | Lower | Moves toward black, loses intensity |
| Darker | Hue | Rotate toward 0° / 120° / 240° | Max 20–30° |
| Any shade away from 50% lightness | Saturation | Raise | Otherwise washed out |

WCAG minimums:

| Text | Minimum contrast ratio |
|---|---|
| Normal (under ~18px) | 4.5:1 |
| Large | 3:1 |

## Code Examples

```css
/* Nine-step scale, defined up front. Note saturation rising toward both edges
   (fights washout) and hue rotating slightly warmer as it darkens. */
:root {
  --blue-100: hsl(204, 100%, 96%);  /* background tint  — saturation cranked  */
  --blue-300: hsl(203,  92%, 82%);
  --blue-500: hsl(202,  83%, 51%);  /* base — works as a button background     */
  --blue-700: hsl(206,  92%, 32%);
  --blue-900: hsl(209, 100%, 18%);  /* text — saturation cranked again         */
}
```
- **What it demonstrates**: Fixed shades, saturation compensation at both extremes, and hue rotation kept well inside the 20–30° budget.

```css
/* Cool vs warm greys — both "grey", both saturated */
--grey-cool-500: hsl(215, 16%, 47%);   /* saturated with blue   */
--grey-warm-500: hsl( 33, 12%, 47%);   /* saturated with orange */
```

```css
/* Flipping the contrast: same information, no hierarchy hijack */
.badge-loud  { background: var(--blue-700); color: white; }        /* 4.5:1, but shouts */
.badge-quiet { background: var(--blue-100); color: var(--blue-700); } /* 4.5:1, recedes */
```

## Worked Example

**Building the yellow ramp — where lightness alone fails.**

Base: `hsl(48, 100%, 50%)`, a saturated yellow that works as a button background. You need a 900 for text.

*Naive attempt — drop lightness only:* `hsl(48, 100%, 20%)`. Saturation is already maxed so you can't compensate there, and the result is a **dull brown**. The hue is unchanged, but yellow's high perceived brightness was doing all the work; remove the lightness and nothing rich is left.

*Correct attempt — rotate the hue while dropping lightness:* yellow sits at 48°, a local maximum (60°) region. To darken, rotate toward the nearest **dark** hue, 0° (red):

| Shade | HSL | Note |
|---|---|---|
| 100 | `hsl(50, 100%, 95%)` | rotate slightly *up* toward 60° to lighten |
| 300 | `hsl(48, 96%, 77%)` | |
| 500 | `hsl(45, 97%, 54%)` | base |
| 700 | `hsl(37, 90%, 43%)` | rotating toward orange |
| 900 | `hsl(28, 80%, 26%)` | warm, rich amber — not brown |

Total rotation from 500 to 900 is **17°** — inside the 20–30° budget, so it still reads as "dark yellow", not "orange".

**Then the accessible-secondary-text problem.** A dark blue panel `hsl(209, 100%, 18%)` with white primary text. Secondary text must be visibly quieter yet still hit 4.5:1.

- Same hue, raised lightness: `hsl(209, 40%, 75%)` — barely 4.5:1, and to get there you're nearly white, so it no longer reads as secondary.
- Rotate toward a bright hue instead: `hsl(190, 60%, 68%)` — a cyan-leaning tint. Contrast rises because cyan is a perceived-brightness maximum, so you clear 4.5:1 *without* approaching white. It stays visibly colored, visibly secondary, and accessible.

## Key Takeaways
1. Work in HSL, not hex/RGB — and don't confuse HSL lightness with HSB brightness; browsers only speak HSL.
2. Budget for far more color than you think: 8–10 greys, 5–10 shades per primary, plus semantic and categorical accents.
3. Define every shade up front. Never generate shades on the fly with `lighten()`/`darken()`.
4. Build scales edges-first: base 500 (a good button background), then 900 (text) and 100 (background tint), then bisect to 700/300, then 800/600/400/200.
5. Raise saturation as lightness moves away from 50%, or the extremes look washed out.
6. Rotate hue toward 60°/180°/300° to lighten and 0°/120°/240° to darken — never more than 20–30°.
7. Saturate your greys deliberately for warm or cool temperature, and keep that saturation up at both ends of the ramp.
8. Hit 4.5:1 (normal) / 3:1 (large) by flipping the contrast or rotating the hue — not by pushing everything toward white.
9. Never let color be the only carrier of meaning; add icons, or encode with contrast instead of hue.

## Connects To
- **Ch 1 (Starting from Scratch)**: This is "Define systems in advance" applied to color; the 8–10 shade figure is promised there.
- **Ch 2 (Hierarchy is Everything)**: "Don't use grey text on colored backgrounds" prescribes exactly the same-hue / adjust-saturation-and-lightness move; "flipping the contrast" resolves the hierarchy-vs-accessibility conflict raised there.
- **Ch 6 (Creating Depth)**: "Even flat designs can have depth" uses lighter/darker shades from these ramps to convey elevation.
- **Ch 7 (Working with Images)**: Colorizing a background image uses a solid fill from this palette; overlays are lightness manipulation.
- **Ch 8 (Finishing Touches)**: Accent borders, gradient backgrounds (hues no more than ~30° apart), and custom form controls all draw from these ramps.
- **WCAG 2.x**: The 4.5:1 / 3:1 recommendations cited directly.
