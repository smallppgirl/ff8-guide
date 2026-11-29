import { useState } from 'react'
import { ArrowDown, Coins, Bone, Droplets, Feather, Fish, Flame, Gem, Layers2, Package, Snowflake, Sparkles, Sword, Tornado, Zap } from 'lucide-react'
import { cards, collectionCards, collectionGoals, gfs, materials, positiveCount } from './data/catalog'
import { apRemaining, encounters, encountersNeeded, material, onHand, recipePlan, recipes, recordBatch, type EncounterId, type StockItem } from './data/quantities'
import { useProgress } from './store'
import { Meter, illustrationFor } from './ui'

const itemIcons = {
  'fish-fin': Fish, water: Droplets, 'energy-crystal': Gem, 'pulse-ammo': Zap,
  adamantine: Gem, 'dragon-fang': Bone, gil: Coins, windmill: Tornado, tornado: Tornado,
  'north-wind': Snowflake, blizzaga: Snowflake, 'dynamo-stone': Zap, thundaga: Zap,
  'red-fang': Flame, firaga: Flame, 'wizard-stone': Sparkles, 'cockatrice-pinion': Feather,
  'chefs-knife': Sword, 'mesmerize-blade': Sword, 'steel-pipe': Package, 'inferno-fang': Flame,
  regen: Sparkles, break: Gem, death: Sparkles, fire: Flame, cure: Sparkles, blizzard: Snowflake,
  esuna: Sparkles, double: Layers2, 'magical-lamp': Flame, protect: Gem, shell: Gem, blind: Sparkles, demi: Sparkles,
}

export function StockIcon({ item }: { item: StockItem }) {
  const image = illustrationFor(item.kind === 'cards' ? `${item.name} 卡片` : item.name)
  const [failed, setFailed] = useState(false)
  const Icon = item.kind === 'cards' ? Layers2 : itemIcons[item.key as keyof typeof itemIcons] ?? Package
  return <span className={`stock-icon stock-${item.kind}`} aria-hidden="true">
    {image && !failed ? <img src={image.path} alt="" loading="lazy" onError={() => setFailed(true)} /> : <Icon size={19} />}
  </span>
}

export function QuantityInput({ label, value, max = Number.MAX_SAFE_INTEGER, change }: {
  label: string; value: number; max?: number; change: (value: number) => void
}) {
  return <input type="number" inputMode="numeric" aria-label={label} min="0" max={max} step="1" value={value}
    onChange={event => {
      const next = Number(event.target.value)
      if (positiveCount(next) && next <= max) change(next)
    }} />
}

function InventoryInput({ item }: { item: StockItem }) {
  const value = useProgress(state => onHand(state.progress, item))
  return <QuantityInput value={value} label={`${item.name} 持有数量`} change={next => {
    const { save, progress } = useProgress.getState()
    save({ [item.kind]: { ...progress[item.kind], [item.key]: next } })
  }} />
}

