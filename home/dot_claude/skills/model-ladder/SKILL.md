---
name: model-ladder
description: Use BEFORE executing implementation work that meets any of these countable thresholds — ≥2 files to change, OR ≥3 mechanical edits with a clear spec, OR any single edit over 30 lines of new code. Not conditioned on wanting to delegate; the thresholds decide. Keeps the current (top) session model as the fixed thinker and verifier while delegating EXECUTION to the lowest-capable model first (Haiku), verifying inline, and climbing one rung (Haiku → Sonnet → do-it-inline) only on a diagnosed capability gap. Skip only for a genuine single one-liner. Token-efficient by construction. Triggers — multi-file edits, repeated mechanical edits, batch refactors, "delegate to lowest model", "cheapest capable model", "use the model ladder", "/model-ladder".
---

# Model Ladder — Opus brain, Haiku hands, inline verify

The current session model is the **fixed thinker + verifier**. It never
delegates *judgment* — only *execution*. Every task's execution goes to the
**cheapest capable model first**; the main model verifies inline and climbs the
ladder one rung only when it diagnoses a real capability gap. Expensive
execution touches only the work cheaper models provably cannot do.

**Empirically verified (do not re-litigate):** dispatching a subagent with
`model: haiku` runs Haiku; with `model: opus` runs Opus. Per-agent model
override works. There is **no native cheapest-capable router** in Claude Code —
this skill IS that router, implemented as explicit orchestration.

**Core insight — the main session is already the top model.** So two things the
naive ladder gets wrong:
1. **Verify inline, not via a dispatched reviewer.** The main model is already
   loaded and is the strongest model available. Reviewing a cheaper model's
   output inline costs no extra subagent hop and gives top-tier judgment on
   every rung. Do NOT spin up a separate reviewer subagent.
2. **Collapse the top rung.** Dispatching an Opus *subagent* from an Opus *main*
   pays a context-transfer hop to reach the same brain. When execution would hit
   the top tier, the main model **does it inline** instead of dispatching.

## The Ladder

| Rung | Agent | Model | Cost tier | Role |
|------|-------|-------|-----------|------|
| brain | **main session** | (your model, e.g. opus) | — | **thinker + verifier, every task, never delegated** |
| 0 | `tier-haiku`  | `claude-haiku-5-5`, effort high  | lowest  | **START HERE for execution of every task** |
| 1 | `tier-sonnet` | `claude-sonnet-5-5`, effort high | middle  | escalation after rung 0 hard-fails |
| 2 | **main inline** | (your model) | — | top execution rung — main does it itself, no dispatch |
| — | human | — | — | escalation ceiling if the main model itself fails |

> `tier-opus` (`claude-opus-5-5`, effort medium) is used only when main is NOT the top model.
> Model + effort are pinned in each agent's frontmatter (`~/.claude/agents/tier-*.md`).

