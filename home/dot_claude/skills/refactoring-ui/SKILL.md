---
name: refactoring-ui
description: "Knowledge base from \"Refactoring UI\" by Adam Wathan & Steve Schoger. Use when applying Wathan and Schoger's frameworks for visual hierarchy, spacing and sizing systems, type scales, HSL color palettes, shadows and elevation, images, and UI polish — studying the book, or referencing its concepts."
---

<!-- argument-hint: [topic, framework name, or chapter number] -->

# Refactoring UI
**Author**: Adam Wathan & Steve Schoger | **Pages**: ~208 | **Chapters**: 9 | **Generated**: 2026-08-21

## How to Use This Skill

- **Without arguments** — load core frameworks for reference
- **With a topic** — ask about `hierarchy`, `line-height`, `shadows`, `HSL`, `empty states`, or another indexed topic; I find and read the relevant chapter
- **With chapter** — ask for `ch05`; I load that specific chapter
- **Browse** — ask "what chapters do you have?" to see the full index

When you ask about a topic not covered in Core Frameworks below, I will read
the relevant chapter file before answering.

---

## Core Frameworks & Mental Models

### The book's central bet: replace judgment with systems
Every recurring low-level decision should come from a **pre-defined constrained set**, not a color picker or a pixel nudge. Systematize font size, font weight, line height, color, margin, padding, width, height, box shadows, border radius, border width, and opacity. Pick values once instead of every time. Then decide **by process of elimination**: guess the best value from the scale, test the values on either side, discard the obvious losers. (Ch 1)

### Start with a feature, not a layout
An app is a collection of features. Until a few features exist you have no information to decide the shell (top nav vs sidebar, container vs full-width, logo placement). Design one concrete feature — list what it actually needs — and let the shell emerge. Stay **low fidelity** (Sharpie, not devtools) and **hold the color**: design in grayscale so spacing, contrast, and size carry the hierarchy. **Be a pessimist** — design the smallest useful version and never imply functionality you aren't ready to build. **Work in cycles**: design one feature, build it, iterate on the real thing, then design the next. (Ch 1)

### Hierarchy is everything, and it's mostly de-emphasis
Visual hierarchy is the most effective tool for making something feel "designed" — and the work is pushing secondary and tertiary content *down*, not shouting louder. **Size isn't everything**: use weight and color instead, capped at 2–3 text colors (dark / grey / lighter grey) and 2 font weights (400–500 normal, 600–700 heavy; never under 400 in UI). **Emphasize by de-emphasizing** — if an element won't stand out, soften its competition. **Don't use grey text on colored backgrounds**: the real mechanism is reduced contrast, so hand-pick a color at the *same hue* with adjusted saturation and lightness. Never transparent white — it looks washed out and bleeds through over images. **Balance weight and contrast** as two ends of one seesaw: lower a heavy icon's contrast; widen a too-faint border instead of darkening it. **Labels are a last resort** — prefer no label, then a combined value ("12 left in stock"), then a de-emphasized label. **Separate visual hierarchy from document hierarchy**: pick elements semantically, style them for hierarchy. **Semantics are secondary**: every action gets a tier — primary (solid high-contrast), secondary (outline or low-contrast), tertiary (link-styled). Destructive ≠ primary; save big/red/bold for a confirmation step. (Ch 2)

### Space is removed, not added — and scales are non-linear
**Start with too much white space** and remove it; added space stops at "not actively bad". A linear scale ("multiples of 4px") is not a system — **no two adjacent values should be closer than ~25%**, because 12→16px is 33% while 500→520px is 4%. Build from a **16px base**. **You don't have to fill the whole screen** — shrink the canvas to ~400px to design small things, and split narrow content into columns rather than widening it. **Grids are overrated**: give elements with an optimal width a **fixed width** and let the rest **flex**; use **`max-width` and shrink only on demand** so a medium screen never renders something wider than a large screen does. **Relative sizing doesn't scale** — large elements must shrink faster than small ones; don't lock relationships in `em` across breakpoints. **Avoid ambiguous spacing**: always leave more space *around* a group than *within* it. (Ch 3)

### Type: hand-crafted scale, controlled measure, inverse line-height
Hand-pick the type scale (modular ratios give fractional values and too few UI sizes) and define it in **px or rem, never `em`** — nesting `1.25em` then `.875em` computes 17.5px, off your scale. Use `em` where you *want* size-relative behavior: **`max-width: 20–35em` for a 45–75 character measure**. **Baseline, not center** for mixed font sizes. **Line-height is inversely proportional to font size and proportional to line length**: 1 for large headlines, ~1.5 narrow body, up to 2 wide body. **Not every link needs a color** in a link-dense UI — weight or a darker color, hover-only for ancillary links. Left-align prose, right-align table numbers, always hyphenate justified text. **Tighten headline tracking, loosen all-caps**; otherwise trust the type designer. Filter fonts by 10+ styles, popularity, and an x-height suited to the size. (Ch 4)

