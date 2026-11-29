import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ArrowDown, ImageOff, X } from 'lucide-react'
import illustrations from './data/illustrations.json'

type Illustration = {
  path: string
  source?: string
  credit: string
  license: string
  version?: string
  alt: string
  kind: string
  chapters: string[]
  width?: number
  height?: number
  crop?: { x: number; y: number; width: number; height: number }
}
const imageCatalog: Record<string, Illustration> = illustrations
export const illustrationFor = (title: string) => imageCatalog[title]

export function Thumbnail({ title, label = title, fallback = null }: {
  title: string; label?: string; fallback?: ReactNode
}) {
  const image = illustrationFor(title)
  const [failedPath, setFailedPath] = useState<string>()
  const [open, setOpen] = useState(false)
  if (!image || failedPath === image.path) return fallback
  const thumbnail = <GamePicture image={image} alt="" onError={() => setFailedPath(image.path)} />
  if (image.kind === 'item-art' || image.kind === 'item-scene') return <>
    <button className="thumbnail" data-kind={image.kind} type="button"
      aria-label={`${image.kind === 'item-art' ? '放大原创道具示意图' : '放大道具截图'} ${label}`}
      aria-haspopup="dialog" onClick={() => setOpen(true)}>{thumbnail}</button>
    {open && createPortal(<IllustrationPreview title={label} image={image} close={() => setOpen(false)} />, document.body)}
  </>
  return <a className="thumbnail" data-kind={image.kind} href={image.source} target="_blank" rel="noreferrer"
    aria-label={`${label} · ${image.kind === 'item' ? '同类道具图标' : '实图'}来源 ${image.credit}`}>
    {thumbnail}
  </a>
}

export function IllustratedLabel({ name, image = name }: { name: string; image?: string }) {
  return <span className="illustrated-label"><Thumbnail title={image} label={name} /><span>{name}</span></span>
}

export function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  return <dialog ref={dialog} aria-label={title} onClose={close}>
    <header className="spread"><h2>{title}</h2><button className="icon-button" aria-label="关闭" type="button" onClick={() => dialog.current?.close()}><X size={20} /></button></header>
    {children}
  </dialog>
}

function GamePicture({ image, alt = image.alt, eager, expanded, onError }: {
  image: Illustration; alt?: string; eager?: boolean; expanded?: boolean; onError?: () => void
}) {
  const { path, crop, width, height } = image
  const region = crop && width && height ? {
    width: `${width / crop.width * 100}%`,
    transform: `translate(${-crop.x / width * 100}%, ${-crop.y / height * 100}%)`,
  } : undefined
  const picture = <img className={expanded && !region ? 'full-game-image' : undefined}
    src={path} alt={alt} width={width} height={height} style={region} referrerPolicy="no-referrer"
    loading={eager || expanded ? 'eager' : 'lazy'} decoding="async" onError={onError} />
  if (!crop || !region) return picture
  return <span className="game-image-frame" style={{ aspectRatio: crop.width / crop.height }}>{picture}</span>
}

function IllustrationPreview({ title, image, close }: { title: string; image: Illustration; close: () => void }) {
  return <Modal title={title} close={close}>
    <GamePicture image={image} expanded />
    <p className="muted">{[image.license, image.version].filter(Boolean).join(' · ')}</p>
    {image.source && <a href={image.source} target="_blank" rel="noreferrer">查看原站资料</a>}
  </Modal>
}

export function Figure({ title, eager = false, hideMissing = false }: { title: string; eager?: boolean; hideMissing?: boolean }) {
  const image = illustrationFor(title)
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  if (!image && hideMissing) return null
  return <figure className={`game-figure ${image ? `game-figure-${image.kind}` : ''}`}>
    {image && !failed ? <button className="image-button" type="button" aria-label={`放大 ${title}`} onClick={() => setOpen(true)}>
      <GamePicture image={image} eager={eager} onError={() => setFailed(true)} />
    </button> : <div className="image-fallback"><ImageOff size={19} aria-hidden="true" /><span>{title}</span><small>{image ? '在线图片暂不可用' : '暂无原图'}</small></div>}
    {open && image && <IllustrationPreview title={title} image={image} close={() => setOpen(false)} />}
    {image && <figcaption><span>{title}</span>{image.source
      ? <a href={image.source} target="_blank" rel="noreferrer" aria-label={`${title} · 图片来源 ${image.credit}`}>{image.credit}</a>
      : <span>{image.credit}</span>}</figcaption>}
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
