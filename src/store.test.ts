import { describe, expect, it } from 'vitest'
import { migrate, validate } from './store'
import { cards, cardYield } from './data/catalog'
import { apRemaining, encountersNeeded, onHand, recipePlan, recipes, recordBatch } from './data/quantities'

describe('progress files', () => {
  it('migrates legacy task, GF skill, card, mode and theme without changing the source', () => {
    const legacy = { tasks: { 't3-5': true, 'g0-1': true }, cards: { 4: 19 }, mode: 'full' }
    const progress = migrate(legacy, 'dark')
    expect(progress.tasks).toEqual({ 'draw-siren': true })
    expect(progress.skills).toEqual({ 'quezacotl/Card Mod': true })
    expect(progress.cards).toEqual({ elnoyle: 19 })
    expect(progress.mode).toBe('full')
    expect(progress.theme).toBe('dark')
    expect(validate(JSON.parse(JSON.stringify(progress)))).toEqual(progress)
    expect(legacy.tasks['t3-5']).toBe(true)
  })
  it('rejects invalid quantities, switches and chapter IDs', () => {
    const progress = migrate(null, 'auto')
    expect(progress.theme).toBe('system')
    for (const cards of [{ elnoyle: -1 }, { elnoyle: 0.5 }, { unknown: 1 }]) {
      expect(() => validate({ ...progress, cards })).toThrow()
    }
    expect(() => validate({ ...progress, lastChapter: 'other' })).toThrow()
    expect(() => validate({ ...progress, mode: 'invalid' })).toThrow()
  })
})

describe('card refinement', () => {
  it('requires ten Elnoyle per crystal and does not use fractions', () => {
    const recipe = cards.find(card => card.id === 'elnoyle')!
    expect([0, 9, 10, 19, 20].map(count => cardYield(count, recipe))).toEqual([0, 0, 10, 10, 20])
  })
})


describe('AP and material plans', () => {
  it('rounds up encounters independently and stops at zero remaining', () => {
    const from20 = apRemaining(40, 20)
    expect([from20, encountersNeeded(from20, 3), encountersNeeded(from20, 6)]).toEqual([20, 7, 4])
    const from22 = apRemaining(40, 22)
    expect([from22, encountersNeeded(from22, 3), encountersNeeded(from22, 6)]).toEqual([18, 6, 3])
    expect(apRemaining(40, 42)).toBe(0)
  })

  it('reads historical V2 files with no AP field, and round-trips new inventory', () => {
    const { skillAp: _, ...old } = migrate({ tasks: { 't1-0': true }, cards: { 4: 9 } }, 'dark')
    const upgraded = validate(old)
    expect(upgraded.skillAp).toEqual({})
    expect(upgraded.tasks['learn-card']).toBe(true)
    expect(upgraded.cards.elnoyle).toBe(9)
    const current = { ...upgraded, skillAp: { 'quezacotl/Card': 22 }, materials: { 'energy-crystal': 1, water: 20 } }
    expect(validate(JSON.parse(JSON.stringify(current)))).toEqual(current)
  })

  it('credits existing intermediates and records only complete, available batches', () => {
    const steps = recipes.elnoyle
    const partial = { cards: { elnoyle: 9 }, materials: { 'energy-crystal': 1 } }
    expect(recipePlan(steps, { cards: {}, materials: {} }, 12).map(entry => entry.needed)).toEqual([20, 2])
    expect(recipePlan(steps, partial, 12).map(entry => entry.shortfall)).toEqual([1, 1])
    expect(recordBatch(partial, steps[0])).toBeUndefined()
    const withTen = { ...partial, cards: { elnoyle: 10 } }
    const intermediate = recordBatch(withTen, steps[0])!
    expect(intermediate.cards.elnoyle).toBe(0)
    expect(onHand(intermediate, steps[0].output.item)).toBe(2)
    expect(recordBatch(intermediate, steps[0])).toBeUndefined()
    const result = recordBatch(recordBatch(intermediate, steps[1])!, steps[1])!
    expect(result.materials).toEqual({ 'energy-crystal': 0, 'pulse-ammo': 20 })
    expect(withTen.cards.elnoyle).toBe(10)
    expect(recipePlan(steps, result, 12).map(entry => entry.shortfall)).toEqual([0, 0])
  })
})