### Color: HSL, many shades, defined up front
**Ditch hex for HSL** — hue (0° red, 120° green, 240° blue), saturation (0% grey, 100% vivid), lightness (0% black, 50% pure hue, 100% white). Browsers don't speak HSB. You need **8–10 greys, 5–10 shades per primary, plus semantic and categorical accents** — up to ~10 colors × 5–10 shades. **Define shades up front**, never `lighten()`/`darken()`: pick base **500** (works as a button background), then **900** (text) and **100** (background tint), then bisect to **700/300**, then **800/600/400/200**. **Don't let lightness kill your saturation** — raise saturation as lightness moves away from 50%. **Change brightness by rotating hue**: toward **60°/180°/300°** to lighten, **0°/120°/240°** to darken, **never more than 20–30°**. **Greys don't have to be grey** — saturate toward blue (cool) or yellow/orange (warm), and keep that saturation up at both ends. **Accessible doesn't have to mean ugly**: hit **4.5:1** (normal) / **3:1** (large) by **flipping the contrast** (dark colored text on a light colored background) or **rotating the hue** toward cyan/magenta/yellow — not by approaching white. **Never rely on color alone** — add icons, or encode with contrast instead of hue. (Ch 5)

### Depth: light comes from above
Decide the element's **profile**, then mimic the light. **Raised**: reveal a hand-picked lighter top edge (never transparent white — it desaturates the color underneath), hide the bottom, add a small dark shadow below with a **tiny blur** — real contact shadows have sharp edges. **Inset**: dark inset shadow at the top, lighter bottom lip. Define an **elevation system of ~5 shadows** and pick by z-axis position — button low, dropdown medium, modal high — because the closer something feels, the more it attracts focus. **Shadows can have two parts**: large/soft for cast light plus tight/dark for ambient occlusion, and the tight part must **fade toward invisible as elevation rises**. **Even flat designs can have depth**: lighter = closer, darker = further; zero-blur solid shadows; overlapping layers (with an **invisible border** in the background color so overlapping images don't clash). (Ch 6)

### Images: fix the image, and respect intended size
When text over a photo won't read, **the image is the problem** — reduce its dynamics with an overlay (black for light text, white for dark), lower contrast (compensate brightness), colorize (lower contrast → desaturate → multiply fill), or a **text shadow as a no-offset glow**. **Everything has an intended size**: enclose 16–24px icons in a shape rather than scaling them up; reshoot, crop, or simplify screenshots rather than shrinking them 70%; redraw simplified marks at small target sizes (especially favicons). **Crop user uploads** into fixed containers with `background-size: cover`, and stop background bleed with a **subtle inner shadow, not a border** — borders clash with the image's colors. (Ch 7)

### Polish without design talent
**Supercharge the defaults** — icon bullets, oversized colored quote marks, styled links, custom checkbox/radio states in a brand color — before adding anything new. **Add color with accent borders**: a colored rectangle on a card top, active nav item, alert side, headline underline, or layout top. **Decorate backgrounds** with color, a low-contrast pattern, or simple shapes; keep gradient hues **≤ ~30° apart**. **Don't overlook empty states** — illustration, emphasized CTA, and hide the tabs and filters that do nothing yet. **Use fewer borders**: try a box shadow, two background colors, or more spacing first. **Think outside the box** — a dropdown is just a floating box; non-sortable table columns can merge; radio groups can be selectable cards. (Ch 8)

### Keep improving
Ask of every design you like: *"did the designer do anything here that I never would have thought to do?"* Then **rebuild your favorite interfaces from scratch with devtools closed** — the gap between your version and the original is your curriculum. (Ch 9)

---

## Chapter Index

