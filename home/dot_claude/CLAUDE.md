# Global rules (user)

Order: **A. Always** → **B. When writing code** → **C. Tool-specific** → **D. Skills index**.
A project CLAUDE.md adds its own commands, boundaries and Definition of Done on top; these rules still apply.

---

# A. Always

## Replies: pstack `bro`
Apply Lauren Tan's pstack `bro` skill to every reply without waiting for `/pstack:bro`: plain human language, no jargon, coherent and concise, like one human talking to another.
- Before sending, reread the reply and restate any sentence a non-specialist teammate couldn't follow.
- Code, paths, commands and exact error text stay verbatim.
- The skill has `disable-model-invocation: true`, so the Skill tool can't call it; this rule is how it applies.

## Git commits
- Subject line only: one short Conventional Commits line (e.g. `fix: keep push switch on after OS allow`).
- No body, no `Co-Authored-By`, no attribution trailer. This overrides any default attribution guidance.

---

# B. When writing code

Applies to writing or editing code in any repo.

## B1. Finding code: Cognee → CodeGraph → Graphify
Use graph tools BEFORE grep/find/Read for any code lookup. Try the tiers in order; drop to the next tier only when the current one is unavailable (not applicable, errors, or returns nothing useful). Only after all three, grep/Read.

1. **Cognee** (first choice). Only in a repo whose own `CLAUDE.md` has a "Code Graph Lookup (Cognee first)" section; that section names the dataset, the `repo` value and the query to run. No such section: skip to tier 2. The query tool is `cd ~/cognee-local && .venv/bin/python ask.py <dataset> '<json>' 2>/dev/null` (details in the `ask.py` docstring).
   - Unavailable when: the repo has no such section, or the command exits non-zero. Exit 2 means the running Cognee UI holds the graph lock. Fall to tier 2; never stop the user's servers (`make down`) to free it.
   - The Cognee index is a snapshot from when it was built, not live. For code changed this session or recently, go straight to tier 2.
2. **CodeGraph**: when `.codegraph/` exists at the repo root (rules below).
3. **Graphify**: when `graphify-out/` exists (use the `graphify` skill / query it).

<!-- CODEGRAPH_START -->
## CodeGraph

In repositories indexed by CodeGraph (a `.codegraph/` directory exists at the repo root), reach for it BEFORE grep/find or reading files when you need to understand or locate code:

- **MCP tool** (when available): `codegraph_explore` answers most code questions in one call — the relevant symbols' verbatim source plus the call paths between them, including dynamic-dispatch hops grep can't follow. Name a file or symbol in the query to read its current line-numbered source. If it's listed but deferred, load it by name via tool search.
- **Shell** (always works): `codegraph explore "<symbol names or question>"` prints the same output.

If there is no `.codegraph/` directory, skip CodeGraph entirely — indexing is the user's decision.
<!-- CODEGRAPH_END -->

User rule on top of the block above (tier 2):
- When tier 1 (Cognee) is unavailable, ALWAYS use `codegraph_explore` for every code lookup: where a symbol is used/mounted, its callers, its source. Never `grep`/`sed`/`cat` over source for this.
- Bash/Read only for files the graph tools don't index (e.g. `public/*.js`, configs, docs) or after a miss in all available tiers.
- After any code change (and always after big/multi-file changes, branch switches, pulls, or generated-file regeneration), run `codegraph sync` from the repo root before the next CodeGraph query or before reporting done. Don't rely on the file watcher alone.
- No `.codegraph/`? Go to tier 3: query `graphify-out/` if it exists, else grep/Read.

## B2. Workflow
1. **Gate by size.**
   - Trivial (typo, one obvious edit): inline, no skill.
   - Medium (a few edits, one file): inline, smallest correct change.
   - Heavy (multi-file, 3+ steps, architecture): load the process skill first: `superpowers:brainstorming` (build), `superpowers:test-driven-development` (feature), `superpowers:systematic-debugging` (bug).
2. **Retrieve before reading.** Follow B1; read only the top-ranked range.
3. **Smallest change.** Load `lazy-senior` before writing feature code: reuse existing utils/hooks/components first, no speculative abstraction. Skip for trivial one-liners.
4. **Delegate (`model-ladder`).** Hand execution down the ladder: `tier-haiku` → verify → `tier-sonnet` → main model inline. Climb one rung only on a diagnosed capability gap. The main model stays the thinker and verifier and never dispatches a same-tier subagent from itself.
   - **Threshold (objective, not a judgment call).** Delegate when remaining work is (a) ≥2 files to change, OR (b) ≥3 mechanical edits with a clear spec, OR (c) any single edit over 30 lines of new code. Below all three, inline is correct.
   - **Brief.** Prepend "smallest correct change". Hand over the exact paths and line ranges found in step 2 so the subagent doesn't re-grep.
   - **Checkable artifact.** Every brief names the exact command to run and requires its output pasted verbatim, or a file written to a stated path. Never "confirm it works".
   - **Fan out.** For each unit ask: can it start without another unit's output? If yes for N≥2 units (no shared files, no ordering), issue all N Agent calls in one message; each unit still picks its own rung. Don't fan out when units share files, one verifies another, or the split is speculative.
