---
name: figcraft-codemode
description: Use when designing in FigCraft through its MCP (tools `mcp__plugin_figcraft_figcraft__*`) and about to create or change more than a handful of layers; compiles a compact JSON plan (shorthands, tokens, templates, each) into one batch and runs it against the open app, returning a short digest instead of pasting large batch payloads. Triggers on "figcraft", "design in figcraft", "draw this frame", "build the design".
---

# FigCraft codemode

A hand-written `batch` repeats font, fill and layout on every layer. A plan states them once, and the compiler expands them into the full `node.create` list. The run returns a short digest with the new layer ids, not the full payload.

## Preconditions

- FigCraft is running with `--control 47800`. The figcraft MCP being connected implies this.
- The target file is open in front (call `open_file` first), or set `doc` in the plan.

## Workflow

1. Write the plan to the scratchpad, e.g. `<scratchpad>/plan.json`.
2. Run it: `node <skill-dir>/scripts/codemode.mjs --run <scratchpad>/plan.json`
3. Read the digest. `ids` maps each explicit `as` to a layer id.
4. Take ONE `screenshot` of the new frame to check it.
5. Fix with a small follow-up plan that uses `set` ops and the ids from the digest.

Charts and sparklines: compute SVG paths in a short script and drop them into `vector` nodes, or pass them in a template `with`.

Fallback when `--run` can't attach: `node <skill-dir>/scripts/codemode.mjs plan.json` prints the compiled array. Pass that array to the `batch` tool.

## Example plan

A card with a title and two pills, both pills from one template via `each`:

```json
{
  "label": "Usage card",
  "doc": 2,
  "tokens": { "ink": "#18181B", "muted": "#71717A" },
  "text": { "fontFamily": "Inter", "fontSize": 13, "fill": "$ink" },
  "templates": {
    "pill": {
      "frame": "pill/{key}",
      "row": 6,
      "pad": [3, 10, 3, 8],
      "radius": 999,
      "cross": "center",
      "fill": "{bg}",
      "children": [{ "text": "{label}", "size": 12, "weight": "Medium", "color": "{ink}" }]
    }
  },
  "steps": [
    {
      "frame": "Card",
      "col": 12,
      "w": 320,
      "pad": 16,
      "radius": 12,
      "fill": "#FFFFFF",
      "children": [
        { "text": "Campaign status", "size": 14, "weight": "Semibold" },
        {
          "frame": "Pills",
          "row": 6,
          "children": [
            {
              "each": [
                { "key": "ok", "bg": "#DCFCE7", "label": "Growing", "ink": "#15803D" },
                { "key": "warn", "bg": "#FEF3C7", "label": "Needs review", "ink": "#B45309" }
              ],
              "use": "pill",
              "as": "pill"
            }
          ]
        }
      ]
    }
  ]
}
```

Digest (ids are placeholders here, the real run returns FigCraft ids):

```json
{ "ok": true, "steps": 7, "ids": { "pill_0": "<id>", "pill_1": "<id>" } }
```

On failure: `{ "ok": false, "error": "...", "at": "steps[3]" }`. Fix that step and rerun.

## Shorthands

| Key | FigCraft prop |
| --- | --- |
| `row: N` / `col: N` | `layout` horizontal / vertical, `gap: N` (and `sizingH`/`sizingV` default `hug` when `w`/`h` are not given) |
| `pad` | `padding` |
| `radius` | `cornerRadius` |
| `align` / `cross` | `mainAlign` / `crossAlign` |
| `fill: "#hex"` / `fill: "none"` | `fill` / `fills: []` |
| `stroke: "#hex"` | `stroke`, plus `strokeWeight: 1` unless given |
| `w` / `h` number | `width` / `height` |
| `w` / `h` `"fill"` or `"hug"` | `sizingH` / `sizingV` |
| `x`, `y` | `x`, `y` |
| `size` / `weight` / `color` (text) | `fontSize` / `fontStyle` / `fill` |
| `name` | layer name (overrides the default) |

Any other key is copied into `props` unchanged, e.g. `dashes`, `effects`, `letterSpacing`, `strokeCap`, `textAlign`, `clip`, `opacity`.

## Node types

| Key | Node type | Value means |
| --- | --- | --- |
| `frame` | frame | name |
| `component` | component | name |
| `rect` | rectangle | name |
| `ellipse` | ellipse | name |
| `text` | text | the characters (name defaults to the first 40 characters) |
| `vector` | vector | SVG path (name defaults to `vector`) |

Other node keys: `parent` (number, or `"@alias"`), `as`, `children`. Children get their parent automatically. A node with `children` and no `as` gets an auto alias `_n<k>`.

## Templates and each

- `{ "use": "pill", "with": { ... }, ...overrides }` expands the template. A string that is exactly `"{k}"` takes `with[k]` with its type kept, so numbers and arrays survive. Partial `{k}` inside a longer string is replaced as text. Overrides are merged onto the root node (`parent`, `as`, `x`).
- `{ "each": [ {...}, {...} ], "use": "pill", "as": "pill" }` makes one instance per item. Each item is the `with` object plus `i` (0-based). `as` gets `_<i>` appended.

## Ops

- `{ "set": ["@alias" | id, ...], ...shorthands }` becomes a `node.set` with the same shorthand mapping.
- `{ "command": "edit.delete", "params": {...}, "as"? }` passes through. Any `@name` string in params becomes `{"$ref": "name"}`.

Tokens: any string that is exactly `"$name"` is replaced by `tokens.name`, anywhere in the plan. An unknown token is an error.

## Gotchas

- `edit.duplicate` inserts the copy right after the original, so N duplicates come out in reverse order.
- Open path vectors with no vertical extent fail if you pass `height`.
- Dashed strokes need `dashes: [0, 6]` with `strokeCap: "round"` to give dot columns.
- Ellipse `arcSweep` renders a pie slice. Draw arcs as a vector path instead.
- Side borders: use `strokeTopWeight`, `strokeRightWeight`, `strokeBottomWeight`, `strokeLeftWeight`.
- New top-level frames land on whatever page is current in the app at run time. Make the first step `{ "command": "page.select", "params": { "id": <page> } }` so the plan never builds on the wrong page.
- A text value that is exactly `$word` (e.g. `"$Total"`) is read as a token. Write it differently, e.g. `"Total $"`.

## Maintenance

Tests: `node --test scripts/codemode.test.mjs` (run from the skill directory).
