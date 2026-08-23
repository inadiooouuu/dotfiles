# Chapter 6: Creating Depth

## Core Idea
Depth comes from one rule — **light comes from above** — plus an **elevation system** of about five shadows chosen by where an element should sit on a virtual z-axis. Flat designs get depth the same way, using color, solid shadows, and overlap instead of blur.

## Frameworks Introduced

- **Emulate a light source**: Creating raised/inset effects requires understanding one fundamental rule: **light comes from above.**
  - When to use: Any element that should feel raised off the page or inset into it.
  - Real-world derivation: On a raised door panel, the **top edge is lighter** (angled toward the sky, receiving more light) and the **bottom edge is darker** (angled away). The only way those edges could be oriented that way is if the panel is raised — so that's how our brains perceive it. On an inset cabinet panel, the reverse: a **shadow at the top** (the lip above blocks the light) and a **lighter bottom edge** (angled upward).
  - **Method**: First figure out what **profile** you want the element to have, then mimic how a light source would interact with that shape.
  - **Raised elements** (e.g. a button with flat top and bottom edges):
    1. Both edges are flat, so you couldn't see both at once. People generally look **slightly downward** at their screens — so for the most natural look, **reveal a little of the top edge and hide the bottom edge**.
    2. The top edge faces upward, so make it **slightly lighter than the face**, using a **top border** or an **inset box shadow with a slight vertical offset**.
    3. **Choose the lighter color by hand** rather than using semi-transparent white — overlaying white can suck the saturation out of the underlying color.
    4. A raised element blocks light from reaching the area below it: add a **small dark box shadow with a slight vertical offset** (you only want the shadow below the element).
    5. **Don't get carried away with the blur radius** — a couple of pixels is plenty. These shadows should have **pretty sharp edges**; look at the shadow cast by the bottom of a wall outlet or a window frame for a real-world reference.
  - **Inset elements** (e.g. a "well" recessed into the page):
    1. Looking slightly downward, **only the bottom lip is visible** — give that edge a slightly lighter color using a **bottom border** or an **inset shadow with a negative vertical offset**.
    2. The area above the well blocks light from the very top: add a **small dark inset box shadow with a slight positive vertical offset**, so it doesn't poke through at the bottom.
    3. Same treatment works for **text inputs and checkboxes**.
  - **Don't get carried away**: Once you can simulate light it's tempting to tinker for hours chasing photo-realism. In practice that produces busy, unclear interfaces. Borrow *some* real-world visual cues; don't try to make things photo-realistic.

- **Use shadows to convey elevation**: Shadows are more than a flashy effect — used thoughtfully they position elements on a **virtual z-axis** to create a meaningful sense of depth.
  - When to use: Deciding any element's shadow.
  - The mapping: **Small shadows with a tight blur radius** make an element feel only slightly raised; **larger shadows with a higher blur radius** make it feel much closer to the user. **The closer something feels to the user, the more it attracts their focus.**
  - Assignments: **small** for a button (noticeable but not dominating the page); **medium** for dropdowns (need to sit a bit further above the rest of the UI); **large** for modal dialogs (you really want to capture attention).
  - **Establishing an elevation system**: Just like color, typography, spacing, and sizing, a fixed set of shadows speeds up your workflow and maintains consistency. **Five options is usually plenty.** Define your **smallest and largest** first, then fill the middle with shadows that increase in size **pretty linearly**.
  - **Combining shadows with interaction**: Shadows also give visual cues during interaction. In a click-and-drag sortable list, adding a shadow to the item on mousedown makes it feel like it pops forward above the others and makes the drag affordance clear. A button can feel **pressed into the page** by switching to a smaller shadow — or removing the shadow altogether.
  - **The hack**: Using shadows meaningfully lets you skip the question entirely. **Don't think about the shadow itself — think about where you want the element to sit on the z-axis, and assign it a shadow accordingly.**

- **Shadows can have two parts**: When you see two shadows combined, they're not random experimentation — each shadow does a specific job.
  - When to use: Any shadow you want to look genuinely refined.
  - **Shadow 1 — larger and softer**: considerable vertical offset, large blur radius. Simulates the shadow **cast behind an object by a direct light source**.
  - **Shadow 2 — tighter and darker**: less vertical offset, smaller blur radius. Simulates the **shadowed area underneath an object where even ambient light has a hard time reaching**.
  - Why it works: Two shadows give far more control than one — you can keep the larger shadow nice and subtle while still making the shadow closest to the element's edges nice and defined.
  - **Accounting for elevation**: As an object gets further from a surface, the small dark ambient-occlusion shadow **slowly disappears** (try it with something on your desk). So make that second shadow **more subtle at higher elevations** — quite distinct at your lowest elevation, and almost or completely invisible at your highest.

