# Chapter 1: Starting from Scratch

## Core Idea
Design a *feature*, not an *app*. Start in low fidelity, in grayscale, with the smallest shippable version — and replace every open-ended decision with a pre-defined system so you stop re-deciding the same low-level question.

## Frameworks Introduced

- **Start with a feature, not a layout**: An "app" is a collection of features. Until you have designed a few features, you do not have the information needed to decide how the shell (nav, container, logo placement) should work.
  - When to use: The moment you open a design tool on a new product idea.
  - How: Pick one concrete piece of functionality (e.g. "search for a flight"). List the elements it actually needs (departure city, destination city, departure date, return date, search button). Design exactly that. The shell emerges later.
  - Why it works: Shell decisions are unanswerable in the abstract — there is no information to decide them with. Feature decisions are answerable because the requirements are concrete.
  - Failure mode: Starting with the nav bar. You will churn on top-nav-vs-sidebar with no criteria to resolve it, and get frustrated before designing anything real.

- **Detail comes later**: In early stages, refuse decisions about typefaces, shadows, icons.
  - When to use: First pass of any new feature.
  - How: (1) Sketch on paper with a thick Sharpie — Jason Fried's trick; the tool physically prevents detail obsession. (2) When moving to higher fidelity, still **hold the color** — design in grayscale so spacing, contrast, and size do all the hierarchy work. (3) Treat sketches and wireframes as disposable — users can't do anything with static mockups. Explore, decide, discard.
  - Why it works: Grayscale-first forces a strong hierarchy, which is then *easy to enhance* with color. Color-first lets color paper over weak hierarchy.

- **Don't design too much / Work in cycles**: Do not design every feature before implementing.
  - When to use: Whenever you're tempted to spec out edge cases in a design tool.
  - How: Design a simple version of the *next* feature → build it for real → iterate on the working design until no problems remain → return to design mode for the next feature.
  - Why it works: It is far easier to fix design problems in an interface you can actually use than to imagine every edge case in advance ("How should this screen look with 2000 contacts?" is unanswerable in the abstract).

- **Be a pessimist**: Don't imply functionality in your designs that you aren't ready to build.
  - When to use: Every new feature design.
  - How: Design the smallest useful version you can ship. If part of a feature is a "nice-to-have", design it later.
  - Failure mode: Designing a comment system *with* attachments, discovering attachments are expensive, and shipping nothing — when a comment system without attachments would still have beaten no comment system.

- **Choose a personality**: Personality feels handwavy but is determined by a few concrete factors.
  - When to use: Once you're moving past grayscale into a real look.
  - How — the four levers:
    1. **Font choice** — serif = elegant/classic; rounded sans-serif = playful; neutral sans-serif = plain (lets other elements carry the personality).
    2. **Color** — don't over-theorize psychology; pay attention to how colors feel to you. Blue is safe and familiar (nobody complains about blue). Gold reads expensive/sophisticated. Pink reads fun/not-serious.
    3. **Border radius** — small radius is neutral; large radius is playful; no radius is serious/formal. **Stay consistent** — mixing square and rounded corners in one interface almost always looks worse than committing to either.
    4. **Language** — impersonal tone reads official/professional; casual tone reads friendly. Words are everywhere in a UI; choosing them matters as much as (or more than) color or typeface.
  - Deciding what you want: If you have no gut feeling, look at the *other sites used by the people you want to reach*. Serious-business audience → serious design. Just don't borrow too heavily from direct competitors — you don't want to look like a second-rate version of something else.

- **Limit your choices / Define systems in advance**: Unconstrained design makes decisions torture, because there is always more than one right answer.
  - When to use: Any time you catch yourself laboring over a low-level value.
  - How: Replace the limitless pool with a small pre-picked set. Don't reach for the color picker — choose from 8–10 shades picked ahead of time. Don't nudge font size a pixel at a time — define a restrictive type scale in advance.
  - Why it works: You do the hard work of picking values *once*, not every time you design new UI.

- **Designing by process of elimination**: A concrete procedure for picking a value from a defined scale.
  - When to use: Choosing any value that lives on one of your systems.
  - How: Guess the option that will look best (say 16px). Try the values on either side (12px and 24px). Usually two of the three are obviously bad. If the outer two are bad, you're done — the middle is the only good choice. If an outer option looks best, re-run the comparison with *that* value as the new middle.

