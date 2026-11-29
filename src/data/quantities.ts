import { cards } from './catalog'

export type StockKind = 'cards' | 'materials'
export type StockItem = { key: string; name: string; kind: StockKind }
export type Amount = { item: StockItem; quantity: number }
export type RecipeStep = { input: Amount; output: Amount; ability: string }
export type Stock = Record<StockKind, Record<string, number>>

export const material = (key: string, name: string): StockItem => ({ key, name, kind: 'materials' })
const cardItem = ({ id, name }: typeof cards[number]): StockItem => ({ key: id, name, kind: 'cards' })

function step(input: StockItem, quantity: number, ability: string, output: StockItem, yieldCount: number): RecipeStep {
  return { input: { item: input, quantity }, ability, output: { item: output, quantity: yieldCount } }
}

const itemKey = (name: string) => name.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const fromName = (name: string) => material(itemKey(name), name)

export const recipes: Record<string, RecipeStep[]> = Object.fromEntries(cards.map(card => {
  const item = fromName(card.item)
  if (card.ability === 'Card Mod') {
    return [card.id, [step(cardItem(card), card.group, 'Card Mod', item, card.yield)]]
  }
  return [card.id, [
    step(cardItem(card), card.group, 'Card Mod', item, 1),
    step(item, 1, card.ability, fromName(card.result), card.yield),
  ]]
}))
recipes['fish-fin'] = [step(material('fish-fin', 'Fish Fin'), 1, 'I Mag-RF', material('water', 'Water'), 20)]

export const recipeMaterialKeys = [...new Set(Object.values(recipes).flatMap(steps =>
  steps.flatMap(({ input, output }) => [input.item, output.item])
    .filter(item => item.kind === 'materials').map(item => item.key)
))]

export function onHand(stock: Stock, item: StockItem) {
  return stock[item.kind][item.key] ?? 0
}

export function recipePlan(steps: RecipeStep[], stock: Stock, target: number) {
  let shortfall = Math.max(0, target - onHand(stock, steps[steps.length - 1].output.item))
  return steps.slice().reverse().map(({ input, output, ability }) => {
    const batches = Math.ceil(shortfall / output.quantity)
    const needed = batches * input.quantity
    shortfall = Math.max(0, needed - onHand(stock, input.item))
    return { input, output, ability, batches, needed, shortfall }
  }).reverse()
}

export function recordBatch(stock: Stock, { input, output }: RecipeStep): Stock | undefined {
  const remaining = onHand(stock, input.item) - input.quantity
  const produced = onHand(stock, output.item) + output.quantity
  if (remaining < 0 || !Number.isSafeInteger(produced)) return undefined
  const next = { cards: { ...stock.cards }, materials: { ...stock.materials } }
  next[input.item.kind][input.item.key] = remaining
  next[output.item.kind][output.item.key] = produced
  return next
}

export const encounters = {
  buel: { name: 'Buel', image: 'Buel', ap: 1, location: 'Fire Cavern 炎洞' },
  fish: { name: 'Fastitocalon-F', image: 'Fastitocalon-F', ap: 3, location: 'Balamb 海滩' },
  fishPair: { name: 'Fastitocalon-F ×2', image: 'Fastitocalon-F', ap: 6, location: 'Balamb 海滩 · 双鱼编成' },
  grat: { name: 'Grat', image: 'Grat', ap: 2, location: 'Balamb Garden 训练中心' },
  rex: { name: 'T-Rexaur', image: 'T-Rexaur', ap: 10, location: 'Balamb Garden 训练中心' },
} as const
export type EncounterId = keyof typeof encounters

export const apRemaining = (target: number, current: number) => Math.max(0, target - current)
export const encountersNeeded = (remaining: number, reward: number) => Math.ceil(remaining / reward)
