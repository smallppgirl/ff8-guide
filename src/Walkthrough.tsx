import type { ReactNode } from 'react'
import { ArrowRight, ExternalLink, Image, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import tasks from './data/tasks.json'
import { Check } from './ui'
import { useProgress } from './store'

export function StepChecks({ ids }: { ids: string }) {
  const completed = useProgress(state => state.progress.tasks)
  const save = useProgress(state => state.save)

  return <div className="step-checks" role="group" aria-label="记录本步骤">
    {ids.split(' ').map(id => {
      const task = tasks.find(item => item.id === id)
      if (!task) return null
      return <Check key={id} label={task.label} checked={!!completed[id]}
        aside={task.optional ? '可选' : undefined}
        change={checked => save({ tasks: { ...useProgress.getState().progress.tasks, [id]: checked } })} />
    })}
  </div>
}

export function SourceImage({ href, title, description }: { href: string; title: string; description: string }) {
  return <figure className="source-image">
    <span className="source-image-icon" aria-hidden="true"><Image size={21} /></span>
    <figcaption><strong>{title}</strong><span>{description}</span></figcaption>
    <a href={href} target="_blank" rel="noreferrer">看原站截图 <ExternalLink size={14} /></a>
  </figure>
}

export function RouteDiagram({ title, stops }: { title: string; stops: string[] }) {
  return <figure className="route-diagram">
    <figcaption><MapPin size={17} aria-hidden="true" />{title}</figcaption>
    <ol>{stops.map((stop, index) => <li key={stop}><span aria-hidden="true">{index + 1}</span>{stop}</li>)}</ol>
  </figure>
}

export function Tip({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="walkthrough-tip"><strong>{title}</strong><div>{children}</div></aside>
}

export function ToolLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="primary" to={to}>{children}<ArrowRight size={17} aria-hidden="true" /></Link>
}
