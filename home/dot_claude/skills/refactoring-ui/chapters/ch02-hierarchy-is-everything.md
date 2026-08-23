# Chapter 2: Hierarchy is Everything

## Core Idea
Visual hierarchy — how important elements *appear* relative to one another — is the single most effective tool for making something feel "designed", and it has almost nothing to do with superficial styling. Most of the work is **de-emphasizing** what doesn't matter, not amplifying what does.

## Frameworks Introduced

- **Not all elements are equal**: When everything competes for attention the UI feels noisy and chaotic. Deliberately de-emphasize secondary and tertiary information and the result is immediately more pleasing — with the color scheme, font choice, and layout unchanged.
  - When to use: Any interface that "looks bad" but you can't say why.
  - How: Classify every element as primary / secondary / tertiary, then push secondary and tertiary *down* before touching primary.
  - Why it works: "Looks good" is largely a hierarchy property, not an artistic-talent property.

- **Size isn't everything**: Relying too much on font size to control hierarchy produces primary content that's too large and secondary content that's too small.
  - When to use: Whenever your instinct is to change a font size to signal importance.
  - How: Use **font weight** or **color** to do the same job. Bolder primary text lets you use a more reasonable font size and often communicates importance better anyway. A softer color for supporting text signals "secondary" while sacrificing less readability than a tiny font size.
  - Constraints the book commits to: two or three text colors, and two font weights.

- **Don't use grey text on colored backgrounds**: Grey-on-white works because the real effect is *reduced contrast*, not "light grey".
  - When to use: De-emphasizing text on any colored or image background.
  - How: Hand-pick a new color based on the background — keep the **same hue**, then adjust **saturation** and **lightness** until it looks right.
  - Failure mode: White text at reduced opacity. It does reduce contrast, but the text looks dull, washed out, sometimes even disabled — and over an image or pattern, the background shows *through* the text.

- **Emphasize by de-emphasizing**: When the main element isn't standing out and there's nothing left to add to it, de-emphasize what competes with it.
  - When to use: You've already tried making the target element pop and it still doesn't.
  - How (element scale): Give the inactive nav items a softer color so they recede — rather than pushing the active item further.
  - How (layout scale): If a sidebar competes with the main content, *remove* its background color and let the content sit directly on the page background.

- **Labels are a last resort**: Displaying data as naive `label: value` gives every piece of data equal emphasis, making hierarchy impossible. (Not about form fields — "put down the accessibility pitchfork".)
  - When to use: Presenting data, especially data from a database.
  - How — the escalation ladder:
    1. **No label at all** — format often identifies the data (`janedoe@example.com` is obviously an email, `(555) 765-4321` a phone number, `$19.99` a price). Context often does too ("Customer Support" under a name in an employee directory is clearly the department).
    2. **Combine label and value** — "In stock: 12" becomes "12 left in stock"; "Bedrooms: 3" becomes "3 bedrooms". One unit, styleable as one unit.
    3. **Label as supporting content** — when you genuinely need it (dashboards, multiple similar scannable metrics): de-emphasize the label with smaller size, reduced contrast, lighter weight, or a combination. The data is what matters.
    4. **Emphasize the label** — only when you *know* the user is scanning for the label, as on information-dense technical specification pages. Someone looking for a phone's dimensions scans for "depth", not "7.6mm". Even then don't crush the data: a darker color for the label and a slightly lighter one for the value is usually enough.

- **Separate visual hierarchy from document hierarchy**: Pick elements for semantic purposes; style them however the visual hierarchy requires.
  - When to use: Any time you reach for `h1`–`h6` in an application UI.
  - How: An `h1` for a "Manage Account" page title is semantically right — but don't let the tag make you size it big. Section titles usually act more like *labels* than headings; the section's content should be the focus. Taken to the extreme, include the title in markup for accessibility and hide it visually when the content speaks for itself.
  - Why it works: Browser default sizing (`h1` large → `h6` small) suits document-style content like articles and docs; it actively misleads in app UIs.

- **Balance weight and contrast**: Bold text feels emphasized because it covers more surface area — more pixels are text rather than background. That surface-area/hierarchy relationship generalizes beyond text.
  - **Contrast compensates for weight**: Icons (especially solid ones) are heavy and cover a lot of surface area, so an icon next to text feels emphasized. You can't change an icon's weight, so de-emphasize it by lowering its contrast — give it a softer color. Reducing contrast acts as a counterbalance, making heavy elements feel lighter without changing their weight.
  - **Weight compensates for contrast**: Increasing weight adds emphasis to low-contrast elements. When a thin 1px border is too subtle in a soft color, but darkening it makes the design harsh and noisy, make the border **wider** instead — emphasis without losing the soft look.

- **Semantics are secondary** (button hierarchy): Every action sits somewhere in a pyramid of importance. Most pages have one true primary action, a couple of secondary actions, and a few seldom-used tertiary actions.
  - When to use: Any page with multiple actions.
  - How: Communicate each action's place in the hierarchy *first*, semantics second.
  - **Destructive actions**: Being destructive or high-severity does not automatically mean big, red, and bold. If the destructive action isn't the page's primary action, give it a secondary or tertiary treatment — then add a **confirmation step where the destructive action genuinely is the primary action**, and apply the big/red/bold styling *there*.