## Key Concepts
- **The shell**: The app chrome — top nav vs sidebar, container vs full-width, logo placement. What most people wrongly mean by "designing the app".
- **Low fidelity**: Sketch/wireframe stage, deliberately detail-free, disposable.
- **Hold the color**: Deliberately staying in grayscale even after moving to higher fidelity.
- **Over-investing**: Polishing disposable artifacts (sketches, wireframes) that users can never use.
- **Smallest useful version**: The reduced scope of a feature that still delivers value and can actually ship.
- **Personality levers**: Font choice, color, border radius, language.
- **System (design system, in this book's sense)**: A pre-defined constrained set of values for one property.
- **Decision fatigue**: The cost paid for making the same low-level decision repeatedly.

## Mental Models
- Think of an app as **a collection of features**, not a shell to be filled.
- Use a **Sharpie** (literal or metaphorical) when your tool lets you obsess over detail you shouldn't be deciding yet.
- Think of design decisions as **process of elimination among 3 adjacent scale values**, not free selection from a continuum.
- Treat every repeated low-level decision as **a missing system**.

## Anti-patterns
- **Designing the nav bar first**: No information exists yet to decide it; guaranteed churn.
- **Introducing color early**: Lets color mask a weak hierarchy that spacing/contrast/size should have built.
- **Polishing wireframes**: Static mockups are disposable; effort spent there is wasted.
- **Designing implied-but-unbuilt functionality** (the attachments trap): Blocks shipping the useful subset.
- **Mixing square and rounded corners** in one interface: Reads worse than committing to either.
- **Copying a direct competitor's personality**: You look like a second-rate version of them.
- **"Make everything a multiple of 4px"** as your whole system: Doesn't help you choose between 120px and 125px (see Ch 3).
- **Hand-picking from a limitless pool** every time: Decision fatigue, plus 35 slightly-different blues.

## Reference Tables

Personality levers and what they communicate:

| Lever | Choice | Reads as |
|---|---|---|
| Font | Serif | Elegant, classic |
| Font | Rounded sans-serif | Playful |
| Font | Neutral sans-serif | Plain / lets other elements speak |
| Color | Blue | Safe, familiar |
| Color | Gold | Expensive, sophisticated |
| Color | Pink | Fun, not serious |
| Border radius | Small | Neutral |
| Border radius | Large | Playful |
| Border radius | None | Serious, formal |
| Language | Impersonal | Official, professional |
| Language | Casual | Friendly |

**Systematize everything** — properties that should be systems, not free choices:

| Systematize |
|---|
| Font size |
| Font weight |
| Line height |
| Color |
| Margin |
| Padding |
| Width |
| Height |
| Box shadows |
| Border radius |
| Border width |
| Opacity |

You don't have to define all of it up front — just approach design with a **system-focused mindset**, and try never to make the same minor decision twice.

## Worked Example

**Designing a flight booking service — the first hour, done right.**

Wrong start: open the canvas, argue with yourself about top nav vs sidebar, where the logo goes, whether the content is contained or full-width. Nothing is decidable, so nothing gets decided.

Right start — pick the feature "searching for a flight". Enumerate what the interface *actually needs*:

- A field for the departure city
- A field for the destination city
- A field for the departure date
- A field for the return date
- A button to perform the search

Design exactly that, in grayscale, on paper first. No typeface decision, no shadow, no icons, no brand color. The layout question ("does this sit in a container?") now has an answer, because there is content to contain.

Notice the punchline the book lands on: with only a search field and a button on the page, you might not need the rest of the shell at all — *it worked for Google*.

**Then the elimination procedure in practice.** You need an icon size. Your scale's small-to-medium options are 12px, 16px, 24px, 32px. Guess 16px. Compare 12px and 24px. If both look obviously wrong, you're done — 16px it is, decided in seconds instead of ten minutes of nudging. If 24px looked best, re-run: compare 16px, 24px, 32px.

## Key Takeaways
1. Start with a feature, never the layout — the shell is undecidable until features exist.
2. Stay low-fidelity and grayscale as long as you can; forcing spacing/contrast/size to carry hierarchy produces a design that color can only improve.
3. Design the smallest useful version. Never imply functionality you aren't ready to build.
4. Work in cycles — design one feature, build it, iterate on the real thing, then design the next.
5. Personality is not vague: it's font, color, border radius, and language. Pick each deliberately and stay consistent.
6. Replace every recurring low-level decision with a constrained, pre-defined system.
7. Pick values by process of elimination among adjacent scale options, not by free selection.

## Connects To
- **Ch 2 (Hierarchy is Everything)**: Grayscale-first works *because* hierarchy comes from size, weight, and contrast — not color.
- **Ch 3 (Layout and Spacing)**: "Limit your choices" becomes the concrete spacing and sizing scale.
- **Ch 4 (Designing Text)**: "Limit your choices" becomes the type scale.
- **Ch 5 (Working with Color)**: "Define your shades up front" is the 8–10 shade system promised here.
- **Ch 6 (Creating Depth)**: Elevation is another system (≈5 shadows).
- **Design tokens / Tailwind CSS**: This chapter is the philosophical root of constrained utility scales.
