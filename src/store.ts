import { create } from 'zustand'
import tasks from './data/tasks.json'
import chapters from './data/chapters.json'
import { cards, collectionCards, collectionGoals, gfs, materials, positiveCount } from './data/catalog'
import { recipeMaterialKeys } from './data/quantities'

export const storageKey = 'ff8guide-v2'
type Theme = 'system' | 'light' | 'dark'
type Mode = 'fast' | 'full'
type Progress = {
  schemaVersion: 2
  mode: Mode
  theme: Theme
  tasks: Record<string, boolean>
  skills: Record<string, boolean>
  skillAp: Record<string, number>
  cards: Record<string, number>
  materials: Record<string, number>
  lastChapter: string
}

function empty(): Progress {
  return { schemaVersion: 2, mode: 'fast', theme: 'system', tasks: {}, skills: {}, skillAp: {}, cards: {}, materials: {}, lastChapter: 'versions' }
}

const skillKeys = gfs.flatMap(gf => gf.skills.map(([name]) => `${gf.id}/${name}`))
const isRecord = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value)

export function validate(raw: unknown): Progress {
  if (!isRecord(raw) || raw.schemaVersion !== 2 || (raw.mode !== 'fast' && raw.mode !== 'full')
      || (raw.theme !== 'system' && raw.theme !== 'light' && raw.theme !== 'dark')
      || typeof raw.lastChapter !== 'string' || !chapters.some(chapter => chapter.id === raw.lastChapter)) {
    throw new Error('进度文件格式或版本不受支持。')
  }

  function readMap<T>(value: unknown, keys: string[], valid: (value: unknown) => boolean) {
    if (!isRecord(value) || Object.entries(value).some(([key, item]) => !keys.includes(key) || !valid(item))) {
      throw new Error('进度文件含有无效项目。')
    }
    return { ...value } as Record<string, T>
  }

  return {
    schemaVersion: 2,
    mode: raw.mode,
    theme: raw.theme,
    lastChapter: raw.lastChapter,
    tasks: readMap<boolean>(raw.tasks, tasks.map(task => task.id), value => typeof value === 'boolean'),
    skills: readMap<boolean>(raw.skills, skillKeys, value => typeof value === 'boolean'),
    skillAp: readMap<number>(raw.skillAp === undefined ? {} : raw.skillAp, skillKeys, positiveCount),
    cards: readMap<number>(raw.cards, collectionCards.map(card => card.id), positiveCount),
    materials: readMap<number>(raw.materials, [...materials.map(material => material.id), ...recipeMaterialKeys, ...Object.values(collectionGoals).flat().map(item => item.id)], positiveCount),
  }
}

export function migrate(raw: unknown, oldTheme: unknown): Progress {
  const progress = empty()
  if (oldTheme === 'light' || oldTheme === 'dark') progress.theme = oldTheme
  if (!isRecord(raw)) return progress
  if (raw.mode === 'full') progress.mode = 'full'
  if (isRecord(raw.tasks)) {
    const saved = raw.tasks
    for (const task of tasks) {
      if (saved[task.legacyKey] === true) progress.tasks[task.id] = true
    }
    gfs.slice(0, 5).forEach((gf, index) => {
      gf.skills.slice(0, [4, 3, 5, 3, 5][index]).forEach(([name], skillIndex) => {
        if (saved[`g${index}-${skillIndex}`] === true) progress.skills[`${gf.id}/${name}`] = true
      })
    })
  }
  if (isRecord(raw.cards)) {
    const saved = raw.cards
    cards.slice(0, 5).forEach((card, index) => {
      const count = saved[index]
      if (typeof count === 'number' && positiveCount(count)) progress.cards[card.id] = count
    })
  }
  progress.lastChapter = tasks.find(task => !task.optional && !progress.tasks[task.id])?.chapter ?? 'versions'
  return progress
}

function load(): Progress {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) return validate(JSON.parse(saved))
    const legacy = localStorage.getItem('ff8guide-v1')
    const oldTheme = localStorage.getItem('ff8-theme')
    if (!legacy && !oldTheme) return empty()
    const progress = migrate(legacy ? JSON.parse(legacy) : null, oldTheme)
    localStorage.setItem(storageKey, JSON.stringify(progress))
    return progress
  } catch {
    return empty()
  }
}

type Store = { progress: Progress; storageFailed: boolean; save: (update: Partial<Progress>) => void; reset: () => void }
export const useProgress = create<Store>((set, get) => ({
  progress: load(),
  storageFailed: false,
  save(update) {
    const progress = { ...get().progress, ...update }
    let storageFailed = false
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress))
    } catch {
      storageFailed = true
    }
    set({ progress, storageFailed })
  },
  reset() {
    get().save({ ...empty(), theme: get().progress.theme })
  },
}))
