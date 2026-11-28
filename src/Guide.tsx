import { useEffect, type ComponentType, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Compass, Heart, Shield, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Check, Figure, Flow, Meter } from './ui'
import { useProgress } from './store'
import chapters from './data/chapters.json'
import tasks from './data/tasks.json'

const content = import.meta.glob<{ default: ComponentType<{ components: Record<string, ComponentType<{ children?: ReactNode }>> }> }>('./content/chapters/*.mdx', { eager: true })
const illustrations: Record<string, string[]> = {
  'fire-cavern': ['Balamb Garden 教室电脑', '炎之洞窟入口与 Ifrit'],
  beach: ['Balamb 海滩位置', 'Fastitocalon-F'],
  'triple-triad': ['学校大厅的 MiniMog 跑步男孩', 'Balamb 站的卡片女王'],
  'first-cards': ['Balamb 镇入口女孩', 'Garden 学校门卫'],
  dollet: ['Dollet 登陆点与桥', 'Seifer'],
  'radio-tower': ['Dollet 电波塔', 'Elvoret 与 Siren'],
  escape: ['X-ATM092'],
  diablos: ['Zell 家', '训练中心 Granaldo', '魔法灯与 Diablos'],
  'second-cards': ['食堂 Trepie', 'Elnoyle 与 Mesmerize'],
  training: ['训练中心 T-Rexaur'],
  'lion-heart': ['Galbadia Garden 森林', '无名王之墓与 Minotaur', 'Lion Heart'],
}
const time: Record<string, string> = { 'fire-cavern': '20–35 分钟', beach: '25–50 分钟', 'triple-triad': '20–40 分钟', 'first-cards': '30–60 分钟', dollet: '30–60 分钟', 'radio-tower': '10–20 分钟', escape: '5–10 分钟', diablos: '30–45 分钟', 'second-cards': '40–90 分钟', training: '按需练习', 'lion-heart': 'Disc 1 后续' }
const mechanics = ['取得卡片', 'Card Mod 精制成道具', '学习对应的 Mag-RF', '将魔法融合到属性']
const mainPath = ['fire-cavern', 'beach', 'triple-triad', 'first-cards', 'dollet', 'radio-tower', 'escape', 'diablos', 'second-cards', 'training', 'summary', 'lion-heart']

export function Overview() {
  const progress = useProgress(state => state.progress)
  const required = tasks.filter(task => !task.optional)
  const done = required.filter(task => progress.tasks[task.id]).length
  const current = chapters.find(chapter => chapter.id === progress.lastChapter) ?? chapters[0]
  return <>
    <div className="hero">
      <div><p className="hero-series">FINAL FANTASY VIII</p><h1>从零开始，<br />打造最强开局</h1><p>Steam 2013 / 2019 Remastered · Disc 1</p></div>
      <span aria-hidden="true" className="roman">VIII</span>
    </div>
    <Figure title="Balamb Garden 外景" eager hideMissing />
    <p className="lede">从 Balamb Garden 出发，用卡片精制和魔法融合强化队伍。沿着学校、海滩和 Dollet 的路线，一步步准备 Timber 与狮子心。</p>
    <section className="panel resume"><div className="spread"><div><h2>你的攻略进度</h2><p>当前章节 · {current.title}</p></div><strong>{Math.round(done / required.length * 100)}%</strong></div>
      <Meter value={done} max={required.length} label="主线完成进度" />
      <Link className="primary" to={`/guide/${current.id}`}>继续攻略 <ArrowRight size={17} /></Link>
    </section>
    <section className="space"><h2>开局目标</h2><div className="goals">
      <div><Shield /><strong>保持低等级</strong><small>可选培养策略</small></div>
      <div><Heart /><strong>HP 3000+</strong><small>通过 Junction 强化</small></div>
      <div><Sparkles /><strong>300 Tornado</strong><small>极限路线目标</small></div>
      <div><Compass /><strong>5 只 GF</strong><small>Timber 前收集</small></div>
    </div></section>
    <section className="space"><div className="spread"><h2>攻略路线</h2><Link to="/guide">全部章节 <ArrowRight size={16} /></Link></div><RouteList ids={mainPath} /></section>
  </>
}

