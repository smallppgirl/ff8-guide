import { useState } from 'react'
import { BookMarked, Layers2, FlaskConical, Minus, Plus, Swords, Zap } from 'lucide-react'
import { Link, NavLink, Navigate, useParams } from 'react-router-dom'
import { attributes, cards, cardYield, gfs, magic, materials, positiveCount, type Attribute } from './data/catalog'
import { Check, Figure, Meter, Modal } from './ui'
import { useProgress } from './store'

const categories = [['cards', '卡片'], ['gf', 'GF'], ['magic', '融合'], ['monsters', '怪物'], ['weapons', '武器'], ['versions', '版本']]

export function CardCatalog() {
  const { progress, save } = useProgress()
  const [selected, setSelected] = useState<typeof cards[number]>()
  return <>
    <div className="spread"><h2>Triple Triad 卡片</h2><label className="inline-field">路线 <select value={progress.mode} onChange={event => save({ mode: event.target.value === 'full' ? 'full' : 'fast' })}>
      <option value="fast">快速强化</option><option value="full">极限开局</option>
    </select></label></div>
    <p className="muted">数量为当前持有。精制产量为理论总量，单角色每种魔法最多持有 100 个。</p>
    <div className="catalog-grid">{cards.map(card => {
      const count = progress.cards[card.id] ?? 0
      const target = card.target[progress.mode === 'full' ? 1 : 0]
      function change(delta: number) {
        const next = count + delta
        if (positiveCount(next)) save({ cards: { ...progress.cards, [card.id]: next } })
      }
      return <section className="panel catalog-card" key={card.id}>
        <div className="catalog-icon"><Layers2 size={26} aria-hidden="true" /></div>
        <Figure title={`${card.name} 卡片`} hideMissing />
        <button className="text-button card-title" onClick={() => setSelected(card)}>{card.name}</button>
        <p>可精制 <strong>{cardYield(count, card)}</strong> {card.result}</p>
        {target > 0 && <Meter value={count} max={target} label={`${card.name} 收集进度`} />}
        <div className="counter"><button aria-label={`减少 ${card.name}`} disabled={count === 0} onClick={() => change(-1)}><Minus size={18} /></button>
          <output aria-label={`${card.name} 当前持有`}>{count}{target > 0 ? ` / ${target}` : ''}</output>
          <button aria-label={`增加 ${card.name}`} onClick={() => change(1)}><Plus size={18} /></button></div>
      </section>
    })}</div>
    {selected && <Modal title={selected.name} close={() => setSelected(undefined)}>
      <Figure title={`${selected.name} 卡片`} /><p><strong>获取地点</strong> · {selected.source}</p>
      <p><strong>精制</strong> · {selected.group} 张卡 → {selected.item} → {selected.ability} → {selected.yield} × {selected.result}</p>
    </Modal>}
  </>
}

export function GFTracker() {
  const { progress, save } = useProgress()
  return <div className="stack">{gfs.map(gf => {
    const learned = ([name, ap]: typeof gf.skills[number]) => ap === 0 || !!progress.skills[`${gf.id}/${name}`]
    const next = gf.skills.find(skill => !learned(skill) && (!skill[2] || !gf.skills.some(entry => entry[0] === skill[2] && !learned(entry))))
    return <section className="panel" key={gf.id}>
      <div className="spread"><h2>{gf.name}</h2><span className="tag">{gf.element}</span></div>
      <p className="muted">{gf.source}</p>
      <Figure title={`${gf.name} GF`} hideMissing />
      <Meter value={gf.skills.filter(learned).length} max={gf.skills.length} label={`${gf.name} 学习进度`} />
      {next && <p>下一推荐 · <strong>{next[0]}</strong></p>}
      {gf.skills.map(([name, ap, prerequisite]) => {
        const key = `${gf.id}/${name}`
        return ap === 0 ? <p className="initial" key={key}>{name} · 初始</p> :
          <Check key={key} label={prerequisite ? `${name} · 前置 ${prerequisite}` : name} checked={!!progress.skills[key]} aside={`${ap} AP`}
            change={checked => save({ skills: { ...progress.skills, [key]: checked } })} />
      })}
    </section>
  })}</div>
}

