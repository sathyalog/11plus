import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Gender } from '@/data/types'
import { sha256, uid } from './utils'
import type { Plan } from './plan'

export interface Profile {
  id: string; name: string; avatar: string; pinHash: string
  yearGroup: number; gender: Gender; countyId: string | null; onboarded: boolean
}
export interface Attempt {
  id: string; profileId: string; kind: 'practice' | 'exam'; refId: string; title: string
  startedAt: string; finishedAt: string; seconds: number; answers: Record<string, string>; questionIds: string[]
}
interface State {
  profiles: Profile[]
  parent: { salt: string; hash: string } | null
  plans: Record<string, Plan>
  attempts: Attempt[]
}

const KEY = 'brainy11:v1'
const SESSION = 'brainy11:session'
const EMPTY: State = { profiles: [], parent: null, plans: {}, attempts: [] }

function load(): State {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return EMPTY }
}

interface Ctx {
  state: State
  me: Profile | null
  parentUnlocked: boolean
  createProfile: (p: { name: string; avatar: string; pin: string; yearGroup: number }) => Promise<string>
  login: (id: string, pin: string) => Promise<boolean>
  logout: () => void
  updateProfile: (patch: Partial<Profile>) => void
  deleteProfile: (id: string) => void
  setParentPassword: (pw: string) => Promise<void>
  unlockParent: (pw: string) => Promise<boolean>
  lockParent: () => void
  savePlan: (plan: Plan) => void
  toggleDone: (itemId: string) => void
  addAttempt: (a: Omit<Attempt, 'id' | 'profileId'>) => string
  exportData: () => string
  importData: (json: string) => boolean
}

const StoreCtx = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  const [meId, setMeId] = useState<string | null>(() => sessionStorage.getItem(SESSION))
  const [parentUnlocked, setParentUnlocked] = useState(false)

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  const me = state.profiles.find((p) => p.id === meId) ?? null

  const createProfile: Ctx['createProfile'] = useCallback(async ({ name, avatar, pin, yearGroup }) => {
    const id = uid()
    const pinHash = await sha256(`${id}:${pin}`)
    setState((s) => ({ ...s, profiles: [...s.profiles, { id, name, avatar, pinHash, yearGroup, gender: 'any', countyId: null, onboarded: false }] }))
    sessionStorage.setItem(SESSION, id); setMeId(id)
    return id
  }, [])

  const login: Ctx['login'] = useCallback(async (id, pin) => {
    const p = state.profiles.find((x) => x.id === id)
    if (!p || (await sha256(`${id}:${pin}`)) !== p.pinHash) return false
    sessionStorage.setItem(SESSION, id); setMeId(id)
    return true
  }, [state.profiles])

  const logout = useCallback(() => { sessionStorage.removeItem(SESSION); setMeId(null); setParentUnlocked(false) }, [])

  const updateProfile = useCallback((patch: Partial<Profile>) => {
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId ? { ...p, ...patch } : p)) }))
  }, [meId])

  const deleteProfile = useCallback((id: string) => {
    setState((s) => {
      const { [id]: _drop, ...plans } = s.plans
      return { ...s, profiles: s.profiles.filter((p) => p.id !== id), plans, attempts: s.attempts.filter((a) => a.profileId !== id) }
    })
  }, [])

  const setParentPassword = useCallback(async (pw: string) => {
    const salt = uid()
    setState((s) => ({ ...s, parent: { salt, hash: '' } }))
    const hash = await sha256(`${salt}:${pw}`)
    setState((s) => ({ ...s, parent: { salt, hash } }))
    setParentUnlocked(true)
  }, [])

  const unlockParent = useCallback(async (pw: string) => {
    if (!state.parent) return false
    const ok = (await sha256(`${state.parent.salt}:${pw}`)) === state.parent.hash
    if (ok) setParentUnlocked(true)
    return ok
  }, [state.parent])

  const savePlan = useCallback((plan: Plan) => { if (meId) setState((s) => ({ ...s, plans: { ...s.plans, [meId]: plan } })) }, [meId])

  const toggleDone = useCallback((itemId: string) => {
    if (!meId) return
    setState((s) => {
      const plan = s.plans[meId]
      if (!plan) return s
      const done = plan.done.includes(itemId) ? plan.done.filter((d) => d !== itemId) : [...plan.done, itemId]
      return { ...s, plans: { ...s.plans, [meId]: { ...plan, done } } }
    })
  }, [meId])

  const addAttempt: Ctx['addAttempt'] = useCallback((a) => {
    const id = uid()
    setState((s) => ({ ...s, attempts: [...s.attempts, { ...a, id, profileId: meId ?? '' }] }))
    return id
  }, [meId])

  const exportData = useCallback(() => JSON.stringify(state, null, 2), [state])
  const importData = useCallback((json: string) => {
    try { const d = JSON.parse(json); if (!Array.isArray(d.profiles)) return false; setState({ ...EMPTY, ...d }); return true } catch { return false }
  }, [])

  const value = useMemo(() => ({
    state, me, parentUnlocked, createProfile, login, logout, updateProfile, deleteProfile, setParentPassword, unlockParent,
    lockParent: () => setParentUnlocked(false), savePlan, toggleDone, addAttempt, exportData, importData,
  }), [state, me, parentUnlocked, createProfile, login, logout, updateProfile, deleteProfile, setParentPassword, unlockParent, savePlan, toggleDone, addAttempt, exportData, importData])

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const c = useContext(StoreCtx)
  if (!c) throw new Error('useStore outside provider')
  return c
}
export const AVATARS = ['🦊', '🐼', '🦁', '🐯', '🐸', '🐙', '🦉', '🐬', '🦄', '🐲', '🚀', '⚽', '🎨', '🤖', '🌈', '🦋']