function RouteList({ ids }: { ids: string[] }) {
  const completed = useProgress(state => state.progress.tasks)
  return <ol className="chapter-list">{ids.map(id => {
    const chapter = chapters.find(item => item.id === id)!
    const items = tasks.filter(task => task.chapter === id)
    const done = items.filter(task => completed[task.id]).length
    return <li key={id}><Link to={`/guide/${id}`}><span className="chapter-number">{String(chapter.number).padStart(2, '0')}</span>
      <strong>{chapter.title}</strong>{items.length > 0 && <small>{done === items.length ? '已完成' : done ? '进行中' : '未开始'}</small>}<ArrowRight size={16} />
    </Link></li>
  })}</ol>
}

export function GuideIndex() {
  return <><div className="eyebrow"><BookOpen size={17} /> DISC 1</div><h1>攻略目录</h1><p className="lede">从初始 GF 到 Lion Heart。每章可独立阅读，任务进度会保存在当前设备。</p><RouteList ids={chapters.map(chapter => chapter.id)} /></>
}

export function Chapter({ id }: { id: string }) {
  const progress = useProgress(state => state.progress)
  const save = useProgress(state => state.save)
  const index = chapters.findIndex(chapter => chapter.id === id)
  useEffect(() => {
    if (index >= 0 && useProgress.getState().progress.lastChapter !== id) save({ lastChapter: id })
  }, [id, index, save])
  if (index < 0) return <Navigate to="/guide" replace />
  const chapter = chapters[index]
  const Body = content[`./content/chapters/${id}.mdx`].default
  const items = tasks.filter(task => task.chapter === id)
  return <article className="guide-content">
    <Link className="back" to="/guide"><ArrowLeft size={16} /> 攻略目录</Link>
    <div className="eyebrow">第 {String(chapter.number).padStart(2, '0')} 章{time[id] && ` · ${time[id]}`}</div>
    <h1>{chapter.title}</h1>
    {illustrations[id] && <div className="figure-grid">{illustrations[id].map(title => <Figure title={title} key={title} />)}</div>}
    {id === 'radio-tower' && <aside className="notice"><strong>击败 Elvoret 前先 Draw Siren。</strong> 抽取完成后再继续输出。</aside>}
    <section className="prose"><Body components={{ table: ({ children }) => <div className="table-scroll" tabIndex={0} role="region" aria-label="攻略参考表"><table>{children}</table></div> }} /></section>
    {id === 'route' && <RouteList ids={mainPath} />}
    {id === 'mechanics' && <Flow title="从卡片到融合" steps={mechanics} />}
    {id === 'beach' && <Flow title="海滩刷 AP 循环" steps={['遇到 Fastitocalon-F', '削弱 HP，保留最后一击', '使用 Card，失败时可重试', '获得卡片与 AP']} />}
    {id === 'escape' && <Flow title="撤离顺序" steps={['使用雷属性与力量融合', '蜘蛛倒下并修复', '首次遭遇撤退，后续视情况继续']} />}
    {id === 'triple-triad' && <figure className="board-figure"><div className="board" aria-label="三乘三示例棋盘">{Array.from({ length: 9 }, (_, i) => <div key={i} className={i === 3 ? 'blue' : i === 4 ? 'red' : ''}>{i === 3 ? '→ 9' : i === 4 ? '3 ←' : ''}</div>)}</div><figcaption>蓝牌右侧 9 大于红牌左侧 3。放下蓝牌后，红牌会翻为蓝色。</figcaption></figure>}
    {id === 'lion-heart' && <Link className="primary" to="/database/weapons">打开材料追踪 <ArrowRight size={17} /></Link>}
    {id === 'junction' && <Link className="primary" to="/database/magic">打开融合计算器 <ArrowRight size={17} /></Link>}
    {items.length > 0 && <section className="panel checklist" id="tasks">
      <h2>本章任务</h2><Meter value={items.filter(task => progress.tasks[task.id]).length} max={items.length} label="本章任务完成进度" />
      {items.map(task => <Check key={task.id} label={task.label} checked={!!progress.tasks[task.id]} aside={task.optional ? '可选' : undefined}
        change={checked => save({ tasks: { ...progress.tasks, [task.id]: checked } })} />)}
    </section>}
    <nav className="sequence" aria-label="相邻章节">{chapters[index - 1] && <Link to={`/guide/${chapters[index - 1].id}`}><ArrowLeft size={17} />{chapters[index - 1].title}</Link>}
      {chapters[index + 1] && <Link to={`/guide/${chapters[index + 1].id}`}>{chapters[index + 1].title}<ArrowRight size={17} /></Link>}</nav>
  </article>
}

export function GuideRoute() {
  const { chapter } = useParams()
  return <Chapter key={chapter} id={chapter ?? ''} />
}
