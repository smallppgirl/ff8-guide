import { Link } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import { Check, Meter } from './ui'
import { useProgress } from './store'
import chapters from './data/chapters.json'
import tasks from './data/tasks.json'

export function Progress() {
  const { progress, save } = useProgress()
  const complete = tasks.filter(task => progress.tasks[task.id]).length
  return <><div className="eyebrow"><CircleCheck size={17} /> DISC 1</div><h1>我的进度</h1>
    <div className="panel"><div className="spread"><h2>任务完成</h2><strong>{complete} / {tasks.length}</strong></div><Meter value={complete} max={tasks.length} label="所有任务完成进度" />
    <nav className="tabs" aria-label="追踪工具"><Link to="/database/cards">卡片</Link><Link to="/database/gf">GF</Link><Link to="/database/weapons">Lion Heart</Link></nav></div>
    <div className="stack space">{chapters.map(chapter => {
      const items = tasks.filter(task => task.chapter === chapter.id)
      if (!items.length) return null
      return <section className="panel" key={chapter.id}><h2><Link to={`/guide/${chapter.id}`}>{chapter.title}</Link></h2>
        {items.map(task => <Check key={task.id} label={task.label} checked={!!progress.tasks[task.id]} aside={task.optional ? '可选' : undefined}
          change={checked => save({ tasks: { ...progress.tasks, [task.id]: checked } })} />)}
      </section>
    })}</div>
  </>
}
