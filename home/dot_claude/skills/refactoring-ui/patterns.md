# Patterns & Techniques — Refactoring UI

## Feature-First Design
**When to use**: Starting any new product or app idea.
**How**: Pick one concrete feature. List the elements it actually requires. Design exactly that. The shell (nav, container, logo) emerges after a few features exist.
**Trade-offs**: You defer global layout decisions — which is the point, since they're undecidable early. (Ch 1)

## Grayscale-First
**How**: Design in grayscale so spacing, contrast, and size carry all the hierarchy. Introduce color only once the hierarchy holds.
**Trade-offs**: Harder up front; produces a clearer interface that color can only improve. (Ch 1)

## Constrained-System Design
**When to use**: Any property you've decided twice.
**How**: Pre-pick a small set of values (8–10 color shades, a type scale, a spacing scale, ~5 shadows). Choose from the set only.
**Trade-offs**: Front-loaded work; kills decision fatigue and enforces consistency. (Ch 1, Ch 3–6)

## Process of Elimination
**How**: Guess the best value from your scale. Test the values on either side. Usually two of the three are obviously wrong. If an outer value wins, re-run with it as the new middle.
**Trade-offs**: Requires a scale to exist first; near-instant decisions once it does. (Ch 1)

## Emphasize by De-emphasizing
**When to use**: An element won't stand out and there's nothing left to add to it.
**How**: Soften the competing elements — lighter color on inactive nav items; remove a sidebar's background color entirely.
**Trade-offs**: Counterintuitive; almost always better than escalating emphasis. (Ch 2)

## Same-Hue De-emphasis
**When to use**: De-emphasizing text on colored or image backgrounds.
**How**: Keep the background's hue; adjust saturation and lightness until the text recedes.
**Trade-offs**: Requires a hand-picked color per background. Beats transparent white, which looks washed out and bleeds over images. (Ch 2)

## Weight/Contrast Counterbalance
**How**: Soften a heavy element (solid icon) by lowering its contrast. Strengthen a low-contrast element (1px border) by increasing its width.
**Trade-offs**: Two independent dials for one perceptual result. (Ch 2)

## Labels Escalation Ladder
**How**: (1) No label — format or context identifies the data. (2) Combine label into value: "12 left in stock". (3) De-emphasized label for scannable dashboards. (4) Emphasized label only on spec sheets where users scan for the label.
**Trade-offs**: Each rung buys hierarchy at some cost in explicitness. (Ch 2)

## Action Hierarchy Tiers
**How**: Primary — solid high-contrast background. Secondary — outline or low-contrast background. Tertiary — styled as a link. Destructive actions get their tier from importance, not severity; save big/red/bold for a confirmation step where it *is* primary.
**Trade-offs**: Less semantically literal, far less busy. (Ch 2)

## Remove-Don't-Add White Space
**How**: Start with far too much space, then remove until satisfied.
**Trade-offs**: Feels wasteful; adding space stops at "not actively bad" instead of "great". Dense UIs are a deliberate exception. (Ch 3)

## Non-Linear Spacing Scale
**How**: Start from 16px. Build with factors and multiples. Keep adjacent values ≥ ~25% apart; pack the small end, spread the large end.
**Trade-offs**: Fewer options than a 4px grid, far faster decisions. (Ch 3)

## Fixed Sidebar + Flex Content
**When to use**: Any element with an optimal width sitting beside one that benefits from all remaining space.
**How**: Fixed px width on the sidebar (sized for its contents); `flex: 1` on the content.
**Trade-offs**: Leaves the grid; avoids both the too-wide and below-minimum failures of percentage columns. (Ch 3)

## Max-Width, Shrink-On-Demand
**How**: Give an element a `max-width` at its optimal size; let it shrink only when the viewport is narrower.
**Trade-offs**: Replaces per-breakpoint column juggling and prevents the absurd medium-wider-than-large bug. (Ch 3)

