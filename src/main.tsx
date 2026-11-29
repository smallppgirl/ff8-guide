import '@fontsource-variable/noto-sans-sc'
import './style.css'
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { BookMarked, BookOpen, CircleCheck, Compass, Home, Settings, SunMoon } from 'lucide-react'
import { GuideIndex, GuideRoute, Overview } from './Guide'
import { Database } from './Database'
import { Progress } from './Progress'
import { Modal } from './ui'
import { useProgress, validate } from './store'
import chapters from './data/chapters.json'

const links = [{ to: '/', title: '首页', Icon: Home }, { to: '/guide', title: '攻略', Icon: BookOpen },
  { to: '/progress', title: '进度', Icon: CircleCheck }, { to: '/database', title: '资料库', Icon: BookMarked }]

function SettingsDialog({ close }: { close: () => void }) {
  const { progress, save, reset } = useProgress()
  const [message, setMessage] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' }))
    const link = Object.assign(document.createElement('a'), { href: url, download: 'ff8-progress-v2.json' })
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <Modal title="设置" close={close}>
    <label className="field"><SunMoon size={19} /> 主题<select value={progress.theme} onChange={event => {
      const theme = event.target.value
      if (theme === 'light' || theme === 'dark' || theme === 'system') save({ theme })
    }}><option value="system">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></label>
    <label className="field">路线<select value={progress.mode} onChange={event => save({ mode: event.target.value === 'full' ? 'full' : 'fast' })}><option value="fast">快速强化</option><option value="full">极限开局</option></select></label>
    <h3>本地进度</h3>
    <button onClick={download}>导出 JSON</button>
    <label className="file-field">导入 JSON（替换当前进度）<input type="file" accept="application/json,.json" onChange={async event => {
      const file = event.target.files?.[0]
      event.target.value = ''
      if (!file) return
      try {
        save(validate(JSON.parse(await file.text())))
        setMessage('已导入进度。')
      } catch {
        setMessage('导入失败，请选择有效的 V2 进度文件。')
      }
    }} /></label>
    {confirmReset ? <div className="notice"><p>清除攻略任务、GF 技能、卡片和材料进度？</p><div className="button-row">
      <button onClick={() => setConfirmReset(false)}>取消</button><button onClick={() => { reset(); setConfirmReset(false); setMessage('已重置进度。') }}>确认清除</button>
    </div></div> : <button onClick={() => setConfirmReset(true)}>重置进度</button>}
    <p role="status">{message}</p>
  </Modal>
}

function App() {
  const [settings, setSettings] = useState(false)
  const [refresh, setRefresh] = useState<ServiceWorker>()
  const { progress, storageFailed } = useProgress()
  const location = useLocation()

  useEffect(() => {
    const scheme = matchMedia('(prefers-color-scheme: dark)')
    function apply() {
      document.documentElement.dataset.theme = progress.theme === 'system' ? (scheme.matches ? 'dark' : 'light') : progress.theme
    }
    apply()
    scheme.addEventListener('change', apply)
    return () => scheme.removeEventListener('change', apply)
  }, [progress.theme])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [location.pathname])

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    const controller = navigator.serviceWorker.controller
    navigator.serviceWorker.register('/sw.js').then(registration => {
      if (registration.waiting && controller) setRefresh(registration.waiting)
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed' && controller) setRefresh(worker)
        })
      })
    }).catch(() => {})
  }, [])

  return <>
    <a className="skip" href="#main">跳到正文</a>
    <header className="top"><Link className="brand" to="/"><span><Compass size={22} /></span><div>FFVIII <small>最强开局助手</small></div></Link>
      <button className="icon-button" aria-label="设置" onClick={() => setSettings(true)}><Settings size={21} /></button></header>
    <aside className="sidebar"><nav aria-label="主导航">{links.map(({ to, title, Icon }) => <NavLink key={to} end={to === '/'} to={to}><Icon size={21} />{title}</NavLink>)}</nav>
      <div className="sidebar-note">FINAL FANTASY VIII<br /><span>Steam · Disc 1</span></div></aside>
    <main id="main" tabIndex={-1}>
      {storageFailed && <p className="notice" role="alert">浏览器未能保存进度。请在设置中导出备份。</p>}
      {refresh && <p className="notice">攻略有新版本。 <button onClick={() => {
        navigator.serviceWorker.addEventListener('controllerchange', () => locationReload(), { once: true })
        refresh.postMessage('ACTIVATE')
      }}>更新攻略</button></p>}
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/guide" element={<GuideIndex />} />
        <Route path="/guide/:chapter" element={<GuideRoute />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/database/:category?" element={<Database />} />
        <Route path="*" element={<section><h1>找不到此页面</h1><Link to="/guide">查看攻略目录</Link></section>} />
      </Routes>
      <footer>FFVIII 最强开局助手 · <a href="https://www.ffsky.com/article/bc0_a3532.aspx">天幻原攻略</a></footer>
    </main>
    {location.pathname.startsWith('/guide/') && <aside className="toc"><nav aria-label="章节索引"><h2>章节索引</h2>{chapters.map(chapter =>
      <NavLink key={chapter.id} to={`/guide/${chapter.id}`}>{chapter.number}. {chapter.title}</NavLink>)}</nav></aside>}
    {settings && <SettingsDialog close={() => setSettings(false)} />}
  </>
}

function locationReload() {
  window.location.reload()
}

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>)