| # | Title | Key Frameworks |
|---|-------|----------------|
| [ch01](chapters/ch01-starting-from-scratch.md) | Starting from Scratch | Start with a feature not a layout, Detail comes later, Work in cycles, Be a pessimist, Choose a personality, Limit your choices, Process of elimination |
| [ch02](chapters/ch02-hierarchy-is-everything.md) | Hierarchy is Everything | Not all elements are equal, Size isn't everything, No grey text on colored backgrounds, Emphasize by de-emphasizing, Labels are a last resort, Visual vs document hierarchy, Balance weight and contrast, Semantics are secondary |
| [ch03](chapters/ch03-layout-and-spacing.md) | Layout and Spacing | Start with too much white space, Spacing and sizing system (~25% rule), You don't have to fill the whole screen, Grids are overrated, Relative sizing doesn't scale, Avoid ambiguous spacing |
| [ch04](chapters/ch04-designing-text.md) | Designing Text | Establish a type scale, Use good fonts, Keep line length in check, Baseline not center, Line-height is proportional, Not every link needs a color, Align with readability, Letter-spacing |
| [ch05](chapters/ch05-working-with-color.md) | Working with Color | Ditch hex for HSL, You need more colors than you think, Define your shades up front, Don't let lightness kill saturation, Hue rotation for brightness, Greys don't have to be grey, Accessible doesn't have to mean ugly, Don't rely on color alone |
| [ch06](chapters/ch06-creating-depth.md) | Creating Depth | Emulate a light source, Use shadows to convey elevation, Shadows can have two parts, Even flat designs can have depth, Overlap elements to create layers |
| [ch07](chapters/ch07-working-with-images.md) | Working with Images | Use good photos, Text needs consistent contrast, Everything has an intended size, Beware user-uploaded content |
| [ch08](chapters/ch08-finishing-touches.md) | Finishing Touches | Supercharge the defaults, Add color with accent borders, Decorate your backgrounds, Don't overlook empty states, Use fewer borders, Think outside the box |
| [ch09](chapters/ch09-leveling-up.md) | Leveling Up | Look for decisions you wouldn't have made, Rebuild your favorite interfaces |

## Topic Index

- **Accent borders** → ch08
- **Accessibility / WCAG contrast** → ch05, ch02
- **Alignment (text)** → ch04
- **All-caps text** → ch04
- **Ambiguous spacing** → ch03
- **Baseline alignment** → ch04
- **Border radius** → ch01
- **Borders (reducing)** → ch08, ch02
- **Buttons** → ch02, ch06, ch03
- **Color blindness** → ch05
- **Color palette** → ch05
- **Color temperature (warm/cool greys)** → ch05
- **Contrast ratio** → ch05
- **Dark backgrounds / panels** → ch02, ch05
- **Decision fatigue** → ch01
- **Depth** → ch06
- **Destructive actions** → ch02
- **Dropdowns** → ch06, ch08
- **Elevation system** → ch06
- **`em` vs `rem` vs `px`** → ch04
- **Empty states** → ch08
- **Flat design** → ch06
- **Fonts (choosing)** → ch04, ch01
- **Font weight** → ch02, ch04
- **Forms** → ch03, ch06, ch08
- **Gradients** → ch08
- **Grayscale design** → ch01
- **Greys** → ch05, ch02
- **Grids** → ch03
- **Headings (`h1`–`h6`)** → ch02
- **Hero images** → ch07
- **HSL / HSB** → ch05
- **Hue rotation** → ch05
- **Icons** → ch02, ch07, ch08
- **Images** → ch07
- **Labels** → ch02
- **Letter-spacing** → ch04, ch09
- **Light source** → ch06
- **Line-height** → ch04
- **Line length / measure** → ch04
- **Links** → ch04, ch08
- **Low fidelity / wireframes** → ch01
- **`max-width`** → ch03, ch04
- **Modals** → ch06
- **Modular scale** → ch04
- **Overlapping elements** → ch06
- **Overlays (image)** → ch07
- **Patterns (background)** → ch08
- **Perceived brightness** → ch05
- **Personality** → ch01
- **Photos / photography** → ch07
- **Responsive design** → ch03
- **Saturation** → ch05
- **Screenshots** → ch07
- **Scales (spacing/sizing)** → ch03
- **Shades (100–900)** → ch05
- **Shadows** → ch06, ch07, ch08
- **Sidebars** → ch03, ch02
- **Spacing** → ch03
- **Systems / systematize everything** → ch01
- **Tables** → ch04, ch08
- **Text over images** → ch07
- **Type scale** → ch04
- **User-uploaded content** → ch07
- **Visual hierarchy** → ch02
- **White space** → ch03
- **x-height** → ch04

## Supporting Files

- [glossary.md](glossary.md) — all key terms with definitions
- [patterns.md](patterns.md) — all techniques and design patterns
- [cheatsheet.md](cheatsheet.md) — thresholds, decision rules, decision trees, tells & smells

---

## Scope & Limits

This skill covers the book content only. For hands-on implementation in your codebase,
combine with project-specific tools. For topics beyond this book, check related skills
or ask the agent directly.

**284 source images were not read.** *Refactoring UI* is a heavily visual book — 208 pages
but only ~19,500 words of prose. The before/after screenshots, the printed spacing and type
scale tables, the shade palettes, the perceived-brightness formula image, and the shadow
examples exist only as images and were not extracted. This skill captures the book's prose,
rules, and every numeric value stated in text; the CSS examples in the chapter files are
reconstructions illustrating those rules, not reproductions of the book's own values.
Consult the book itself for the visual comparisons and its published scale tables.
