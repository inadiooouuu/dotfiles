# Chapter 7: Working with Images

## Core Idea
Bad photos ruin good designs. Text over an image fails because the **image** is too dynamic, not because the text color is wrong — so reduce the image's dynamics. And **everything has an intended size**: icons, screenshots, and logos all degrade when scaled away from the size they were drawn for, in *both* directions.

## Frameworks Introduced

- **Use good photos**: Bad photos will ruin a design even if everything else looks great.
  - When to use: Any design that needs photography.
  - Two options only:
    1. **Hire a professional photographer** — if you need very specific photos. Great photos aren't about an expensive camera; they're about lighting, composition, and color, which take years to develop.
    2. **Use high quality stock photography** — if your needs are more generic. Plenty of paid resources, and free ones like **Unsplash**.
  - **Hard rule**: Don't design using placeholder images and expect to swap in smartphone photos later. **It never works.**

- **Text needs consistent contrast**: When a headline over a hero image is unreadable no matter what color you try, **the problem isn't the text, it's the image.**
  - When to use: Any text over a photograph.
  - Diagnosis: Photos are very dynamic — lots of really light areas and really dark areas. White text looks great in the dark areas and gets lost in the light ones; dark text is the reverse. The fix is to **reduce the dynamics in the image** so contrast between text and background is more consistent.
  - **Four techniques**:
    1. **Add an overlay** — a semi-transparent overlay over the background image. A **black overlay** tones down the light areas and helps **light text** stand out; a **white overlay** brightens the dark areas and helps **dark text** stand out. Compromise: you're lightening or darkening the *whole* image, not just the problem areas.
    2. **Lower the image contrast** — more control than an overlay. Lowering contrast changes how light or dark the image feels overall, so **adjust the brightness to compensate**.
    3. **Colorize the image** — tint the image with a single color. Some photo editors have this as a first-class feature; if not, three steps: (1) **lower the image contrast** to balance things out, (2) **desaturate** the image to remove existing color, (3) **add a solid fill using the "multiply" blend mode**. Bonus: a great way to make a background image pair more nicely with your existing brand colors.
    4. **Add a text shadow** — preserves more of the image's dynamics by increasing contrast **only where you need it most**. Make it look like a **subtle glow rather than an actual shadow**: use a **large blur radius and no offset**. Still reduce the overall image contrast, but combining the two means you can reduce it less.

- **Everything has an intended size**: Everyone knows scaling bitmaps *up* is bad — but that's not the only way scaling goes wrong, even when you think you're playing it safe.
  - When to use: Any time you resize an icon, screenshot, or logo.
  - **Don't scale up icons**: Vector images don't degrade in quality when enlarged, but icons **drawn at 16–24px** never look professional blown up to **3× or 4×** their intended size — they lack detail and feel disproportionately **"chunky"**. Fix: if small icons are all you have, **enclose them inside another shape and give the shape a background color** — keeping the icon near its intended size while still filling the larger space.
  - **Don't scale down screenshots**: Shrinking a full-size screenshot by 70% crams way too much detail into far too little space — the 16px font in your app becomes a **4px font**, and visitors squint with their eyeballs two inches from the screen. Three fixes, in order of preference: (1) take the screenshot at a **smaller screen size** (e.g. your tablet layout) and reserve a lot of space for it so you don't have to shrink it much; (2) take a **partial screenshot** so you can show it in less space without scaling; (3) if you really must fit a whole-app screenshot into a tight space, **draw a simplified version of the UI** with details removed and small text replaced by simple lines — it still communicates the big-picture design without tempting visitors to read the details.
  - **Don't scale down icons either**: Icons intended for larger sizes look **choppy and fuzzy** when scaled down. The most extreme case is **favicons**: shrink a logo drawn at 128px to 16px and it turns to mush as the browser tries to render all that detail in a tiny square. Fix: **redraw a super simplified version of the logo at the target size**, so **you** control the compromises instead of leaving them to the browser.

