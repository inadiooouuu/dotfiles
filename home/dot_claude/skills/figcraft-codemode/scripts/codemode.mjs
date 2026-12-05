#!/usr/bin/env node
// Compile a compact FigCraft plan into batch commands, then print them or run them.
// Run against the open app with --run, or paste the printed array into the batch tool.
import { spawn, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HELP = `codemode.mjs plan.json|-                      print compiled commands as a JSON array
codemode.mjs --run plan.json|- [--port 47800] [--timeout 60]
codemode.mjs --headless plan.json --in a.figcraft --out b.figcraft
codemode.mjs --help
Plan: { label?, doc?, tokens?, text?, templates?, steps: [...] }
Node: one type key frame|component|rect|ellipse|text|vector (value = name; text = characters; vector = SVG path)
  name, parent, as, children, x, y, w, h, row|col, pad, radius, align, cross, fill, stroke, size, weight, color
  template: { use, with, ...overrides }   repeat: { each: [...], use, as? }
Op: { set: [ids|"@alias"], ...props }  or  { command, params, as? }`

const TYPES = { frame: 'frame', component: 'component', rect: 'rectangle', ellipse: 'ellipse', text: 'text', vector: 'vector' }
const NODE_SKIP = new Set([...Object.keys(TYPES), 'name', 'parent', 'as', 'children'])
const TOKEN = /^\$([A-Za-z_][\w-]*)$/
const WHOLE = /^\{([\w-]+)\}$/
const PLACEHOLDER = /\{([\w-]+)\}/g
const AUTO_ALIAS = /^_n\d+$/

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

function ref(v) {
  if (Array.isArray(v)) return v.map(ref)
  if (typeof v === 'string' && v.startsWith('@')) return { $ref: v.slice(1) }
  return v
}

function resolveTokens(v, tokens, path) {
  if (typeof v === 'string' && TOKEN.test(v)) {
    const name = v.slice(1)
    if (!Object.hasOwn(tokens, name)) throw new Error(`${path}: unknown token ${v}`)
    return tokens[name]
  }
  if (Array.isArray(v)) return v.map((x, i) => resolveTokens(x, tokens, `${path}[${i}]`))
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolveTokens(x, tokens, `${path}.${k}`)]))
  return v
}

function mapProps(s, skip, text) {
  const props = {}
  const top = {}
  for (const [k, v] of Object.entries(s)) {
    if (skip.has(k)) continue
    switch (k) {
      case 'x':
      case 'y':
        top[k] = v
        break
      case 'w':
      case 'h':
        if (typeof v === 'number') top[k === 'w' ? 'width' : 'height'] = v
        else props[k === 'w' ? 'sizingH' : 'sizingV'] = v
        break
      case 'row':
        props.layout = 'horizontal'
        props.gap = v
        break
      case 'col':
        props.layout = 'vertical'
        props.gap = v
        break
      case 'pad': props.padding = v; break
      case 'radius': props.cornerRadius = v; break
      case 'align': props.mainAlign = v; break
      case 'cross': props.crossAlign = v; break
      case 'fill':
        if (v === 'none') props.fills = []
        else props.fill = v
        break
      case 'stroke': props.stroke = v; break
      case 'size':
      case 'weight':
      case 'color':
        if (!text) props[k] = v
        else props[{ size: 'fontSize', weight: 'fontStyle', color: 'fill' }[k]] = v
        break
      default:
        props[k] = v
    }
  }
  if (s.row !== undefined || s.col !== undefined) {
    if (s.w === undefined) props.sizingH ??= 'hug'
    if (s.h === undefined) props.sizingV ??= 'hug'
  }
  if (s.stroke !== undefined && s.strokeWeight === undefined) props.strokeWeight = 1
  return { props, top }
}

function push(out, cmd, path) {
  out.commands.push(cmd)
  out.origins.push(path)
}

function defaultName(type, value) {
  if (type === 'text') return String(value).slice(0, 40)
  if (type === 'vector') return 'vector'
  return value
}