- **Even flat designs can have depth**: "Flat design" usually means no shadows, gradients, or other light-mimicking effects — but the most effective flat designs still convey depth, just differently.
  - When to use: Any design committed to a flat aesthetic.
  - **Creating depth with color**: In general (especially with shades of the same color), **lighter objects feel closer and darker objects feel further away.** Make an element **lighter than the background** to feel raised; **darker than the background** to feel inset like a well. Equally applicable to non-flat designs — color is just another tool for conveying distance.
  - **Using solid shadows**: Short, **vertically offset shadows with no blur radius at all**. Makes a card or button stand off the page a little without sacrificing the flat aesthetic.
  - **Overlap elements to create layers**: One of the most effective ways to create depth. Instead of containing a card entirely within another element, **offset it so it crosses the transition between two different backgrounds**. Or make an element **taller than its parent** so it overlaps on both sides. Works on smaller components too — e.g. carousel controls.
  - **Overlapping images**: Great technique, but without care overlapping images clash. Fix: give the images an **"invisible border"** — one that matches the background color — so there's always a gap between images. You keep the appearance of layers with none of the ugly clashing.

## Key Concepts
- **Light comes from above**: The single fundamental rule behind all raised/inset perception.
- **Profile**: The physical shape you're implying (flat-edged button, recessed well) — decided before you pick shadows.
- **Raised element**: Lighter top edge + small dark shadow below.
- **Inset element**: Dark inset shadow at top + lighter bottom lip.
- **Virtual z-axis**: The implied depth ordering shadows place elements on.
- **Elevation system**: A fixed set of ~5 shadows, smallest to largest.
- **Two-part shadow**: Large/soft (direct light) + tight/dark (ambient occlusion).
- **Ambient occlusion**: The dark contact shadow directly under an object; fades as elevation rises.
- **Solid shadow**: Vertically offset, zero blur — flat-design depth.
- **Invisible border**: A border matching the background color, used to separate overlapping images.

## Mental Models
- Think **"where is the light?"** before **"what shadow?"** — pick the profile, then mimic the physics.
- Think of shadow selection as **"what z-index does this element deserve?"** — button < dropdown < modal.
- Think of a refined shadow as **two lights**: one direct, one ambient.
- Think of **lighter = closer, darker = further** for same-hue shades.
- Treat **overlap** as depth you get for free, with no effects at all.

## Anti-patterns
- **Semi-transparent white for the top highlight**: Sucks the saturation out of the underlying color — hand-pick the lighter color instead.
- **Large blur radius on a contact/raised shadow**: Real edge shadows are sharp; a couple of pixels is plenty.
- **Revealing the bottom edge of a raised element**: Contradicts the slightly-downward viewing angle.
- **Chasing photo-realism**: Produces busy, unclear interfaces.
- **Ad-hoc per-element shadows**: No consistency; inventing a shadow every time is the same decision-fatigue problem as inventing a color.
- **Keeping the tight dark shadow strong at high elevation**: Physically wrong — ambient occlusion fades with distance.
- **Assuming flat means depth-less**: Color, solid shadows, and overlap all work.
- **Overlapping images with no separation**: They clash and lose their shapes.

## Reference Tables

Raised vs inset construction:

| Element | Visible edge | Edge treatment | Occlusion shadow |
|---|---|---|---|
| Raised (button) | Top | Lighter than face — top border or inset shadow, slight **positive** vertical offset | Small **dark outer** shadow, slight positive vertical offset (below element only) |
| Inset (well, text input, checkbox) | Bottom lip | Lighter — bottom border or inset shadow, **negative** vertical offset | Small **dark inset** shadow, slight positive vertical offset |

Elevation assignments:

| Elevation | Shadow size / blur | Feels | Use for |
|---|---|---|---|
| Low | Small, tight blur | Slightly raised | Buttons |
| Medium | Medium | Above the UI | Dropdowns |
| High | Large, high blur | Close to the user | Modal dialogs |

Two-part shadow anatomy:

| Part | Offset | Blur | Simulates | At high elevation |
|---|---|---|---|---|
| 1 | Considerable vertical | Large | Shadow cast by direct light | Keep (subtle) |
| 2 | Small vertical | Small | Ambient light blocked under the object | Fade toward invisible |

Flat-design depth techniques:

| Technique | How | Effect |
|---|---|---|
| Color | Lighter than background / darker than background | Raised / inset |
| Solid shadow | Vertical offset, **zero** blur | Off-the-page without gloss |
| Overlap | Cross a background transition; exceed parent height | Layers |
| Invisible border | Border in the background color | Overlapping images without clashing |

## Code Examples

```css
/* Raised button — light from above */
.button {
  background: var(--blue-500);
  box-shadow:
    inset 0 1px 0 hsl(202, 83%, 62%),   /* hand-picked lighter top edge, NOT rgba(white) */
    0 1px 2px hsl(202, 40%, 30%);       /* sharp occlusion shadow below, tiny blur */
}
```
- **What it demonstrates**: Reveal the top edge only, hand-pick the highlight color, keep the blur to a couple of pixels.