export function SkillPlan({ gfId, skill, area = 'beach', compact = false }: {
  gfId: string; skill: string; area?: 'beach' | 'cavern' | 'training' | 'both'; compact?: boolean
}) {
  const gf = gfs.find(entry => entry.id === gfId)
  const ability = gf?.skills.find(entry => entry[0] === skill)
  const key = `${gfId}/${skill}`
  const progress = useProgress(state => state.progress)
  const [undo, setUndo] = useState<{ key: string; previous: number; current: number }>()
  if (!gf || !ability || ability[1] === 0) return null

  const target = ability[1]
  const value = Math.min(target, progress.skillAp[key] ?? 0)
  const learned = !!progress.skills[key] || (key === 'quezacotl/Card' && !!progress.tasks['learn-card'])
  const remaining = apRemaining(target, value)
  const encounterIds: EncounterId[] = area === 'training' ? ['grat', 'rex'] :
    area === 'both' ? ['fish', 'fishPair', 'grat', 'rex'] :
    area === 'cavern' ? ['buel', 'fish', 'fishPair'] : ['fish', 'fishPair']

  function write(next: number) {
    const { save, progress } = useProgress.getState()
    save({ skillAp: { ...progress.skillAp, [key]: next } })
  }

  function add(reward: number) {
    const before = Math.min(target, useProgress.getState().progress.skillAp[key] ?? 0)
    const next = Math.min(target, before + reward)
    write(next)
    setUndo({ key, previous: before, current: next })
  }

  return <section className={`quantity-panel ${compact ? 'quantity-compact' : ''}`} aria-label={`${gf.name} ${skill} AP 计划`}>
    <div className="spread quantity-heading"><div><small>{gf.name} · GF Learn</small><h3>{skill} <span>· {target} AP</span></h3></div>
      <span className="quantity-status" role="status">{learned ? '已学会' : remaining === 0 ? 'AP 已达成' : `还差 ${remaining} AP`}</span></div>
    <div className="spread quantity-entry"><span>游戏内当前 AP</span><QuantityInput value={value} max={target} label={`${gf.name} ${skill} 当前 AP`} change={next => { write(next); setUndo(undefined) }} /></div>
    <Meter value={learned ? target : value} max={target} label={`${skill} AP 进度`} />
    {ability[2] && <p className="muted">前置条件 · {ability[2]}</p>}
    {!learned && remaining > 0 && <ul className="encounter-list">
      {encounterIds.map(id => {
        const encounter = encounters[id]
        const unit = id === 'fishPair' ? '场' : '只'
        return <li key={id}>
          <div><strong>{encounter.name}</strong><small>{encounter.location} · {encounter.ap} AP / {unit}</small></div>
          <span>再打 {encountersNeeded(remaining, encounter.ap)} {unit}</span>
          <button type="button" onClick={() => add(encounter.ap)} aria-label={`记录 ${encounter.name} +${encounter.ap} AP`}>+{encounter.ap} AP</button>
        </li>
      })}
    </ul>}
    {remaining === 0 && !learned && <button type="button" className="quantity-undo" onClick={() => {
      const { save, progress } = useProgress.getState()
      save({
        skills: { ...progress.skills, [key]: true },
        tasks: key === 'quezacotl/Card' ? { ...progress.tasks, 'learn-card': true } : progress.tasks,
      })
    }}>确认游戏内已学会</button>}
    {undo?.key === key && undo.current === value && <button type="button" className="quantity-undo" onClick={() => { write(undo.previous); setUndo(undefined) }}>撤销上次 AP 记录</button>}
    <p className="muted">{learned ? '技能已在 GF 清单中确认。' : remaining === 0 ? '在 GF 菜单确认学成，再勾选任务。' : '每次战斗后按实际获得的 AP 记录。场数按所选编成单独估算。'}</p>
  </section>
}

export function TrainingPlan() {
  const [selected, setSelected] = useState('quezacotl/Card Mod')
  const [gfId, skill] = selected.split('/')
  return <><label className="training-select">要练的 GF 技能
    <select value={selected} onChange={event => setSelected(event.target.value)}>
      {gfs.map(gf => <optgroup label={gf.name} key={gf.id}>
        {gf.skills.filter(([, ap]) => ap > 0).map(([name]) => <option key={name} value={`${gf.id}/${name}`}>{name}</option>)}
      </optgroup>)}
    </select></label>
    <SkillPlan key={selected} gfId={gfId} skill={skill} area="training" />
  </>
}

export function CardTargets({ ids }: { ids: string }) {
  const { progress, save } = useProgress()
  return <section className="quantity-panel" aria-label="卡片收集清单">
    <div className="spread quantity-heading"><h3>卡片收集清单</h3><label>路线 <select value={progress.mode} onChange={event => save({ mode: event.target.value === 'full' ? 'full' : 'fast' })}><option value="fast">快速强化</option><option value="full">极限开局</option></select></label></div>
    {ids.split(' ').map(id => {
      const card = collectionCards.find(entry => entry.id === id)
      if (!card) return null
      const item: StockItem = { key: id, name: card.name, kind: 'cards' }
      const count = onHand(progress, item)
      const target = card.target[progress.mode === 'full' ? 1 : 0]
      return <div className="stock-row" key={id}>
        <StockIcon item={item} /><div><strong>{card.name}</strong><small>{card.source}</small></div>
        <span>{target ? `${count} / ${target} 张 · ${count >= target ? '已达标' : `还差 ${target - count} 张`}` : `持有 ${count} 张 · 可选`}</span>
        <InventoryInput item={item} />
      </div>
    })}
  </section>
}

