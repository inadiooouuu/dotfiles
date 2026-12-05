# model-ladder

Keep the current (top) session model as the fixed **thinker + verifier**;
delegate only **execution** to the **cheapest capable model first**. The main
model decomposes the task, verifies the result inline, and climbs one rung only
when it diagnoses a real capability gap. Token-efficient by construction:
expensive execution touches only the work cheaper models provably cannot do.

There is **no native cheapest-capable router in Claude Code** — this skill is
that router, implemented as explicit subagent orchestration.

**Two things the naive ladder gets wrong, because the main session is already
the top model:**
1. **Verify inline, not via a dispatched reviewer** — the main model is already
   loaded and is the strongest model; reviewing a cheaper model's output inline
   costs no extra subagent hop.
2. **Collapse the top rung** — dispatching an Opus subagent from an Opus main
   pays a hop to reach the same brain; at the top, main does it inline.

## The ladder

| Rung | Agent | Model | $ in/out per Mtok | Role |
|------|-------|-------|-------------------|------|
| brain | **main session** | your model (e.g. opus) | — | **thinker + verifier, every task, never delegated** |
| 0 | `tier-haiku`  | haiku  | $1 / $5  | **start here for execution of every task** |
| 1 | `tier-sonnet` | sonnet | $3 / $15 | escalation after rung 0 hard-fails |
| 2 | **main inline** | your model | — | top execution rung — main does it itself, no dispatch |
| — | human | — | — | ceiling if the main model itself fails |

> If main is NOT already the top model, rung 2 becomes a `tier-opus` dispatch —
> collapse only applies when main already IS the top tier.

## Control loop

1. **THINK (main).** Decompose; write checkable acceptance criteria + report
   path to a brief file. Never delegated.
2. Start execution at rung 0 (haiku). Dispatch the current execution-tier agent
   (`ROLE: implement`) with the brief path.
3. **VERIFY INLINE** in the main session — layered:
   - **status gate** — must be `DONE`/`DONE_WITH_CONCERNS`; `BLOCKED` → capability gap; `NEEDS_CONTEXT` → supply context, re-dispatch same tier.
   - **test/criteria gate** — if criteria name tests, run them yourself (Bash) or require the report to contain the exact command + passing output.
   - **judge inline** — if no tests, YOU judge the report against the criteria (APPROVED/REJECTED). No separate reviewer subagent.
4. PASS → done (record winning tier). On FAIL, **diagnose**: bad/ambiguous brief → fix brief, re-dispatch same tier; transient (timeout/tool error) → retry same tier once; capability gap → climb one rung. At the top tier + main IS top model → main does it inline; if main fails too → escalate to human.

## Install (global ~/.claude)

```bash
./skills/model-ladder/install.sh
```

Then restart your Claude Code session so the `tier-*` agents register as
subagent types. Invoke via the skill (`/model-ladder`) or just ask to
"delegate to the lowest capable model".

## Verified facts

- Subagent dispatched with `model: haiku` runs `claude-haiku-5-5`; with
  `model: opus` runs `claude-opus-5-5`. Per-agent model override works.
- Live test: a real coding task (roman-numeral converter with a pytest
  suite) was delegated to rung 0 (haiku), passed verification on the first
  attempt (`1 passed`), and was independently re-confirmed correct — proving
  the cheapest-first happy path end to end.

## Honest limitations

- Adds at least one subagent hop per task; overhead can exceed savings on
  trivial one-liners — bypass the ladder there and edit inline.
- "Always start haiku" wastes one rung-0 cycle on tasks haiku can never do.
  This is the chosen tradeoff (simplest; guarantees cheapest-first). Optional
  opt-in: a one-line "can haiku plausibly do this?" gut-check before dispatch.
- **Author-verifies-own-brief bias** — the main model writes the criteria and
  judges them, sharing its own blind spots. Accepted: executors are weaker than
  the inline verifier, so a separate reviewer adds little for its cost.
- **Verification residue** — inline verify leaves per-task bytes in the main
  context; over a long session this accumulates. Mitigate with report files +
  test-based verification (read the status block, not the diff).
- Custom `tier-*` agents register as dispatchable subagent types only at
  session start. Mid-session, the loop still works by dispatching a
  general-purpose subagent with the explicit `model:` override — which is the
  actual lever the ladder depends on.
