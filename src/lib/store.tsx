import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Gender } from '@/data/types'
import { currentUser, loadRemote, saveAttempt, saveAvatar, saveProfile, signIn, signOut, type CloudUser } from './appwrite'
import { sha256, uid } from './utils'
import type { Plan } from './plan'

export interface Profile {
  id: string; name: string; avatar: string; pinHash: string
  yearGroup: number; gender: Gender; countyId: string | null; onboarded: boolean
  /** dictionary words this child has saved to look at again */
  words: string[]
  /** spellings answered wrong and not yet got right */
  spellMiss: string[]
  /** the most recent spelling rounds */
  spellRuns: SpellRun[]
  /** best quiz score (out of 15) for each vocabulary set, keyed by set number */
  vocab: Record<string, number>
  /** how many sessions a week earn a star */
  weekGoal?: number
}
export interface SpellRun { at: string; year: number; level: string; score: number; total: number }
export interface Attempt {
  id: string; profileId: string; kind: 'practice' | 'exam'; refId: string; title: string
  startedAt: string; finishedAt: string; seconds: number; answers: Record<string, string>; questionIds: string[]
  /** seconds spent looking at each question (mock exams) */
  times?: Record<string, number>
  /** the exam was answered on a separate answer sheet */
  sheet?: boolean
}
interface State {
  profiles: Profile[]
  parent: { salt: string; hash: string } | null
  plans: Record<string, Plan>
  attempts: Attempt[]
}

const KEY = 'brainy11:v1'
const EMPTY: State = { profiles: [], parent: null, plans: {}, attempts: [] }

function load(): State {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return EMPTY }
}

interface Ctx {
  state: State
  me: Profile | null
  parentUnlocked: boolean
  /** false until we have checked whether a child is already signed in */
  ready: boolean
  /** sign in with the name and PIN. needsAvatar is true the first time, when the child still has to choose an icon. */
  login: (name: string, pin: string) => Promise<{ ok: true; needsAvatar: boolean } | { ok: false; error: string }>
  setAvatar: (avatar: string) => Promise<void>
  logout: () => void
  updateProfile: (patch: Partial<Profile>) => void
  setParentPassword: (pw: string) => Promise<void>
  unlockParent: (pw: string) => Promise<boolean>
  lockParent: () => void
  savePlan: (plan: Plan) => void
  toggleDone: (itemId: string) => void
  addAttempt: (a: Omit<Attempt, 'id' | 'profileId'>) => string
  saveWord: (word: string) => void
  forgetWord: (word: string) => void
  recordSpelling: (run: SpellRun, missed: string[], gotRight: string[]) => void
  recordVocab: (setId: number, score: number) => void
  exportData: () => string
  importData: (json: string) => boolean
}