export function WeaponTracker() {
  const { progress, save } = useProgress()
  const ready = materials.every(item => (progress.materials[item.id] ?? 0) >= item.target)
  return <section className="panel"><div className="spread"><h2><Swords size={25} /> Lion Heart</h2><span className="tag">{ready ? '材料已集齐' : '收集中'}</span></div>
    <p>在 Disc 1 收齐三种材料，带 2,000 Gil 到武器改造店。</p>
    <Figure title="Lion Heart" hideMissing />
    <div className="material-diagram" aria-label="三种材料合成 Lion Heart"><div>{materials.slice(0, 3).map(item => <span key={item.id}>{item.name} × {item.target}</span>)}</div><strong>↓ Lion Heart</strong></div>
    {materials.map(item => {
      const value = progress.materials[item.id] ?? 0
      return <div className="material" key={item.id}><label className="spread">
        <span>{item.name} <small> / {item.target}</small></span>
        <input type="number" min="0" step="1" value={value} onChange={event => {
          const next = Number(event.target.value)
          if (positiveCount(next)) save({ materials: { ...progress.materials, [item.id]: next } })
        }} /></label><p className="muted">{item.source}</p><Meter value={value} max={item.target} label={`${item.name} 收集进度`} /></div>
    })}
  </section>
}

function MagicCalculator() {
  const [attribute, setAttribute] = useState<Attribute>('Str')
  const [spell, setSpell] = useState('Tornado')
  const [stock, setStock] = useState(100)
  const known = Object.entries(magic).filter(([, values]) => values[attribute] !== undefined)
  const bonus = (amount: number) => Math.floor(amount * stock / 100)
  const selected = magic[spell][attribute]
  return <section className="panel">
    <h2><FlaskConical size={24} /> Junction 融合计算器</h2>
    <p className="muted">按魔法库存估算基础加成。角色基础属性及 GF 百分比能力单独计算。资料仍待独立核实。</p>
    <div className="field-grid"><label>属性<select value={attribute} onChange={event => {
      const next = event.target.value as Attribute
      setAttribute(next)
      if (magic[spell][next] === undefined) setSpell(Object.keys(magic).find(key => magic[key][next] !== undefined)!)
    }}>{attributes.map(item => <option key={item}>{item}</option>)}</select></label>
    <label>魔法<select value={spell} onChange={event => setSpell(event.target.value)}>{known.map(([name]) => <option key={name}>{name}</option>)}</select></label></div>
    <label className="range-field">库存数量 · {stock}<input type="range" min="0" max="100" value={stock} onChange={event => setStock(Number(event.target.value))} /></label>
    <output className="bonus" aria-label="基础加成">+{bonus(selected ?? 0)} {attribute}</output>
    <h3>同数量对比</h3>{known.sort((a, b) => (b[1][attribute] ?? 0) - (a[1][attribute] ?? 0)).map(([name, values]) =>
      <div className="comparison" key={name}><span>{name}</span><Meter value={bonus(values[attribute] ?? 0)} max={Math.max(...known.map(([, data]) => bonus(data[attribute] ?? 0)))} label={`${name} 加成`} /><strong>+{bonus(values[attribute] ?? 0)}</strong></div>)}
  </section>
}

const enemies = [
  ['Bite Bug', 'Balamb Garden 外 · 抽取 Fire；可尝试 Card。'],
  ['Glacial Eye', 'Balamb Garden 外 · 抽取 Blizzard 和 Cure。'],
  ['Ifrit', '炎洞 · 冰属性攻击与 Shiva。'],
  ['Fastitocalon-F', 'Balamb 海滩 · 削弱后 Card，适合刷 AP。'],
  ['Elvoret', 'Dollet 电波塔 · 战斗结束前 Draw Siren。'],
  ['X-ATM092', 'Dollet · 雷属性攻击，首次遭遇先撤退。'],
  ['Diablos', 'Magical Lamp · 使用 Blind 降低物理威胁。'],
  ['Grat', '训练中心 · 抽取 Sleep / Silence。'],
  ['T-Rexaur', '训练中心 · 用 Blind 和冰魔法降低压力。'],
  ['Grendel', 'Galbadia Garden 附近 · 低等级掉落 Dragon Fang。'],
]
function Monsters() {
  return <div className="stack">{enemies.map(([name, notes]) => <section className="panel" key={name}><h2>{name}</h2><p>{notes}</p></section>)}</div>
}

export function Database() {
  const { category = 'cards' } = useParams()
  if (!categories.some(([id]) => id === category)) return <Navigate to="/database" replace />
  return <><div className="eyebrow"><BookMarked size={17} /> FFVIII</div><h1>资料库</h1>
    <nav className="tabs" aria-label="资料分类">{categories.map(([id, title]) => <NavLink key={id} to={`/database/${id}`} className={category === id ? 'active' : ''}>{title}</NavLink>)}</nav>
    {category === 'cards' && <CardCatalog />}
    {category === 'gf' && <GFTracker />}
    {category === 'magic' && <MagicCalculator />}
    {category === 'monsters' && <Monsters />}
    {category === 'weapons' && <WeaponTracker />}
    {category === 'versions' && <section className="panel"><h2><Zap size={24} /> 适用版本</h2><p>Steam 2013 与 2019 Remastered，限纯画质 MOD。平衡修改会影响战斗与精制配方。</p><Link to="/guide/steam">阅读 Steam 辅助功能 →</Link></section>}
  </>
}
