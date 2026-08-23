# Chapter 3: Layout and Spacing

## Core Idea
Start with too much white space and remove it, size everything from a **non-linear scale where no two adjacent values are closer than ~25%**, and stop outsourcing layout to a grid. Group elements by making the space *around* a group larger than the space *within* it.

## Frameworks Introduced

- **Start with too much white space**: White space should be **removed, not added**.
  - When to use: Every layout, from the first pass.
  - How: Give an element way too much space, then remove it until you're happy.
  - Why it works: Adding space stops at "minimum amount necessary to not look actively bad". Something that seems like "a little too much" when you're focused on one element ends up closer to "just enough" in the context of a complete UI.
  - Escape hatch — **dense UIs have their place**: A dashboard where a lot of information must be visible at once can justify packing things together. Make that a **deliberate decision**, not the default. It's far more obvious when you need to *remove* white space than when you need to add it.

- **Establish a spacing and sizing system**: You shouldn't be nitpicking between 120px and 125px.
  - When to use: Before you size or space anything on a real project.
  - **A linear scale won't work**: "Make everything a multiple of 4px" doesn't help you choose between 120px and 125px. A useful system accounts for the *relative* difference between adjacent values. 12px → 16px is a 33% increase; 500px → 520px is only 4% — eight times less significant.
  - **The ~25% rule**: If you want your system to make sizing decisions easy, make sure **no two values in your scale are ever closer than about 25%**.
  - How to define it: Start from a sensible base value and build the scale from factors and multiples of it. **16px is a great base** because it divides nicely and is the default font size in every major web browser. Values at the small end start packed together and get progressively more spaced apart further up the scale.
  - Payoff: You design much faster (especially in the browser, where typing numbers makes sticking to a system easier than dragging with a mouse), and you gain a subtle consistency that wasn't there before. Need space under an element? Grab a value. Not enough? The next value is probably perfect.

- **You don't have to fill the whole screen**: Having 1200–1400px of canvas doesn't mean you must use it. If you only need 600px, use 600px.
  - When to use: Whenever a design feels stretched or arbitrarily wide.
  - How: Give each element just the space it needs. Don't make everything full-width just because the navigation is full-width — don't make something worse to make it match something else.
  - **Shrink the canvas**: If designing a small interface on a large canvas is hard, shrink the canvas so the constraints are real. For responsive web apps, start at ~400px and design the mobile layout first, then bring it to a larger screen and fix whatever felt like a compromise. You'll change less than you think.
  - **Thinking in columns**: If something works best narrow but feels unbalanced inside a wide UI, split it into columns rather than widening it — e.g. break a form's supporting text out into a second column. Balanced and consistent, without compromising the form's optimal width.
  - **Don't force it**: Equally, don't cram everything into a small area. If you need a lot of space, use it — just don't feel obligated to fill it.

- **Grids are overrated**: A grid system is fundamentally just fluid, percentage-based widths chosen from a constrained set of percentages. In a 12-column grid each column is 8.33%; an element is "on the grid" if its width is some multiple of 8.33% (including gutters).
  - When to use: Grids are genuinely useful — the anti-pattern is treating them as religion.
  - **Not all elements should be fluid**: A sidebar at 3 columns (25%) with content at 9 columns (75%) breaks in both directions — widen the screen and the sidebar eats space the content could use; narrow it and the sidebar drops below its minimum reasonable width, causing awkward wrapping or truncation. Give the sidebar a **fixed width optimized for its contents** and let the main content **flex to fill the remainder**, using its own internal grid for its children. This applies within components too — don't use percentages to size something unless you actually want it to scale.
  - **Don't shrink an element until you need to**: A login card at 6 columns (50%) with 3-column offsets, bumped to 8 columns on medium screens, produces the absurd result that there's a range of screen sizes where the card is **wider on medium screens than on large screens**. If 500px is the optimal size, it should never be smaller when you have the space. Give elements a **max-width** and force them to shrink only when the screen gets narrower than that max-width.

- **Relative sizing doesn't scale**: Don't encode size relationships in `em` and expect them to hold across screen sizes.
  - When to use: Any responsive type or component sizing decision.
  - How: Size things independently per context.
  - Worked reasoning: 18px body with 45px headlines → 2.5em feels natural. Drop body copy to 14px on small screens to keep line length in check and 2.5em renders at 35px — way too big. A good small-screen headline is 20–24px, i.e. 1.5–1.7× the body size. Totally different relationship, so there was no real relationship at all.
  - **General rule**: Elements that are large on large screens need to **shrink faster** than elements that are already fairly small — the difference between small and large elements should be **less extreme at small screen sizes**.
  - **Relationships within elements**: Same logic inside a single component. A button at 16px font / 16px horizontal padding / 12px vertical padding *can* scale proportionally via em, and it preserves proportions — but proportional scaling just reads as zoom. Padding that gets **more generous at larger sizes and disproportionately tighter at smaller sizes** makes the large button actually feel like a larger button.
  - Nothing is inherently wrong with `em`; the error is believing statically-defined relative relationships stay correct.

