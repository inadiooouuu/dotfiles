import { describe, it } from 'node:test'
import assert from 'node:assert'
import { compile, digest } from './codemode.mjs'

describe('Plan compiler', () => {
  it('Must merge text defaults and map size, weight and color when a text node is compiled', () => {
    const { commands } = compile({
      text: { fontFamily: 'Inter', fontSize: 13, fill: '#000000' },
      steps: [{ text: 'Hello world', size: 12, weight: 'Medium', color: '#111111' }],
    })
    assert.deepStrictEqual(commands, [
      {
        command: 'node.create',
        params: {
          type: 'text',
          name: 'Hello world',
          text: 'Hello world',
          props: { fontFamily: 'Inter', fontSize: 12, fontStyle: 'Medium', fill: '#111111' },
        },
      },
    ])
  })

  it('Must map layout shorthands and add empty fills and hug height when a frame has row, pad, radius and fill width', () => {
    const { commands } = compile({
      steps: [{ frame: 'Row', row: 8, pad: [4, 8], radius: 6, w: 'fill' }],
    })
    assert.deepStrictEqual(commands[0].params, {
      type: 'frame',
      name: 'Row',
      props: {
        layout: 'horizontal',
        gap: 8,
        padding: [4, 8],
        cornerRadius: 6,
        sizingH: 'fill',
        sizingV: 'hug',
        fills: [],
      },
    })
  })

  it('Must emit children after their parent with a $ref parent and an auto alias when the parent has no alias', () => {
    const { commands, origins } = compile({
      steps: [{ frame: 'Card', col: 4, children: [{ rect: 'Bar', w: 10, h: 2 }, { text: 'Hi' }] }],
    })
    assert.strictEqual(commands.length, 3)
    assert.strictEqual(commands[0].as, '_n0')
    assert.deepStrictEqual(commands[1].params.parent, { $ref: '_n0' })
    assert.deepStrictEqual(commands[2].params.parent, { $ref: '_n0' })
    assert.strictEqual(commands[1].params.width, 10)
    assert.strictEqual(commands[1].params.height, 2)
    assert.deepStrictEqual(origins, ['steps[0]', 'steps[0].children[0]', 'steps[0].children[1]'])
  })

  it('Must turn @alias strings into $ref in parent and set ids and keep plain numbers when they are compiled', () => {
    const { commands } = compile({
      steps: [{ rect: 'R', parent: '@x' }, { set: ['@x', 5], fill: 'none' }],
    })
    assert.deepStrictEqual(commands[0].params.parent, { $ref: 'x' })
    assert.deepStrictEqual(commands[1], {
      command: 'node.set',
      params: { ids: [{ $ref: 'x' }, 5], fills: [] },
    })
  })

  it('Must keep numeric placeholders whole and replace partial placeholders in text when a template is used', () => {
    const { commands } = compile({
      templates: {
        badge: {
          frame: 'badge/{key}',
          radius: '{r}',
          pad: '{pad}',
          children: [{ text: 'Count {n} items', size: '{size}' }],
        },
      },
      steps: [{ use: 'badge', with: { key: 'a', r: 999, pad: [2, 4], n: 3, size: 11 } }],
    })
    assert.strictEqual(commands[0].params.name, 'badge/a')
    assert.strictEqual(commands[0].params.props.cornerRadius, 999)
    assert.deepStrictEqual(commands[0].params.props.padding, [2, 4])
    assert.strictEqual(commands[1].params.text, 'Count 3 items')
    assert.strictEqual(commands[1].params.props.fontSize, 11)
  })

  it('Must expand one node per item with the index available and the alias suffixed when each is used', () => {
    const { commands } = compile({
      templates: { tag: { rect: '{label}-{i}' } },
      steps: [{ each: [{ label: 'A' }, { label: 'B' }], use: 'tag', as: 'tag' }],
    })
    assert.strictEqual(commands.length, 2)
    assert.deepStrictEqual(
      commands.map((c) => [c.params.name, c.as]),
      [
        ['A-0', 'tag_0'],
        ['B-1', 'tag_1'],
      ],
    )
  })

  it('Must resolve a $token to its value and must throw with the path when the token is unknown', () => {
    const { commands } = compile({ tokens: { ink: '#18181B' }, steps: [{ rect: 'R', fill: '$ink' }] })
    assert.strictEqual(commands[0].params.props.fill, '#18181B')
    assert.throws(
      () => compile({ tokens: {}, steps: [{ rect: 'R', fill: '$nope' }] }),
      { message: /^steps\[0\]\.fill: unknown token \$nope$/ },
    )
  })

  it('Must throw with the step path when a node has no type key', () => {
    assert.throws(() => compile({ steps: [{ name: 'x' }] }), { message: /^steps\[0\]: / })
  })

  it('Must pass a raw command through and convert @alias strings to $ref when the params hold them', () => {
    const { commands } = compile({
      steps: [{ command: 'edit.delete', params: { ids: ['@a', 7], target: '@b', mode: 'keep' } }],
    })
    assert.deepStrictEqual(commands[0], {
      command: 'edit.delete',
      params: { ids: [{ $ref: 'a' }, 7], target: { $ref: 'b' }, mode: 'keep' },
    })
  })

  it('Must map aliases to ids on success and read the failing step on error when a batch result comes back', () => {
    const compiled = compile({
      steps: [{ frame: 'Card', as: 'card', children: [{ rect: 'R' }] }, { set: ['@card'], fill: '#fff' }],
    })
    assert.deepStrictEqual(
      digest(compiled, { isError: false, text: JSON.stringify([{ id: '1:1' }, { id: '1:2' }, { ok: true }]) }),
      { ok: true, steps: 3, ids: { card: '1:1' } },
    )
    const failing = compile({ steps: [{ rect: 'a' }, { rect: 'b' }, { rect: 'c' }, { rect: 'd' }] })
    assert.deepStrictEqual(
      digest(failing, { isError: true, text: 'Batch stopped: step 3 failed with invalid id' }),
      { ok: false, error: 'Batch stopped: step 3 failed with invalid id', at: 'steps[3]' },
    )
  })
})