function emitNode(n, path, ctx, out, parent) {
  const keys = Object.keys(TYPES).filter((k) => k in n)
  if (keys.length !== 1) {
    throw new Error(`${path}: expected one type key (${Object.keys(TYPES).join(', ')}), got ${keys.length ? keys.join(', ') : 'none'}`)
  }
  const [key] = keys
  const type = TYPES[key]
  const { children, ...own } = n
  const r = resolveTokens(own, ctx.tokens, path)
  const value = r[key]
  const { props, top } = mapProps(r, NODE_SKIP, type === 'text')
  const p = type === 'text' ? { ...ctx.textDefaults, ...props } : props
  if ((type === 'frame' || type === 'vector') && !('fill' in p) && !('fills' in p)) p.fills = []

  const params = { type, props: p }
  const name = r.name ?? defaultName(type, value)
  if (name !== undefined) params.name = name
  if (type === 'text') params.text = value
  if (type === 'vector') params.path = value
  Object.assign(params, top)
  if (parent !== undefined) params.parent = parent
  else if (r.parent !== undefined) params.parent = ref(r.parent)

  if (children !== undefined && !Array.isArray(children)) throw new Error(`${path}.children: must be an array`)
  const kids = children ?? []
  let alias = r.as
  if (alias === undefined && kids.length) alias = `_n${ctx.alias++}`
  const cmd = { command: 'node.create', params }
  if (alias !== undefined) cmd.as = alias
  push(out, cmd, path)
  const childParent = alias === undefined ? undefined : { $ref: alias }
  kids.forEach((c, j) => emit(c, `${path}.children[${j}]`, ctx, out, childParent))
}

function emitUse(n, path, ctx, out, parent) {
  const { use, with: w = {}, ...over } = n
  if (!Object.hasOwn(ctx.templates, use)) throw new Error(`${path}: unknown template "${use}"`)
  const here = `${path}<${use}>`
  const get = (k) => {
    if (!Object.hasOwn(w, k)) throw new Error(`${here}: missing with key "${k}"`)
    return w[k]
  }
  const fill = (v) => {
    if (typeof v === 'string') {
      const whole = WHOLE.exec(v)
      if (whole) return get(whole[1])
      return v.replace(PLACEHOLDER, (_, k) => String(get(k)))
    }
    if (Array.isArray(v)) return v.map(fill)
    if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]))
    return v
  }
  emit({ ...fill(structuredClone(ctx.templates[use])), ...over }, here, ctx, out, parent)
}

function emitEach(n, path, ctx, out, parent) {
  const { each, use, ...over } = n
  if (!Array.isArray(each)) throw new Error(`${path}: each must be an array`)
  if (use === undefined) throw new Error(`${path}: each needs use`)
  each.forEach((item, i) => {
    if (!isObj(item)) throw new Error(`${path}: each[${i}] must be an object`)
    const o = { ...over, use, with: { ...item, i } }
    if (typeof over.as === 'string') o.as = `${over.as}_${i}`
    emit(o, path, ctx, out, parent)
  })
}

function emitSet(n, path, ctx, out) {
  const r = resolveTokens(n, ctx.tokens, path)
  const { props, top } = mapProps(r, new Set(['set']), true)
  push(out, { command: 'node.set', params: { ids: ref([].concat(r.set)), ...props, ...top } }, path)
}

function emitRaw(n, path, ctx, out) {
  const r = resolveTokens(n, ctx.tokens, path)
  const params = Object.fromEntries(Object.entries(r.params ?? {}).map(([k, v]) => [k, ref(v)]))
  const cmd = { command: r.command, params }
  if (r.as !== undefined) cmd.as = r.as
  push(out, cmd, path)
}

function emit(n, path, ctx, out, parent) {
  if (!isObj(n)) throw new Error(`${path}: expected an object`)
  if ('each' in n) return emitEach(n, path, ctx, out, parent)
  if ('use' in n) return emitUse(n, path, ctx, out, parent)
  if ('set' in n) return emitSet(n, path, ctx, out)
  if ('command' in n) return emitRaw(n, path, ctx, out)
  return emitNode(n, path, ctx, out, parent)
}

export function compile(plan) {
  if (!isObj(plan) || !Array.isArray(plan.steps)) throw new Error('plan.steps must be an array')
  const tokens = plan.tokens ?? {}
  const ctx = {
    tokens,
    templates: plan.templates ?? {},
    textDefaults: mapProps(resolveTokens(plan.text ?? {}, tokens, 'text'), new Set(), true).props,
    alias: 0,
  }
  const out = { commands: [], origins: [] }
  plan.steps.forEach((s, i) => emit(s, `steps[${i}]`, ctx, out, undefined))
  return out
}