- **Avoid ambiguous spacing**: When groups are explicitly separated by a border or background color, membership is obvious. Without a visible separator, spacing has to do that job.
  - When to use: Any group of elements relying on proximity alone.
  - **The rule**: Whenever you're relying on spacing to connect a group of elements, always make sure there is **more space around the group than there is within it**.
  - Failure cases: A stacked form where the margin below the label equals the margin below the input — at best the user works harder to interpret the UI, at worst they put the wrong data in the wrong field. Article sections with too little space above headings. Bulleted lists where the gap between bullets matches the line-height *within* a bullet. Horizontally laid-out components have the same problem — it isn't only vertical spacing.
  - Closing line: interfaces that are hard to understand always look worse.

## Key Concepts
- **~25% rule**: No two adjacent values in a spacing/sizing scale should be closer than about 25%.
- **Linear scale**: A naive constant-step scale (every multiple of 4px) — insufficient as a system.
- **Base value**: The anchor a scale is built from; 16px recommended.
- **Fluid vs fixed width**: Percentage-based vs pixel-based sizing; fixed is correct whenever you don't actually want the element to scale.
- **max-width**: The mechanism for "don't shrink until you need to".
- **Shrink the canvas**: Designing at ~400px to make small-screen constraints real.
- **Ambiguous spacing**: Equal within-group and between-group spacing, so grouping is unreadable.
- **Dense UI**: A deliberately compact layout, justified by information density needs.

## Mental Models
- Think of white space as something you **carve away**, not something you add.
- Think of a scale as **perceptually spaced**, not arithmetically spaced — 4% steps are invisible, 33% steps are obvious.
- Use a **fixed width** when an element has an optimal size, a **fluid width** only when you genuinely want it to scale.
- Use `max-width` + shrink-on-demand instead of grid-column breakpoints.
- Read a group's boundaries as **the largest gap** — so the largest gap must be *between* groups.

## Reference Tables

Relative difference matters, not absolute:

| Jump | Absolute change | Relative change | Perceptible? |
|---|---|---|---|
| 12px → 16px | 4px | 33% | Yes, strongly |
| 500px → 520px | 20px | 4% | Barely |

Grid vs fixed decision:

| Element | Sizing | Why |
|---|---|---|
| Sidebar | Fixed width, optimized for contents | Has an optimal width; must not grow or shrink past it |
| Main content area | Flex to fill remaining space | Benefits from every extra pixel |
| Card / login form | `max-width` at its optimal size | Should never be smaller when the space exists |
| Children inside content area | Internal grid / percentages | Genuinely want to scale together |

Responsive scaling direction:

| Element | Large screen | Small screen | Rule |
|---|---|---|---|
| Body copy | 18px | 14px | Shrinks a little |
| Headline | 45px | 20–24px | Shrinks a lot |
| Ratio | 2.5× | 1.5–1.7× | Large elements shrink faster |

## Worked Example

**The ambiguous-spacing bug in a stacked form.**

Layout: `Label` → 8px → `Input` → 8px → `Label` → 8px → `Input`.

Every gap is identical, so the eye has no basis for deciding whether a label belongs to the input above it or below it. The user has to read to resolve it — and under time pressure, types into the wrong field.

Fix: make the within-group gap smaller than the between-group gap. `Label` → 8px → `Input` → **24px** → `Label` → 8px → `Input`. Nothing was added, no border, no background. The 24px gap is now the largest gap on the axis, so it reads as the boundary, and each label visibly owns the input beneath it.

The same single rule fixes three other bugs in the book: article headings that need *more* space above them than below, bulleted lists where the inter-bullet gap must exceed the line-height inside a bullet, and horizontal component groups where the gap between groups must exceed the gap between siblings.

**Fixing the fluid-sidebar bug.** A 12-column grid gives the sidebar 25% and content 75%. At 1600px the sidebar is 400px — far wider than its nav links need, stealing space from the content. At 900px it's 225px — links start wrapping. Replace with: sidebar `width: 256px` (a value from your scale, chosen for its contents), content `flex: 1`. Now every extra pixel of screen goes to the content, and the sidebar never degrades.

## Key Takeaways
1. Start with too much white space and remove it — added space stops at "not actively bad", never at "great".
2. A linear scale is not a system. Build a scale from a 16px base where no two adjacent values are closer than ~25%.
3. Fill only the space you need. Shrink the canvas to design small things; split into columns rather than widening.
4. Don't outsource layout to a grid — fixed widths for elements with an optimal size, flex for the space that's left.
5. Give elements a max-width and shrink them only when the screen forces it; never let a medium screen render something wider than a large screen does.
6. Large elements must shrink faster than small ones; don't lock size relationships with `em` and assume they survive breakpoints.
7. Always leave more space around a group than within it.

## Connects To
- **Ch 1 (Starting from Scratch)**: This chapter is "Limit your choices" made concrete for space and size.
- **Ch 2 (Hierarchy is Everything)**: Ambiguous spacing is a hierarchy failure expressed through proximity.
- **Ch 4 (Designing Text)**: The type scale is built with the same non-linear logic and aligns with this spacing scale; "Keep your line length in check" constrains width independently of layout width.
- **Ch 8 (Finishing Touches)**: "Add extra spacing" is offered there as a way to replace borders.
- **CSS Flexbox / `max-width`**: The native mechanisms this chapter argues for over grid columns.
- **Gestalt proximity principle**: The perceptual law behind "more space around than within".