```css
/* Inset well / text input */
.well {
  background: var(--grey-100);
  box-shadow:
    inset 0 -1px 0 white,                 /* lighter bottom lip */
    inset 0 1px 2px hsl(215, 16%, 70%);   /* dark inset at the top */
}
```

```css
/* Five-step elevation system, two-part shadows, ambient part fading with height */
:root {
  --shadow-1: 0 1px 2px  hsla(215,25%,27%,.20), 0 1px 1px hsla(215,25%,27%,.24);
  --shadow-2: 0 2px 4px  hsla(215,25%,27%,.16), 0 1px 2px hsla(215,25%,27%,.18);
  --shadow-3: 0 4px 8px  hsla(215,25%,27%,.14), 0 2px 3px hsla(215,25%,27%,.12);
  --shadow-4: 0 8px 16px hsla(215,25%,27%,.12), 0 3px 5px hsla(215,25%,27%,.06);
  --shadow-5: 0 16px 32px hsla(215,25%,27%,.10);  /* ambient part gone entirely */
}
.button   { box-shadow: var(--shadow-1); }
.dropdown { box-shadow: var(--shadow-3); }
.modal    { box-shadow: var(--shadow-5); }
```
- **What it demonstrates**: Fixed set of five, linear growth, and the tight dark shadow weakening then disappearing as elevation rises.

```css
/* Interaction: pressed = lower elevation; dragging = higher */
.button:active   { box-shadow: none; }
.list-item.dragging { box-shadow: var(--shadow-4); }
```

```css
/* Flat depth: solid shadow, and overlapping images that don't clash */
.card-flat { box-shadow: 0 2px 0 hsl(215, 16%, 80%); }  /* zero blur */
.avatar-stack img { border: 3px solid var(--page-bg); } /* invisible border */
```

## Worked Example

**Deciding the shadow for a dropdown — the wrong way and the right way.**

*Wrong:* open the CSS, try `0 2px 4px rgba(0,0,0,.1)`, squint, try `0 4px 12px rgba(0,0,0,.15)`, squint again, settle on whichever looked nicest today. Next week you do the same thing for a popover and get a different value, and now your UI has two dropdown-ish shadows that disagree.

*Right:* skip the shadow question entirely and ask the z-axis question. A dropdown must float above the page content but must **not** compete with a modal for attention. On a five-step elevation ramp that's the middle: `--shadow-3`. Decision made in one step, and every future dropdown, popover, and tooltip gets the same answer.

**Why the modal's shadow drops the second part.** At `--shadow-1` the element is nearly touching the page, so the tight dark shadow — ambient light blocked in the contact gap — is distinct. Lift the same element to modal height and physically that contact gap no longer exists; there's nothing to occlude. So `--shadow-5` keeps only the large soft cast shadow. Keep the tight dark shadow at modal elevation and the modal reads as *stuck to the page* rather than floating above it — the shadow contradicts the elevation it's supposed to communicate.

**Same card, three ways to raise it:**

| Aesthetic | Technique | CSS |
|---|---|---|
| Realistic | Two-part shadow | `box-shadow: var(--shadow-2)` |
| Flat | Solid shadow | `box-shadow: 0 2px 0 var(--grey-300)` |
| No effects at all | Overlap | Offset the card so it straddles the hero/body background transition |

## Key Takeaways
1. Light comes from above — decide the element's profile first, then mimic how light would hit it.
2. Raised: lighter top edge (hand-picked, not transparent white) plus a small sharp dark shadow below. Inset: dark inset shadow at the top plus a lighter bottom lip.
3. Keep occlusion blur radii tiny — real contact shadows have sharp edges. Don't chase photo-realism.
4. Define an elevation system of about five shadows: smallest and largest first, then fill in roughly linearly.
5. Pick shadows by asking where the element belongs on the z-axis: button low, dropdown medium, modal high.
6. Refined shadows have two parts — large/soft for direct light, tight/dark for ambient occlusion — and the tight part must fade as elevation rises.
7. Use shadows as interaction feedback: bigger while dragging, smaller or none while pressed.
8. Flat designs get depth from lighter-is-closer color, zero-blur solid shadows, and overlapping layers.
9. Give overlapping images an invisible border in the background color so they don't clash.

## Connects To
- **Ch 1 (Starting from Scratch)**: The elevation system is another instance of "Limit your choices" / "Systematize everything" (box shadows appear on that list).
- **Ch 2 (Hierarchy is Everything)**: "The closer something feels to the user, the more it attracts focus" makes elevation a hierarchy tool.
- **Ch 5 (Working with Color)**: Hand-picking the lighter top edge and using lighter/darker shades for flat depth both draw on the shade ramps; the saturation-suck warning is the same effect as transparent-white text.
- **Ch 8 (Finishing Touches)**: "Use fewer borders" recommends box shadows as a border replacement.
- **Ch 7 (Working with Images)**: Inner box shadow is the recommended fix for user-uploaded image background bleed.
- **Material Design elevation**: The same z-axis-to-shadow mapping, arrived at independently.