- **Beware user-uploaded content**: With user-uploaded images you lose the luxury of fine-tuning contrast, adjusting colors, or cropping the perfect frame. You're always at your users' mercy to some extent, but two defenses help.
  - When to use: Avatars, listing photos, any user-supplied imagery.
  - **Control the shape and size**: Displaying user images at their intrinsic aspect ratio really throws off a layout, especially with many images on screen at once. Instead, **center their images inside fixed containers, cropping out anything that doesn't fit** — easy with CSS by making the image a **background image** and setting **`background-size: cover`**.
  - **Prevent background bleed**: When a user's image has a background color similar to your UI background, the two bleed together and the image loses its shape. Don't fix this with a border — **use a subtle inner box shadow**. Borders often clash with the colors in the image, while **most people will barely even realize the shadow is there**. If you don't like the slight inset look, a **semi-transparent inner border** works great too.

## Key Concepts
- **Dynamics (of an image)**: The spread between its lightest and darkest areas — the actual cause of inconsistent text contrast.
- **Overlay**: A semi-transparent black or white layer over an image to compress its dynamics.
- **Colorize**: Lower contrast → desaturate → solid fill with multiply blend mode.
- **Text shadow as glow**: Large blur radius, no offset — localized contrast only where text sits.
- **Intended size**: The size an icon or logo was drawn for; quality degrades scaling either direction.
- **Chunky**: How a 16–24px icon reads when blown up 3–4×.
- **Simplified UI drawing**: A detail-stripped redraw of a screenshot for tight spaces.
- **Favicon redraw**: Hand-simplifying a logo at 16px rather than letting the browser downscale.
- **`background-size: cover`**: The mechanism for normalizing user-uploaded image shape.
- **Background bleed**: A user image's background merging with your UI background, losing the image's edges.

## Mental Models
- When text over an image won't read, **fix the image, not the text**.
- Think of every icon and logo as having **one size it was drawn for** — scaling in either direction is a compromise you should control, not delegate.
- Think of an overlay as a **blunt instrument** and a text shadow as a **scalpel** — use both together to reduce each one's cost.
- Treat user uploads as **untrusted input for layout**: crop them into a container you control.
- Prefer a **shadow over a border** when separating an image from its background — shadows don't clash with the image's colors.

## Anti-patterns
- **Placeholder images now, smartphone photos later**: It never works.
- **Recoloring the text to fix a hero headline**: The text was never the problem.
- **Lowering image contrast without compensating brightness**: The image drifts too light or too dark overall.
- **Offset text shadows over photos**: Reads as a drop shadow; you want a subtle glow (large blur, no offset).
- **Blowing 16–24px icons up 3–4×**: Chunky and detail-starved. Enclose them in a shape instead.
- **Shrinking a full-size screenshot 70%**: 16px app text becomes 4px; unreadable and inviting squinting.
- **Downscaling a 128px logo into a 16px favicon**: Turns to mush.
- **Rendering user uploads at intrinsic aspect ratio**: Wrecks the layout, especially in grids.
- **Bordering user-uploaded images**: Borders clash with the image's own colors — use an inner shadow.

## Reference Tables

Fixing text over an image:

| Technique | How | Preserves image dynamics? | Cost |
|---|---|---|---|
| Black overlay | Semi-transparent black | No | Whole image darkened; helps **light** text |
| White overlay | Semi-transparent white | No | Whole image lightened; helps **dark** text |
| Lower contrast | Reduce image contrast | Partially | Must adjust brightness to compensate |
| Colorize | Lower contrast → desaturate → solid fill, multiply | No | Loses original color; pairs with brand color |
| Text shadow | Large blur, **no** offset | Yes, mostly | Only helps where text sits |

Scaling rules:

| Asset | Drawn at | Wrong move | Right move |
|---|---|---|---|
| Icon | 16–24px | Scale up 3–4× | Enclose in a shape with a background color |
| Screenshot | Full desktop | Shrink 70% | Screenshot at tablet size; or partial crop; or simplified UI drawing |
| Icon | Large | Scale down | Redraw simplified at target size |
| Logo | 128px | Let the browser downscale to 16px | Redraw a simplified favicon at 16px |

User-uploaded content defenses:

| Problem | Fix | Why not the obvious alternative |
|---|---|---|
| Arbitrary aspect ratios break layout | Fixed container + `background-size: cover`, centered | — |
| Image background bleeds into UI background | Subtle **inner** box shadow (or semi-transparent inner border) | Borders clash with the image's colors; nobody notices the shadow |

## Code Examples