> If the main session is NOT already the top model (e.g. you're running Sonnet),
> rung 2 becomes a `tier-opus` dispatch as before — collapse only applies when
> main already IS the top tier.

## When to use (and when NOT to)

Use it when delegating real execution work where the right model is unknown and
you want the cheapest one that succeeds.

**Do NOT use it for trivial one-liners you can do inline.** Each rung is a
subagent hop with its own context cost. For a task you'd finish in one edit, the
ladder's dispatch + verify overhead exceeds any model-tier savings. The ladder
pays off when a task is substantial enough that a wrong-model retry is cheaper
than starting expensive — i.e. most real implementation tasks.

## The Control Loop

```dot
digraph ladder {
  rankdir=TB;
  start [shape=doublecircle label="Task to delegate"];
  prep  [shape=box label="THINK: decompose + write checkable\nacceptance criteria + report path to a brief file"];
  disp  [shape=box label="Dispatch current EXECUTION tier\n(tier-haiku / tier-sonnet), ROLE: implement"];
  verify[shape=diamond label="VERIFY INLINE (main model)\nrun tests / judge vs criteria"];
  pass  [shape=box label="Mark SUCCESS — record winning tier"];
  diag  [shape=diamond label="DIAGNOSE the failure"];
  brief [shape=box label="Bad brief / ambiguous spec:\nfix brief, re-dispatch SAME tier"];
  trans [shape=box label="Transient (timeout/tool crash) AND\nretries<1: retry SAME tier"];
  top   [shape=diamond label="Already at top execution tier?"];
  esc   [shape=box label="Capability gap:\nescalate ONE rung, reset attempts"];
  self  [shape=box label="MAIN DOES IT INLINE\n(top rung collapsed)"];
  human [shape=box style=filled fillcolor=orange label="ESCALATE TO HUMAN\n(main model itself failed)"];

  start->prep->disp->verify;
  verify->pass [label="PASS"];
  verify->diag [label="FAIL"];
  diag->brief [label="bad brief"];
  diag->trans [label="transient"];
  diag->top   [label="capability gap"];
  brief->disp;
  trans->disp;
  top->self [label="yes (main=top)"];
  top->esc  [label="no"];
  esc->disp;
  self->human [label="main fails too"];
}
```

### Algorithm (follow exactly)
1. **THINK (main model).** Decompose the task. Write acceptance criteria + a
   report-file path into a brief file (scratchpad). Criteria must be checkable:
   named tests/commands, or concrete output requirements. This step is never
   delegated — it's the brain's job.
2. **Start execution at rung 0 (haiku).** `attempt = 0`.
3. **Dispatch** the current execution-tier agent (`tier-haiku` / `tier-sonnet`)
   with `ROLE: implement`, the brief path, and any cross-task interfaces it
   needs. Nothing else — keep the dispatch lean. (At the top rung, don't
   dispatch — see step 7.)
4. **VERIFY INLINE** in the main session (see below) → `PASS` / `FAIL`.
5. **PASS** → done. Record which tier won (feeds future starting-tier intuition;
   default stays haiku).
6. **FAIL → DIAGNOSE** (the thinker's real value — don't climb blindly):
   - **Bad/ambiguous brief** (executor did what you asked; you asked wrong) →
     fix the brief, re-dispatch SAME tier. Do not waste a tier climb on your own
     spec error.
   - **Transient** (timeout, tool crash, truncation, rate-limit) AND
     `attempt < 1` → `attempt += 1`, re-dispatch SAME tier.
   - **Capability gap** (wrong logic, can't do it, BLOCKED) → go to step 7.
7. **CLIMB.** If not yet at the top execution tier: escalate one rung,
   `attempt = 0`, re-dispatch. If already at the top and main IS the top model:
   **do the task inline yourself** (collapsed rung — no dispatch). If you (the
   main model) then fail it: **escalate to human** with the full failure report.
8. Never climb more than one rung at a time. Never skip rungs. Never re-dispatch
   the same tier on a capability gap — something must change (fix brief, climb,
   or inline).

## verify() — inline, layered (decided design)

Run in the **main session** (you are the strongest model — use it). In order;
first decisive result wins:

1. **Status gate.** Result status must be `DONE` or `DONE_WITH_CONCERNS`.
   - `BLOCKED` → capability gap → climb.
   - `NEEDS_CONTEXT` → supply the missing context, re-dispatch SAME tier (a
     dispatch fix, not a climb). If context can't be supplied → human.
2. **Test/criteria gate.** If criteria name tests or commands: **run them
   yourself** (Bash) or require the report to contain the exact command + its
   passing output. Missing evidence or failing tests → capability gap.
3. **Judge inline.** If NO tests exist, YOU judge the output against the criteria
   directly — read the report file (not the raw diff) and decide APPROVED /
   REJECTED. Do NOT dispatch a separate reviewer subagent; you are already the
   top model and already loaded.
4. **Missing report file ≠ fail by itself.** Re-run the key evidence yourself;
   if your re-run confirms the work → PASS, missing file in CONCERNS. Exception:
   if the missing file IS the deliverable ("write findings to X") → FAIL.
5. **Judgment claims stay with the top model.** Executable claims (tests,
   counts, file state) any tier can re-verify by running them; judgment claims
   (docs vs implementation, unstated user intent, claim vs content) are judged
   by the main session — or `tier-opus` if main is not the top model. Measured
   on 8 replayed real reviews: Sonnet reviewer missed 8/9 judgment case-runs,
   Opus 1/9 (evolver/trials/2026-09-24-verify-replay).
6. **Classify the failure** for the DIAGNOSE step: your-spec-was-wrong = bad
   brief; timeout/tool crash/truncation/rate-limit = transient; wrong
   output/failing logic/BLOCKED = capability gap.

## Dispatch hygiene (token discipline — the whole point)

- Hand requirements as a **file** (brief), not pasted prose. Subagent reads it;
  bytes stay out of your context.
- Implementer writes its full report to a **report file**; it returns only the
  short status block. Do not ask it to dump the diff into its reply — that
  defeats inline verify by flooding your context.
- A dispatch prompt describes ONE task: its brief path, the interfaces it
  touches, your resolution of any ambiguity. Never paste session history or
  prior-task summaries.
- Always specify the execution-tier agent (`subagent_type: tier-haiku` etc.) and do
  NOT pass the Agent tool's `model` parameter: it overrides the agent's pinned
  frontmatter model + effort. An untyped dispatch inherits YOUR session model.
- **Chunk haiku inputs over 100k tokens.** If a haiku unit must read more than ~100k
  tokens (~400 KB of text), split it into chunks ≤100k and fan out one tier-haiku per
  chunk; merge the results inline. If haiku returns NEEDS_CONTEXT with chunk
  boundaries, re-dispatch per chunk (a dispatch fix, not a climb).
- Verify by **running**, not by slurping. Prefer criteria with real tests so
  inline verify is a Bash call, not a context-heavy read.

### The artifact test

A brief passes the artifact test only if there is something whose ABSENCE would be visible — a named command whose verbatim output must be pasted, or a file at a stated path. "Verify it works" or "confirm it's correct" fail the test. Measured basis: 8/8 detected silent subagent defects were caught because their brief demanded such an artifact; only 6% of past dispatches demanded one.

## Recording outcomes

Append one line per delegated task to a ledger (scratchpad or
`.model-ladder/log.md`):
`Task <name>: SUCCESS at <tier> (attempts: rung0=N, rung1=M, inline=?)` or
`Task <name>: ESCALATED TO HUMAN — <reason>`.
This is your recovery map after compaction and your evidence of where cost
actually went.

## Honest limitations (state these to the user when relevant)
- Adds at least one subagent hop per delegated task; ladder overhead can exceed
  savings on trivial work — bypass it there.
- **"Always start haiku" wastes one rung-0 cycle** on tasks haiku can never do.
  This is the chosen tradeoff (simplest, guarantees cheapest-first). Optional
  escape hatch: before dispatching, do a one-line "can haiku plausibly do this?"
  gut-check and skip to a higher rung when clearly not. Opt-in, not default.
- **Author-verifies-own-brief bias.** The same model writes the criteria and
  judges them, so it shares its own blind spots — an independent reviewer would
  catch those. Accepted tradeoff: executors are weaker than the inline verifier,
  so a separate same-or-lower reviewer adds little for its cost.
- **Verification residue.** Inline verify leaves per-task bytes in the main
  context; over a long multi-task session this accumulates. Mitigate with report
  files + test-based verification (read the status block, not the diff).

## Fan-out (dispatch shape)

Fan-out and tier selection are **orthogonal**: model-ladder picks WHICH RUNG each
unit runs on; fan-out picks HOW MANY units go out in one message. Each unit in a
fan-out still gets its own cheapest-capable rung.

**Concurrency mechanic:** multiple Agent calls in ONE assistant message run in
parallel; one call per message is sequential.

**Measured numbers:** 1.49x wall-clock speedup, token-neutral (-1.9%, noise),
per-agent duration inflates 1.8x under contention so speedup is sublinear —
do not promise 2x.

**When NOT to fan-out:** shared files/state, ordered dependencies (e.g.
implement→verify), or speculative splits that don't save time overall.

**Collapse the verdict:** summarize N subagent outcomes into ONE Verdict line
for the user; do not paste N separate verdict blocks.
