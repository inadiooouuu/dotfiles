# Cheatsheet — Refactoring UI

## Thresholds & defaults

| Thing | Value |
|---|---|
| Spacing/type scale base | 16px (divides well, browser default) |
| Adjacent scale values | ≥ ~25% apart |
| Line length (measure) | 45–75 characters = 20–35em |
| Line-height, large headline | 1 |
| Line-height, narrow body | ~1.5 |
| Line-height, wide body | up to 2 |
| Font weights in UI | normal 400–500, heavy 600–700; never < 400 |
| Text colors | 2–3 (dark / grey / lighter grey) |
| Greys in palette | 8–10 shades |
| Shades per primary/accent | 5–10 (9 divides best: 100/500/900) |
| Total colors, complex UI | up to ~10 × 5–10 shades |
| Shadows in elevation system | ~5 |
| Hue rotation budget | 20–30° max |
| Gradient hue spread | ≤ ~30° |
| WCAG contrast | 4.5:1 normal (<~18px), 3:1 large |
| Font directory filter | 10+ styles (cuts ~85% of Google Fonts) |
| Icon upscale limit | Don't. 16–24px icons break at 3–4× |
| Mobile-first canvas | ~400px |

## Decision rules

- **New app idea?** Design a *feature*, not the shell — the shell isn't decidable yet.
- **Early stage?** Grayscale. Color hides weak hierarchy; grayscale forces a real one.
- **Deciding a value twice?** Make it a system. Then decide by process of elimination (guess, test both neighbors).
- **Need more emphasis?** De-emphasize the competition instead.
- **Reaching for a bigger font size?** Use weight or color first.
- **De-emphasizing text on a color?** Same hue, adjust saturation + lightness. Never grey, never transparent white.
- **Solid icon feels too heavy?** Lower its contrast. **1px border too faint?** Increase its width, keep the soft color.
- **About to write `label: value`?** Try no label → combined ("12 left in stock") → de-emphasized label → emphasized label (spec sheets only).
- **Destructive action?** Give it a tier by *importance*. Big/red/bold belongs on the confirmation step.
- **Layout feels cramped?** You added space. Start over with too much and remove.
- **Element has an optimal width?** Fixed width + `max-width`. Only percentages when you *want* scaling.
- **Group unclear?** More space around the group than within it.
- **Type scale in `em`?** Switch to rem/px — nesting computes 17.5px off your scale.
- **Mixed font sizes on one line?** `align-items: baseline`.
- **Link-dense UI?** Weight or darker color; hover-only for ancillary links.
- **Working in hex?** Switch to HSL. Browsers don't speak HSB.
- **Need a shade?** Take it from the pre-defined ramp. Never `lighten()`/`darken()`.
- **Shade looks washed out?** Raise saturation — it weakens near 0%/100% lightness.
- **Already at 100% saturation and need darker?** Rotate hue toward 0°/120°/240°. Lighter → 60°/180°/300°.
- **White-on-color too dark to be non-focal?** Flip the contrast: dark colored text on light colored background.
- **Colored text on a colored panel won't hit 4.5:1?** Rotate hue toward cyan/magenta/yellow, don't approach white.
- **Encoding status/trend/category?** Add a second channel (icon, or contrast instead of hue).
- **Picking a shadow?** Ask what z-axis position it deserves, not what shadow looks nice.
- **Shadow at high elevation?** Drop the tight dark part — ambient occlusion fades with distance.
- **Flat aesthetic?** Lighter = closer, darker = further; zero-blur solid shadows; overlap.
- **Text over a photo won't read?** Fix the image, not the text.
- **Icon too small for the space?** Enclose it in a shape. Never scale it up.
- **Screenshot too big for the space?** Reshoot smaller, crop partially, or draw a simplified UI. Never shrink 70%.
- **User-uploaded images?** Fixed container + `cover`. Inner shadow for bleed, never a border.
- **Design feels plain?** Supercharge defaults → accent border → decorate background. In that order — cheapest first.
- **About to add a border?** Try box shadow, two background colors, or more spacing.
- **Component feels boring but correct?** Ask what it actually has to be. A dropdown is just a floating box.
- **Feature depends on user content?** Design the empty state; hide tabs/filters that do nothing.

## Decision trees

**Text over an image won't read**
- Need global consistency, don't mind flattening the image
  - Light text → black overlay
  - Dark text → white overlay
- Want more control → lower image contrast (then compensate brightness)
- Want it to match brand color → colorize: lower contrast → desaturate → solid fill, multiply
- Want to keep the image's dynamics → text shadow, large blur, **no offset**
- Best result → combine a gentler overlay/contrast reduction *with* the text shadow

**Separating two elements**
- Different background colors already? → no border needed, done
- Element differs in color from background? → box shadow
- Can you just move them apart? → extra spacing (adds no UI at all)
- None of the above → border, as a last resort

**Element needs to feel raised or inset**
- Realistic aesthetic → light-from-above: lighter visible edge + small sharp dark shadow (raised: top edge, shadow below; inset: bottom lip, inset shadow above)
- Needs z-axis meaning → assign from the elevation ramp (button low / dropdown medium / modal high)
- Flat aesthetic → lighter-than-background, zero-blur solid shadow, or overlap

## Trade-off matrices

Type scale approaches:

| Approach | Speed | Fractional values | Enough sizes for UI |
|---|---|---|---|
| Linear (4px multiples) | Slow (doesn't disambiguate) | No | n/a |
| Modular (4:5, 2:3, 1:1.618) | Fast | **Yes — a problem** | **No** |
| Hand-crafted | Fast | No | Yes |

Brightness levers:

| Lever | Keeps intensity | Range |
|---|---|---|
| Lightness | No (moves toward white/black) | Full |
| Hue rotation | **Yes** | 20–30° only |
| Saturation | — | Required compensation at extremes |

## Tells & smells

- Every pixel value from 10px to 24px appears somewhere → no type system.
- 35 slightly different blues → `lighten()`/`darken()` on the fly.
- Text looks dull, washed out, or disabled → transparent white on a colored background.
- Light and dark shades look flat → saturation not raised away from 50% lightness.
- Darkest yellow looks brown → adjusted lightness without rotating hue.
- Modal looks stuck to the page → kept the tight ambient shadow at high elevation.
- Card is wider on medium screens than large → grid columns instead of `max-width`.
- Sidebar text wraps at some widths and looks bloated at others → fluid sidebar; make it fixed.
- Headline at 2.5em is huge on mobile → relative sizing across breakpoints.
- User types into the wrong form field → ambiguous spacing; enlarge the between-group gap.
- 4px text in a screenshot → shrunk a full-size capture.
- Favicon is mush → let the browser downscale a large logo.
- Icon next to text steals attention → heavy solid icon at full contrast.
- Nothing on the page looks important → everything competing; de-emphasize secondary and tertiary.
- Section title dominates its own section → styled the `h1` because it's an `h1`.
- Design looks busy and cluttered → too many borders.
- Excited new user sees a blank screen → empty state was an afterthought.
- You admired a design but learned nothing → didn't ask what the designer did that you wouldn't have.