## Independent Responsive Scaling
**How**: Size each element per breakpoint. Large elements shrink faster than small ones. Inside components, make padding proportionally more generous at large sizes and tighter at small ones.
**Trade-offs**: More values to maintain; proportional `em` scaling just reads as zoom. (Ch 3)

## Proximity Grouping
**How**: Always leave more space *around* a group than *within* it.
**Trade-offs**: None — it replaces borders and backgrounds with nothing at all. (Ch 3)

## Hand-Crafted Type Scale
**How**: Pick sizes by hand in px or rem. Align with the spacing scale. Never `em` — nesting computes sizes off your scale (1.25em then .875em = 17.5px).
**Trade-offs**: No mathematical elegance; no subpixel rounding bugs and no missing sizes. (Ch 4)

## Font Selection Heuristics
**How**: Neutral sans-serif or the system font stack; filter directories to 10+ styles; sort by popularity; avoid condensed short-x-height faces for UI text; inspect sites you admire.
**Trade-offs**: Safe rather than distinctive — buys time while your eye develops. (Ch 4)

## Measure Control
**How**: 45–75 characters per line, i.e. `max-width: 20–35em`. Keep paragraph width constrained even when the surrounding content area must be wider.
**Trade-offs**: Different widths within one content area looks odd in the file, more polished on screen. (Ch 4)

## Baseline Alignment
**How**: `align-items: baseline` for any line mixing font sizes.
**Trade-offs**: None. Centering offsets baselines and reads as sloppy when text is close together. (Ch 4)

## Proportional Line-Height
**How**: Inversely proportional to font size, proportional to line length. Large headlines can use 1; narrow body ~1.5; wide body up to 2.
**Trade-offs**: More values than one global setting; fixes both airy headlines and lost readers. (Ch 4)

## Letter-Spacing Adjustment
**How**: Decrease on wide-spaced families used as headlines. Increase on all-caps text. Otherwise leave it alone. Never try to rescue a headline font at small sizes with extra tracking.
**Trade-offs**: Two narrow exceptions to "trust the type designer". (Ch 4)

## HSL Shade Ramp (100–900)
**How**: Pick base 500 (works as a button background), then 900 (text) and 100 (background tint), then bisect to 700/300, then fill 800/600/400/200. Raise saturation as lightness moves away from 50%.
**Trade-offs**: Real setup cost; replaces `lighten()`/`darken()` and its 35 near-identical blues. (Ch 5)

## Hue Rotation for Brightness
**How**: Rotate toward 60°/180°/300° to lighten, toward 0°/120°/240° to darken. Cap at 20–30°. Combine with lightness adjustment.
**Trade-offs**: Only lever available at 100% saturation; overshoot reads as a different color. (Ch 5)

## Saturated Greys
**How**: Saturate the grey ramp with blue (cool) or yellow/orange (warm). Increase saturation at both ends to hold the temperature.
**Trade-offs**: Slight commitment to a temperature; true grey looks lifeless. (Ch 5)

## Accessible Color Without Ugliness
**How**: Flip the contrast — dark colored text on a light colored background instead of light on dark. For colored text on colored backgrounds, rotate the hue toward cyan/magenta/yellow to gain contrast without approaching white.
**Trade-offs**: Resolves the WCAG-vs-hierarchy conflict; requires per-case hand-picking. (Ch 5)

## Redundant Encoding
**How**: Never let color be the only signal. Add icons for positive/negative; distinguish graph lines by contrast (light vs dark) rather than distinct hues.
**Trade-offs**: Slightly more visual elements; usable by colorblind users. (Ch 5)

## Light-From-Above Simulation
**How**: Raised — reveal a hand-picked lighter top edge, hide the bottom, add a small dark shadow below with a tiny blur. Inset — dark inset shadow at the top, lighter bottom lip.
**Trade-offs**: Never use transparent white for the highlight (it desaturates the underlying color). Stop well short of photo-realism. (Ch 6)

