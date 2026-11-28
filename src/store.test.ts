import { describe, expect, it } from 'vitest'
import { migrate, validate } from './store'
import { cards, cardYield } from './data/catalog'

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