## Key Concepts
- **Visual hierarchy**: How important elements appear relative to one another.
- **Document hierarchy**: The semantic heading structure (`h1`–`h6`) — independent of visual hierarchy.
- **Primary / secondary / tertiary content**: The three-tier emphasis model, mapped to a dark color, a grey, and a lighter grey.
- **Reduced contrast**: The actual mechanism behind grey-on-white de-emphasis.
- **Surface area**: Proportion of pixels used for the mark vs the background — what makes bold text and solid icons feel "heavy".
- **Counterbalance**: Trading weight against contrast in either direction to equalize perceived emphasis.
- **Naive `label: value`**: The anti-pattern format that flattens all data to equal emphasis.
- **Pyramid of importance**: The action hierarchy on a page.

## Mental Models
- Think of "looks designed" as **hierarchy**, not decoration.
- When something won't stand out, **push everything else down** instead of pushing it further up.
- Think of weight and contrast as **two ends of one seesaw** — add one to offset the other.
- Treat a label as **overhead you must justify**, not the default wrapper for data.
- Pick HTML elements for **meaning**; pick styles for **hierarchy**. They are separate decisions.

## Anti-patterns
- **Everything competing for attention**: Reads as one big wall of content; nothing looks important.
- **Font size as the only hierarchy tool**: Oversized primary content and unreadably small secondary content.
- **Semi-transparent white text on color**: Dull, washed out, can read as disabled; background bleeds through over images/patterns.
- **Font weights under 400 for UI work**: Fine for large headings, too hard to read at small sizes. To de-emphasize, use a lighter *color* or smaller *size* instead.
- **Piling emphasis on an element that won't pop**: The competing elements are the problem.
- **Naive `label: value` data display**: Makes hierarchy impossible.
- **Sizing an `h1` big because it's an `h1`**: Section titles usually shouldn't steal attention.
- **Big red bold destructive button as the page's loudest element**: Only earn that treatment on a confirmation step.

## Reference Tables

Color and weight budgets:

| Tier | Color | Example |
|---|---|---|
| Primary | Dark color | Article headline |
| Secondary | Grey | Article publish date |
| Tertiary | Lighter grey | Footer copyright notice |

| Weight | Value | Use |
|---|---|---|
| Normal | 400 or 500 (font-dependent) | Most text |
| Heavy | 600 or 700 | Text you want to emphasize |
| Under 400 | — | Avoid for UI; large headings only |

Action hierarchy:

| Tier | Requirement | Treatment |
|---|---|---|
| Primary | Should be obvious | Solid, high-contrast background color |
| Secondary | Clear but not prominent | Outline style, or lower-contrast background color |
| Tertiary | Discoverable but unobtrusive | Style like a link |

Counterbalance rules:

| Situation | Fix |
|---|---|
| Solid icon next to text feels too heavy | Lower the icon's contrast (softer color) |
| 1px border too subtle in a soft color, harsh when darkened | Increase the border **width**, keep the soft color |

## Worked Example

**De-emphasizing text on a colored panel — the right way and two wrong ways.**

You have a brand-blue panel with a white headline and a supporting line beneath it. The supporting line needs to recede.

- **Wrong 1 — light grey text.** Grey works on white because it *reduces contrast* against white. On blue, grey is a foreign hue: it reads as dirty rather than quiet.
- **Wrong 2 — white at 60% opacity.** Contrast does drop, but the text looks faded and semi-disabled. Put the same panel over a photo or pattern and the background now shows through the letterforms.
- **Right — hand-pick a color from the background.** Take the panel's blue. Keep the **hue** fixed. Raise the lightness and drop (or adjust) the saturation until the text sits quietly against the panel. Contrast is reduced without the text looking washed out, and it stays fully opaque so nothing bleeds through.

**And the labels ladder on one row of data.** An e-commerce product row shows stock:

- Naive: `In stock: 12` — label and value equally weighted, nothing to emphasize.
- Better: `12 left in stock` — one unit; now you can style "12" bold and "left in stock" in a softer grey, and it still reads cleanly.
- Dashboard variant (many similar metrics, must be scannable): keep the label, but shrink it, lighten it, or drop its weight — the number is the content, the label is scaffolding.
- Spec-sheet variant (user is scanning *for* the label): darker label, slightly lighter value. Never crush the value; "7.6mm" is still the answer they came for.

## Key Takeaways
1. Hierarchy, not styling, is what makes an interface feel designed — and most of the work is de-emphasis.
2. Don't overload font size. Use weight and color; cap yourself at 2–3 text colors and 2 font weights.
3. Never use grey (or transparent white) text on colored backgrounds — hand-pick a color at the same hue with adjusted saturation and lightness.
4. When an element won't stand out, soften its competition instead of shouting louder.
5. Prefer no label, then a combined label+value, then a de-emphasized label. Emphasize the label only when the user is scanning for it.
6. Choose HTML elements semantically and style them for hierarchy — the two decisions are independent.
7. Weight and contrast counterbalance each other in both directions: soften heavy icons with contrast, strengthen faint borders with width.
8. Give every action a hierarchy tier. Destructive ≠ primary; save the loud red treatment for the confirmation step.

## Connects To
- **Ch 1 (Starting from Scratch)**: Grayscale-first design works because hierarchy is built from size, weight, and contrast.
- **Ch 3 (Layout and Spacing)**: "Avoid ambiguous spacing" is hierarchy expressed through proximity.
- **Ch 4 (Designing Text)**: "Not every link needs a color" applies emphasize-by-de-emphasizing to links.
- **Ch 5 (Working with Color)**: Hand-picking a same-hue color is exactly the HSL manipulation taught there; "Accessible doesn't have to mean ugly" resolves the contrast tension raised here.
- **WCAG contrast ratios**: The floor that de-emphasis must not cross (see Ch 5).