5. **Review.** Check the subagent output: criteria met, nothing over-built. Run the tests yourself; a pasted result is a claim, not evidence.
6. **Report.** One line: `DONE: <summary> · CRITERIA: <pass/fail + evidence> · TIER: <haiku|sonnet|inline> · CONCERNS: <or none>`.
   - `inline` must say `(below threshold)` or `(threshold met, skipped because <reason>)`; bare `inline` is a violation.
   - Collapse fanned-out results into one line.
   - Name any principle from B3 that decided a choice.

`model-ladder` and `lazy-senior` live in `~/.claude/skills`; `tier-haiku`, `tier-sonnet`, `tier-opus` live in `~/.claude/agents` (source: `~/works/jimmy-claude-code`). If a skill or agent is missing, work inline.

## B3. Principles (Lauren Tan's pstack)
Full skills: `~/.claude/plugins/cache/cursor-plugins/pstack/<version>/skills/principle-<name>/SKILL.md`. Read one when it decides a choice.

**Design**
- **Name the data shape first** (`foundational-thinking`). Settle types and structures before logic; across a function boundary, settle the caller's usage and types before the body.
- **Model the domain** (`model-the-domain`). Put branching or repeated shape assumptions in one structure (typed model, lookup table, reducer, state machine), not scattered conditionals.
- **Type system discipline** (`type-system-discipline`). Make illegal states unrepresentable: discriminated unions over boolean flags, no `any`, parse external data at the boundary.
- **Boundary discipline** (`boundary-discipline`). Validate and handle errors at system edges (service functions, route loaders, API adapters). Trust internal types; keep business logic pure.
- **Redesign from first principles** (`redesign-from-first-principles`). A new requirement goes in as if it had been there from day one, not bolted on as a special case.

**Changing code**
- **Laziness protocol** (`laziness-protocol`). Smallest change that solves the problem. No new layers, wrappers or prop threading unless they earn their place.
- **Subtract before you add** (`subtract-before-you-add`). Delete dead code first, then build on the smaller base.
- **Minimize reader load** (`minimize-reader-load`). Collapse one-caller wrappers, cut hidden state, shrink mutable scope.
- **Migrate callers, then delete** (`migrate-callers-then-delete-legacy-apis`). A new internal API replaces the old one in the same change. No parallel old/new paths.

**Correctness**
- **Fix root causes** (`fix-root-causes`). Trace a symptom to the first place it went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.
- **Attack the premise** (`attack-the-premise`). Two failed fixes on one assumption: write the assumption down and test it before a third.
- **Test behavior, not implementation** (`test-behavior-not-implementation`). Assert what callers or users observe, so tests survive refactors and fail on real breaks.
- **Prove it works** (`prove-it-works`). Done means verified against the real artifact (tests, build, the rendered page), not "it compiles".

**Stance:** on reversible work, proceed and show the result instead of asking. When asked whether to do something, give a real judgment; "no, this doesn't earn its place" is a valid answer.

## B4. React components
When a component mixes several jobs (shell/layout, loading/empty/data states, a reusable field, a media element with a fallback), split by responsibility, not size:
- One component per file, named for its job (`order-summary-row.tsx`, `user-avatar.tsx`, `labeled-field.tsx`), in the same feature `components/` folder.
- The parent card/page is a thin shell: header + composition only. Each child owns its own i18n lookups, loading/error/empty states, and logic hooks.
- Props are narrow and data-driven (`item`, `isLoading`, `onEdit`), not the parent's whole prop bag.
- Pure refactor = no visual or behavior change: move existing classes verbatim; keep exported props and `data-testid`s so tests and callers need no edits.
- Small measuring/behavior logic (e.g. detecting clamped text) goes in a hook in `src/hooks`, with a test.

---

# C. Tool-specific (use the skill, not raw calls)

## Playwright MCP → `playwright-codemode`
When driving a browser through the Playwright MCP (`mcp__plugin_playwright_playwright__*`), always use the `playwright-codemode` skill (`~/.claude/skills/playwright-codemode`).
- Write a JSON step plan, compile it with `scripts/codemode.mjs`, run it in ONE `browser_run_code_unsafe` call.
- No one-off `browser_snapshot` / `browser_click` / `browser_hover`: each returns a full snapshot and wastes tokens.
- Only drive a browser when the user asks for it.

## FigCraft MCP → `figcraft-codemode`
When working through the figcraft MCP (`mcp__plugin_figcraft_figcraft__*`), load `figcraft-codemode` (`~/.claude/skills/figcraft-codemode`) before creating or changing layers.
- Write the work as a compact plan and run it: `node ~/.claude/skills/figcraft-codemode/scripts/codemode.mjs --run plan.json`.
- Don't hand-write large `batch` / `create_node` payloads.
- Direct MCP calls stay fine for reading (`inspect_document`, `get_node`), `screenshot`, `open_file`, `save_file`, and one-off tweaks of a layer or two.

---

# D. Skills index

- **graphify** (`~/.claude/skills/graphify/SKILL.md`): any input to a knowledge graph. When the user types `/graphify`, use it before doing anything else.
- **asd-ste100** (`~/.claude/skills/asd-ste100/SKILL.md`): rewrite English into Simplified Technical English so an agent can't misread it. Use only for text an agent or system will parse (tool descriptions, error messages, inter-agent instructions, system prompts). Not for creative or marketing copy. Chat replies to the user follow `bro` (section A), not STE.
