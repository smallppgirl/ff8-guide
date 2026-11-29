import type { ReactNode } from 'react'
import { ArrowRight, ExternalLink, Image, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import tasks from './data/tasks.json'
import { Check, Figure, illustrationFor } from './ui'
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
  if (illustrationFor(title)) return <Figure title={title} />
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

export function BeachMap() {
  return <figure className="beach-map">
    <svg viewBox="0 0 560 245" role="img" aria-label="Balamb Garden 校外的草地通向沙滩，海滩可遇到 Fastitocalon-F">
      <rect width="560" height="245" fill="#dcead0" />
      <path d="M412 0c-33 56-35 100-13 138s23 64-3 107h164V0Z" fill="#efcf91" />
      <path d="M443 0c-38 51-42 97-21 133s28 67 3 112h135V0Z" fill="#5baab6" />
      <path d="M447 16c-22 42-27 67-15 103m12 20c19 34 20 63 1 93" fill="none" stroke="#ccedf0" strokeWidth="3" />
      <path d="M126 131c53 43 94 18 120-4s46-18 66 0l46 36" fill="none" stroke="#255952" strokeWidth="4" strokeDasharray="7 8" strokeLinecap="round" />
      <path d="m352 150 9 15-17 1" fill="none" stroke="#255952" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#255952">
        <path d="M84 110V79l26-15 28 15v31h-14V88h-24v22z" />
        <circle cx="361" cy="166" r="6" />
      </g>
      <g fill="#183f3d" fontSize="16" fontWeight="650" textAnchor="middle">
        <text x="110" y="49">Balamb Garden</text>
        <text x="110" y="130">校门</text>
        <text x="248" y="104">校外草地</text>
        <text x="359" y="195">沙滩</text>
        <text x="352" y="215" fontSize="13">Fastitocalon-F</text>
      </g>
      <path d="M475 72q15-8 29 0m-7 18q15-8 29 0m-59 89q15-8 29 0" stroke="#ccebef" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
    <figcaption>海滩定位示意。出校门后沿海岸认淡色沙地，草地编成与沙滩不同。</figcaption>
  </figure>
}
