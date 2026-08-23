# Chapter 9: Leveling Up

## Core Idea
Two deliberate practices keep improving your eye after the book ends: hunt for **decisions you wouldn't have made**, and **rebuild your favorite interfaces from scratch without peeking at devtools**. (Short closing chapter — the substance is two techniques, not a framework set.)

## Frameworks Introduced

- **Look for decisions you wouldn't have made**: Whenever you stumble across a design you really like, ask yourself one question: *"Did the designer do anything here that I never would have thought to do?"*
  - When to use: Any time a design catches your eye.
  - How: Interrogate the specific, unintuitive choices rather than the overall impression. The book's examples of such choices:
    - Inverting the background color on a datepicker.
    - Positioning a button **inside** a text input instead of outside it.
    - Using **two different font colors** within a single headline.
  - Why it works: Paying attention to unintuitive decisions is how you discover new ideas to apply to your own designs. The obvious choices you'd have made anyway teach you nothing; the surprising ones are the whole yield.

- **Rebuild your favorite interfaces**: The absolute best way to notice the little details that make a design look really polished is to **recreate that design from scratch, without peeking at the developer tools.**
  - When to use: As deliberate practice, ongoing.
  - How: Pick a design you admire. Rebuild it from observation alone. Then work out **why your version looks different from the original**.
  - Why it works: The diagnosis step is what teaches. Trying to close the gap is how you discover tricks on your own — the book names three you'll find this way: *"reduce your line height for headings"*, *"add letter-spacing to uppercase text"*, and *"combine multiple shadows"*.
  - Note that all three of those "discoveries" are chapters in this book (Ch 4, Ch 4, Ch 6) — the exercise reproduces real technique, not trivia.
  - Failure mode: Opening devtools. You get the value without the observation, so nothing transfers.

- **Continuous study**: "By continually studying the work that inspires you with a careful eye, you'll be picking up design tricks for years to come."
  - The framing of the whole chapter: the book's authors state outright that they tried to cram in every good idea they could think of, and that there will always be more out there to learn. These two practices are how you keep going without them.

## Key Concepts
- **Unintuitive decision**: A choice you wouldn't have made yourself — the highest-yield thing to notice in someone else's design.
- **Rebuild from scratch**: Recreating an interface from observation only, devtools closed.
- **The gap**: The visible difference between your rebuild and the original — the actual teaching signal.
- **Careful eye**: Habitual, deliberate attention to design detail as a long-term practice.

## Mental Models
- Ask of every design you like: **"what did they do that I wouldn't have?"**
- Treat **the gap between your copy and the original** as a list of techniques you don't know yet.
- Think of devtools as **the answer key** — using it early destroys the exercise.
- Treat taste as **trainable through reps**, not as innate talent.

## Anti-patterns
- **Admiring designs without interrogating them**: Pleasant, teaches nothing.
- **Cataloguing only the choices you'd have made anyway**: Zero new information.
- **Inspecting with devtools before rebuilding**: You copy values without learning to see them.
- **Treating the book as complete**: The authors explicitly say there is always more to learn.

## Worked Example

**One rebuild session, end to end.**

Pick a card component from a product you admire. Devtools stay closed. You rebuild it from the screenshot: title, subtitle, avatar row, two buttons.

Set them side by side. Yours is recognizably the same layout and still looks wrong. Now diagnose the gap, difference by difference:

1. *Their headline looks tighter.* You used `line-height: 1.5` everywhere. Theirs is visibly closer to 1. → **Line-height is inversely proportional to font size** (Ch 4).
2. *Their small caps label looks cleaner.* Yours reads as cramped letters at the same size. → **Increase letter-spacing on all-caps text** (Ch 4).
3. *Their card floats and yours looks pasted on.* You used one `0 4px 8px rgba(0,0,0,.2)`. Theirs has a defined edge *and* a soft halo. → **Combine two shadows**: large/soft for cast light, tight/dark for ambient occlusion (Ch 6).
4. *Their secondary button recedes more than yours.* You gave both buttons a solid fill. → **Semantics are secondary; every action gets a hierarchy tier** (Ch 2).

Four techniques, self-discovered, from one rebuild. Every one of them is a chapter in this book — which is the point: the exercise regenerates real technique rather than surface trivia, so it keeps working long after the book runs out of pages.

Had you opened devtools first, you would have copied `letter-spacing: 0.05em` into your CSS and learned nothing about *why* all-caps text needs it.

## Key Takeaways
1. When a design catches your eye, ask what the designer did that you never would have thought to do — the unintuitive choices are the entire yield.
2. Rebuild interfaces you admire from scratch, devtools closed.
3. The gap between your rebuild and the original is your personalized curriculum.
4. Deliberate, sustained attention beats innate talent — you'll keep picking up tricks for years.
5. The book is explicitly not exhaustive; these two practices are how you continue past it.

## Connects To
- **Ch 1 (Starting from Scratch)**: "Deciding what you actually want" also recommends studying other sites — here it's for technique rather than personality, and with the same caution against copying competitors wholesale.
- **Ch 2, Ch 4, Ch 6**: The three tricks the rebuild exercise is said to surface map to action hierarchy, type/letter-spacing, and two-part shadows.
- **Ch 8 (Finishing Touches)**: "Think outside the box" is the same anti-conditioning instinct, applied to your own work instead of someone else's.
- **Deliberate practice**: The rebuild-and-diagnose loop is textbook deliberate practice — a task at the edge of ability with immediate, specific feedback.