const StoreCtx = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  const [meId, setMeId] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [parentUnlocked, setParentUnlocked] = useState(false)
  const stateRef = useRef(state)
  stateRef.current = state
  /** set once this child's data has been loaded from Appwrite, so we never overwrite it with an empty local copy */
  const syncedFor = useRef<string | null>(null)

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])
  const me = state.profiles.find((p) => p.id === meId) ?? null

  /** Load this child's saved data from Appwrite and merge it with what is on this device. */
  const hydrate = useCallback(async (user: CloudUser) => {
    const remote = await loadRemote(user.$id)
    const rp = remote.profile ?? {}
    const profile: Profile = {
      id: user.$id, name: user.name, avatar: user.prefs?.avatar ?? '', pinHash: '',
      yearGroup: rp.yearGroup ?? 4, gender: rp.gender ?? 'any', countyId: rp.countyId ?? null, onboarded: rp.onboarded ?? false,
      words: rp.words ?? [], spellMiss: rp.spellMiss ?? [], spellRuns: rp.spellRuns ?? [], vocab: rp.vocab ?? {}, weekGoal: rp.weekGoal,
    }
    // attempts made on this device that Appwrite does not have yet (for example while offline) are uploaded now
    const remoteIds = new Set(remote.attempts.map((a) => a.id))
    const localOnly = stateRef.current.attempts.filter((a) => a.profileId === user.$id && !remoteIds.has(a.id))
    for (const a of localOnly) void saveAttempt(user.$id, a).catch(() => undefined)
    setState((s) => ({
      ...s,
      profiles: [...s.profiles.filter((p) => p.id !== user.$id), profile],
      plans: rp.plan ? { ...s.plans, [user.$id]: rp.plan } : s.plans,
      attempts: [...s.attempts.filter((a) => a.profileId !== user.$id), ...remote.attempts, ...localOnly],
    }))
    syncedFor.current = user.$id
    setMeId(user.$id)
  }, [])

  // restore a saved sign-in when the page opens
  useEffect(() => {
    let live = true
    void (async () => {
      try { const u = await currentUser(); if (u && live) await hydrate(u) } catch { /* offline: stay signed out */ }
      if (live) setReady(true)
    })()
    return () => { live = false }
  }, [hydrate])

  const login: Ctx['login'] = useCallback(async (name, pin) => {
    const res = await signIn(name, pin)
    if (!res.ok) return res
    try { await hydrate(res.user) } catch { return { ok: false, error: 'Signed in, but your progress could not be loaded. Please try again.' } }
    return { ok: true, needsAvatar: !res.user.prefs?.avatar }
  }, [hydrate])

  const setAvatar: Ctx['setAvatar'] = useCallback(async (avatar) => {
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId ? { ...p, avatar } : p)) }))
    await saveAvatar(avatar)
  }, [meId])

  const logout = useCallback(() => {
    void signOut()
    syncedFor.current = null
    setMeId(null); setParentUnlocked(false)
  }, [])

  const updateProfile = useCallback((patch: Partial<Profile>) => {
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId ? { ...p, ...patch } : p)) }))
  }, [meId])

  // save profile settings and the study plan to Appwrite shortly after they change
  const plan = meId ? state.plans[meId] : undefined
  useEffect(() => {
    if (!me || syncedFor.current !== me.id) return
    const t = setTimeout(() => {
      void saveProfile(me.id, { yearGroup: me.yearGroup, gender: me.gender, countyId: me.countyId, onboarded: me.onboarded, plan, words: me.words, spellMiss: me.spellMiss, spellRuns: me.spellRuns, vocab: me.vocab, weekGoal: me.weekGoal }).catch(() => undefined)
    }, 600)
    return () => clearTimeout(t)
  }, [me?.id, me?.yearGroup, me?.gender, me?.countyId, me?.onboarded, plan, me?.words, me?.spellMiss, me?.spellRuns, me?.vocab, me?.weekGoal]) // eslint-disable-line react-hooks/exhaustive-deps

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
    const attempt: Attempt = { ...a, id, profileId: meId ?? '' }
    setState((s) => ({ ...s, attempts: [...s.attempts, attempt] }))
    if (meId) void saveAttempt(meId, attempt).catch(() => undefined)
    return id
  }, [meId])

  const saveWord = useCallback((word: string) => {
    const w = word.trim().toLowerCase()
    if (!w || !meId) return
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId && !p.words.includes(w) ? { ...p, words: [w, ...p.words].slice(0, 300) } : p)) }))
  }, [meId])
  const forgetWord = useCallback((word: string) => {
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId ? { ...p, words: p.words.filter((x) => x !== word) } : p)) }))
  }, [meId])
  const recordSpelling: Ctx['recordSpelling'] = useCallback((run, missed, gotRight) => {
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId ? {
      ...p,
      spellRuns: [...p.spellRuns, run].slice(-30),
      spellMiss: [...new Set([...missed, ...p.spellMiss.filter((w) => !gotRight.includes(w))])].slice(0, 200),
    } : p)) }))
  }, [meId])

  const recordVocab = useCallback((setId: number, score: number) => {
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === meId ? { ...p, vocab: { ...p.vocab, [setId]: Math.max(score, p.vocab?.[setId] ?? 0) } } : p)) }))
  }, [meId])

  const exportData = useCallback(() => JSON.stringify(state, null, 2), [state])
  const importData = useCallback((json: string) => {
    try { const d = JSON.parse(json); if (!Array.isArray(d.profiles)) return false; setState({ ...EMPTY, ...d }); return true } catch { return false }
  }, [])

  const value = useMemo(() => ({
    state, me, ready, parentUnlocked, login, setAvatar, logout, updateProfile, setParentPassword, unlockParent,
    lockParent: () => setParentUnlocked(false), savePlan, toggleDone, addAttempt, saveWord, forgetWord, recordSpelling, recordVocab, exportData, importData,
  }), [state, me, ready, parentUnlocked, login, setAvatar, logout, updateProfile, setParentPassword, unlockParent, savePlan, toggleDone, addAttempt, saveWord, forgetWord, recordSpelling, recordVocab, exportData, importData])

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const c = useContext(StoreCtx)
  if (!c) throw new Error('useStore outside provider')
  return c
}
export const AVATARS = ['🦊', '🐼', '🦁', '🐯', '🐸', '🐙', '🦉', '🐬', '🦄', '🐲', '🚀', '⚽', '🎨', '🤖', '🌈', '🦋']
