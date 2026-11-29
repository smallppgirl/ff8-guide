import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ImageOff, X } from 'lucide-react'
import illustrations from './data/illustrations.json'

type Illustration = {
  path: string
  source: string
  credit: string
  license: string
  version: string
  alt: string
  kind: string
  chapters: string[]
  width?: number
  height?: number
}
const imageCatalog: Record<string, Illustration> = illustrations
export const illustrationFor = (title: string) => imageCatalog[title]

export function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog ref={dialog} aria-label={title} onCancel={close}>
    <header className="spread"><h2>{title}</h2><button className="icon-button" aria-label="关闭" onClick={close}><X size={20} /></button></header>
    {children}
  </dialog>
}

export function Figure({ title, eager = false, hideMissing = false }: { title: string; eager?: boolean; hideMissing?: boolean }) {
  const image = illustrationFor(title)
  const src = image?.path
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  if (!image && hideMissing) return null
  const alt = image?.alt ?? title
  return <figure className={`game-figure ${image ? `game-figure-${image.kind}` : ''}`}>
    {src && !failed ? <button className="image-button" type="button" aria-label={`放大 ${title}`} onClick={() => setOpen(true)}>
      <img src={src} alt={alt} width={image?.width} height={image?.height} referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
    </button> : <div className="image-fallback"><ImageOff size={19} aria-hidden="true" /><span>{title}</span><small>{image ? '在线图片暂不可用' : '暂无原图'}</small></div>}
    {open && src && image && <Modal title={title} close={() => setOpen(false)}>
      <img className="full-game-image" src={src} alt={alt} referrerPolicy="no-referrer" />
      <p className="muted">{image.license} · {image.version}</p>
      <a href={image.source} target="_blank" rel="noreferrer">查看原站资料</a>
    </Modal>}
    {image && <figcaption><span>{title}</span><a href={image.source} target="_blank" rel="noreferrer" aria-label={`${title} · 图片来源 ${image.credit}`}>{image.credit}</a></figcaption>}
  </figure>
}

export function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  return <progress aria-label={label} value={Math.min(value, max)} max={Math.max(1, max)} />
}

export function Check({ label, checked, change, aside }: { label: string; checked: boolean; change: (checked: boolean) => void; aside?: string }) {
  return <label className="task-item"><input type="checkbox" checked={checked} onChange={event => change(event.target.checked)} />
    <span className="task-text">{label}</span>{aside && <small>{aside}</small>}
  </label>
}

export function Flow({ title, steps }: { title: string; steps: string[] }) {
  return <figure className="flow"><figcaption>{title}</figcaption><ol>{steps.map((step, i) => <li key={step}>
    {i > 0 && <ArrowDown size={17} aria-hidden="true" />}<span>{step}</span>
  </li>)}</ol></figure>
}