```css
/* Normalize user-uploaded images into a container you control */
.avatar {
  width: 64px; height: 64px; border-radius: 9999px;
  background-image: url(user-upload.jpg);
  background-size: cover;
  background-position: center;
  box-shadow: inset 0 0 0 1px hsla(215, 25%, 27%, .1);  /* stops background bleed */
}
```
- **What it demonstrates**: `cover` + centering crops arbitrary aspect ratios; the inner shadow defines the edge without a clashing border.

```css
/* Hero text over a photo: reduce the image's dynamics, then add localized contrast */
.hero {
  background-image:
    linear-gradient(hsla(0,0%,0%,.45), hsla(0,0%,0%,.45)),  /* black overlay */
    url(hero.jpg);
  background-size: cover;
  filter: none;                       /* contrast reduction done in the asset itself */
}
.hero h1 {
  color: white;
  text-shadow: 0 0 24px hsla(0,0%,0%,.5);  /* glow: large blur, NO offset */
}
```
- **What it demonstrates**: Overlay for global consistency plus a no-offset text shadow for local contrast, so the overlay can be lighter than it would need to be alone.

```css
/* Small icon in a large space — enclose, don't scale up */
.feature-icon {
  width: 64px; height: 64px;               /* the shape fills the space */
  display: grid; place-items: center;
  background: var(--blue-100);
  border-radius: 12px;
}
.feature-icon svg { width: 24px; height: 24px; }  /* the icon stays at intended size */
```

## Worked Example

**Colorizing a hero image to match brand color — the three-step recipe.**

Starting point: a stock photo of an office, full of warm browns and a bright window blowing out the top-left corner. Your headline is white; it disappears against the window and reads fine everywhere else. Every text color you try fails somewhere, because the image spans near-black to near-white.

Do it on the image, in this order:

1. **Lower the contrast.** Compress the range so the blown-out window comes down toward the midtones. The image now feels flat and slightly grey — expected.
2. **Desaturate.** Strip the warm browns out entirely. You now have a low-contrast greyscale photo — a neutral substrate.
3. **Add a solid fill in multiply blend mode**, using your brand's `--blue-700`. Multiply darkens by the fill, so the whole photo takes on the blue while retaining its luminance structure.

Result: consistent contrast for white text across the entire frame, *and* a hero that matches the rest of the product's color instead of fighting it. If the top-left is still marginally bright, add the no-offset text shadow rather than pushing the fill darker — that keeps the image from turning into a flat blue rectangle.

**Then the favicon.** Your logo is a detailed mark drawn at 128px: a monogram inside a ring with a small notch. Ship it as a 16px favicon and the browser averages the ring, the notch, and the monogram into three grey pixels of mush. Instead, open a 16×16 canvas and redraw: drop the ring, drop the notch, keep the monogram's single strongest stroke, snap it to whole pixels. It is no longer "the logo, small" — it is a deliberate 16px mark that reads instantly in a tab. You made the compromises; the browser didn't.

## Key Takeaways
1. Bad photography ruins otherwise good design — hire a professional or use quality stock (e.g. Unsplash). Never plan to swap in your own photos later.
2. When text over an image won't read, the image is too dynamic. Fix the image.
3. Four levers, combinable: overlay (black for light text, white for dark text), lower contrast (compensate brightness), colorize (lower contrast → desaturate → multiply fill), text shadow (large blur, no offset).
4. Icons drawn at 16–24px look chunky when enlarged — enclose them in a shape instead of scaling them up.
5. Never shrink a full screenshot to fit: screenshot at a smaller viewport, crop a partial view, or draw a simplified UI.
6. Redraw simplified marks at small target sizes — especially favicons — instead of letting the browser downscale.
7. Crop user uploads into fixed containers with `background-size: cover`, and prevent background bleed with a subtle inner shadow rather than a border.

## Connects To
- **Ch 2 (Hierarchy is Everything)**: The transparent-white-text failure over images is the same problem diagnosed in "Don't use grey text on colored backgrounds".
- **Ch 5 (Working with Color)**: Colorizing uses a solid fill from your palette; overlays are lightness manipulation; desaturation is the saturation axis.
- **Ch 6 (Creating Depth)**: The inner box shadow fix and the "invisible border" for overlapping images are depth techniques applied to imagery.
- **Ch 8 (Finishing Touches)**: "Decorate your backgrounds" is the low-cost alternative when you have no good photography at all.
- **CSS `background-size: cover`, `mix-blend-mode: multiply`, `text-shadow`**: The native implementations of these techniques.