## Elevation System
**How**: Define ~5 shadows, smallest and largest first, filled roughly linearly. Assign by z-axis position: button low, dropdown medium, modal high. Use elevation changes as interaction feedback (bigger while dragging, smaller/none while pressed).
**Trade-offs**: Replaces "what shadow?" with "what elevation?" (Ch 6)

## Two-Part Shadow
**How**: Large soft shadow (considerable offset, large blur) for cast light + tight dark shadow (small offset, small blur) for ambient occlusion. Fade the tight part toward invisible as elevation rises.
**Trade-offs**: Two values per elevation step; far more control than one shadow. (Ch 6)

## Flat Depth
**How**: Lighter-than-background = raised, darker = inset. Zero-blur solid shadows. Overlap elements across background transitions or beyond a parent's bounds. Give overlapping images an invisible border in the background color.
**Trade-offs**: Keeps a flat aesthetic while still reading as layered. (Ch 6)

## Image Dynamics Reduction
**When to use**: Text over a photo won't read at any color.
**How**: Black overlay for light text / white overlay for dark text; lower image contrast (compensate brightness); colorize (lower contrast → desaturate → multiply fill); text shadow as a no-offset glow. Combine the last with any other so each can be gentler.
**Trade-offs**: Overlays and colorizing flatten the whole image; text shadow is local but only helps under text. (Ch 7)

## Intended-Size Discipline
**How**: Don't scale up 16–24px icons — enclose them in a shape with a background color. Don't shrink full screenshots — reshoot at a smaller viewport, crop partially, or draw a simplified UI. Redraw simplified marks at small target sizes, especially favicons.
**Trade-offs**: More assets to produce; you control the compromises instead of the browser. (Ch 7)

## User-Upload Containment
**How**: Fixed container + `background-size: cover` + centered. Prevent background bleed with a subtle inner box shadow (or semi-transparent inner border), never a border.
**Trade-offs**: Crops user content; protects the layout. Borders clash with the image's own colors. (Ch 7)

## Supercharge the Defaults
**How**: Icon bullets instead of dots. Oversized colored quote marks. Weight/color/thick-underline treatment on links. Custom checkbox and radio states in a brand color.
**Trade-offs**: Near-zero effort; adds no new elements. (Ch 8)

## Accent Borders
**How**: A colored rectangle on the top of a card, the left of an active nav item or alert, under a headline, or across the whole layout.
**Trade-offs**: Requires no design talent; single highest polish-per-line ratio in the book. (Ch 8)

## Background Decoration
**How**: Change the background color; add a slight gradient between hues ≤ ~30° apart; add a low-contrast repeating pattern (whole surface or one edge); place simple geometric shapes or pattern chunks.
**Trade-offs**: Keep contrast low or it competes with content. (Ch 8)

## Designed Empty States
**How**: Illustration or image, emphasized call-to-action, and hide supporting UI (tabs, filters, sort) that does nothing until content exists.
**Trade-offs**: An extra screen to design; it's the user's first impression. (Ch 8)

## Border Reduction
**How**: Replace borders with a box shadow (needs a background color difference), two slightly different background colors, or simply more spacing. If you already have differing backgrounds *and* a border, drop the border.
**Trade-offs**: Less explicit separation, much less clutter. (Ch 8)

## Component Reimagination
**How**: Dropdowns can have sections, multiple columns, supporting text, icons. Non-sortable table columns can merge for hierarchy, and cells can hold images and color. Radio groups can be selectable cards.
**Trade-offs**: Diverges from convention; sortability is the test for whether a table column must stand alone. (Ch 8)

## Rebuild-and-Diagnose
**How**: Recreate an interface you admire from observation, devtools closed. Then diagnose every difference from the original — that list is your curriculum.
**Trade-offs**: Slow; the only reliable way to train the eye. Opening devtools destroys the exercise. (Ch 9)