export function RefinementFlow({ id, target, compact = false }: { id: string; target?: number; compact?: boolean }) {
  const progress = useProgress(state => state.progress)
  const [message, setMessage] = useState('')
  const steps = recipes[id]
  if (!steps) return null
  const card = cards.find(entry => entry.id === id)
  const last = steps[steps.length - 1].output.item
  const cardTarget = card?.target[progress.mode === 'full' ? 1 : 0] ?? 0
  const goal = target ?? (card && cardTarget ? Math.floor(cardTarget / card.group) * card.yield : undefined)
  const plan = goal === undefined ? undefined : recipePlan(steps, progress, goal)
  const need = plan?.[0].shortfall
  const recipeInput = steps[0].input.item
  const stocks = [recipeInput, ...steps.map(({ output }) => output.item)]

  return <section className={`quantity-panel ${compact ? 'quantity-compact' : ''}`} aria-label={`${last.name} 精制流程`}>
    <div className="spread quantity-heading"><h3>{last.name} 精制</h3>
      {goal !== undefined && <span className="quantity-status">{onHand(progress, last)} / {goal} 目标</span>}
    </div>
    {goal !== undefined && <p>{onHand(progress, last) >= goal ? '成品已达标。' : need ? `按现有库存，还需 ${need} ${recipeInput.name}。` : '当前材料足够，按顺序精制即可。'}</p>}
    <div className="flow-stock" aria-label="实际持有数量">
      {stocks.map(item => <div key={`${item.kind}/${item.key}`}><span><StockIcon item={item} />{item.name}</span><InventoryInput item={item} /></div>)}
    </div>
    <ol className="recipe-steps">
      {steps.map((recipe, index) => {
        const { input, output, ability } = recipe
        const batches = Math.floor(onHand(progress, input.item) / input.quantity)
        const planned = plan?.[index]
        return <li key={ability}>
          <div className="recipe-line"><span><StockIcon item={input.item} />{input.item.name} ×{input.quantity}</span><ArrowDown size={16} aria-hidden="true" /><strong><StockIcon item={output.item} />{output.item.name} ×{output.quantity}</strong></div>
          <div className="spread recipe-action"><span><strong>{ability}</strong> · 可做 {batches} 批{planned ? ` · 目标还需 ${planned.batches} 批` : ''}</span>
            <button type="button" disabled={batches === 0} aria-label={`记录已精制 ${output.item.name} 一批`} onClick={() => {
              const { progress, save } = useProgress.getState()
              const next = recordBatch(progress, recipe)
              if (next) {
                save(next)
                setMessage(`已记录 ${output.item.name}，当前持有 ${onHand(next, output.item)}。`)
              }
            }}>记录已做 1 批</button></div>
        </li>
      })}
    </ol>
    <p className="muted">游戏中实际精制后再记录。库存可按游戏校正。魔法数量记录全队总量，每个角色每种最多 100。</p>
    {message && <p className="muted" role="status">{message}</p>}
  </section>
}

function StockChecklist({ title, entries, showReady = false }: {
  title: string; entries: readonly { id: string; name: string; target: number; source: string }[]; showReady?: boolean
}) {
  const progress = useProgress(state => state.progress)
  const ready = entries.every(entry => (progress.materials[entry.id] ?? 0) >= entry.target)
  return <section className="quantity-panel" aria-label={title}>
    <div className="spread quantity-heading"><h3>{title}</h3>{showReady && <span className="quantity-status">{ready ? '材料已集齐' : '收集中'}</span>}</div>
    {entries.map(entry => {
      const item = material(entry.id, entry.name)
      const have = onHand(progress, item)
      const remaining = Math.max(0, entry.target - have)
      return <div className="stock-row" key={entry.id}>
        <StockIcon item={item} /><div><strong>{entry.name}</strong><small>{entry.source}</small></div>
        <span>{have} / {entry.target} · {remaining ? `还差 ${remaining}` : '已达标'}</span>
        <InventoryInput item={item} />
      </div>
    })}
  </section>
}

export function MaterialChecklist() {
  return <StockChecklist title="狮子心材料清单" entries={materials} showReady />
}

export function CollectionChecklist({ group }: { group: keyof typeof collectionGoals }) {
  return <StockChecklist title="抽取与道具目标" entries={collectionGoals[group]} />
}