export function digest(compiled, res) {
  if (res.isError) {
    const out = { ok: false, error: res.text.slice(0, 300) }
    const m = /step\D*(\d+)/.exec(res.text)
    if (m && compiled.origins[Number(m[1])] !== undefined) out.at = compiled.origins[Number(m[1])]
    return out
  }
  let results
  try {
    results = JSON.parse(res.text)
  } catch {
    return { ok: false, error: res.text.slice(0, 300) }
  }
  const ids = {}
  compiled.commands.forEach((c, i) => {
    if (c.as !== undefined && !AUTO_ALIAS.test(c.as) && results[i]?.id !== undefined) ids[c.as] = results[i].id
  })
  return { ok: true, steps: compiled.commands.length, ids }
}

function runLive(compiled, { label, document, port, timeout }) {
  return new Promise((settle) => {
    let done = false
    let buf = ''
    const child = spawn('figcraft-cli', ['mcp', '--attach', String(port)], { stdio: ['pipe', 'pipe', 'inherit'] })
    const finish = (result) => {
      if (done) return
      done = true
      clearTimeout(timer)
      child.kill()
      settle(result)
    }
    const timer = setTimeout(() => finish({ ok: false, error: 'timeout' }), timeout * 1000)
    const send = (msg) => child.stdin.write(JSON.stringify(msg) + '\n')
    child.on('error', () => finish({ ok: false, error: 'figcraft-cli not found' }))
    child.on('exit', (code) => finish({ ok: false, error: `figcraft-cli exited ${code}` }))
    child.stdin.on('error', (e) => finish({ ok: false, error: e.message }))
    child.stdout.on('data', (chunk) => {
      buf += chunk
      let i
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i)
        buf = buf.slice(i + 1)
        let msg
        try {
          msg = JSON.parse(line)
        } catch {
          continue
        }
        if (msg.error) finish({ ok: false, error: msg.error.message })
        else if (msg.id === 1) {
          send({ jsonrpc: '2.0', method: 'notifications/initialized' })
          send({
            jsonrpc: '2.0',
            id: 2,
            method: 'tools/call',
            params: { name: 'batch', arguments: { label, commands: compiled.commands, ...(document === undefined ? {} : { document }) } },
          })
        } else if (msg.id === 2) {
          finish(digest(compiled, { isError: Boolean(msg.result.isError), text: msg.result.content?.[0]?.text ?? '' }))
        }
      }
    })
    send({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'figcraft-codemode', version: '1' } },
    })
  })
}

function runHeadless(compiled, input, output) {
  const dir = mkdtempSync(join(tmpdir(), 'codemode-'))
  const file = join(dir, 'commands.json')
  writeFileSync(file, JSON.stringify(compiled.commands))
  const r = spawnSync('figcraft-cli', ['run', file, '--in', input, '--out', output], { encoding: 'utf8' })
  rmSync(dir, { recursive: true, force: true })
  if (r.error) return { ok: false, error: 'figcraft-cli not found' }
  let parsed
  try {
    parsed = r.stdout.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l).result ?? {})
  } catch {
    parsed = undefined
  }
  const ok = r.status === 0 && parsed !== undefined
  return digest(compiled, { isError: !ok, text: ok ? JSON.stringify(parsed) : (r.stderr || r.stdout || 'figcraft-cli failed') })
}

function readPlan(file) {
  return JSON.parse(readFileSync(file === '-' ? 0 : file, 'utf8'))
}

async function main(argv) {
  const args = argv.slice(2)
  if (!args.length || args.includes('--help') || args.includes('-h')) {
    console.log(HELP)
    return
  }
  const opt = (name) => {
    const i = args.indexOf(name)
    return i < 0 ? undefined : args[i + 1]
  }
  const flag = ['--run', '--headless'].find((f) => args.includes(f))
  const plan = readPlan(flag ? opt(flag) : args[0])
  const compiled = compile(plan)
  if (!flag) {
    console.log(JSON.stringify(compiled.commands))
    return
  }
  let result
  if (flag === '--run') {
    result = await runLive(compiled, {
      label: plan.label ?? 'codemode',
      document: plan.doc,
      port: Number(opt('--port') ?? 47800),
      timeout: Number(opt('--timeout') ?? 60),
    })
  } else {
    if (!opt('--in') || !opt('--out')) throw new Error('--headless needs --in and --out')
    result = runHeadless(compiled, opt('--in'), opt('--out'))
  }
  console.log(JSON.stringify(result))
  process.exit(result.ok ? 0 : 1)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv).catch((e) => {
    console.error(e.message)
    process.exit(1)
  })
}
