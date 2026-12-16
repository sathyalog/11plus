import { questionById, questionsForTopic } from '@/data/questions'
import type { Question } from '@/data/types'
import { isCorrect } from './marking'
import type { Attempt } from './store'

/** how many times in a row a question must be answered correctly before it leaves "My mistakes" */
export const CLEAR_AFTER = 2

interface Answered { q: Question; ok: boolean }

/** every answered question for one child, oldest first. Blank answers are ignored. */
function history(attempts: Attempt[], profileId: string): Answered[] {
  return attempts
    .filter((a) => a.profileId === profileId)
    .sort((a, b) => a.finishedAt.localeCompare(b.finishedAt))
    .flatMap((a) => a.questionIds.flatMap((id) => {
      const q = questionById(id)
      return q && a.answers[id]?.trim() ? [{ q, ok: isCorrect(q, a.answers[id]) }] : []
    }))
}

/** questions still to be fixed, with the number of correct answers each one still needs */
export function mistakesFor(attempts: Attempt[], profileId: string): { q: Question; left: number }[] {
  const open = new Map<string, { q: Question; left: number }>()
  for (const { q, ok } of history(attempts, profileId)) {
    const m = open.get(q.id)
    if (!ok) open.set(q.id, { q, left: CLEAR_AFTER })
    else if (m) { if (m.left <= 1) open.delete(q.id); else open.set(q.id, { q, left: m.left - 1 }) }
  }
  return [...open.values()]
}

export type Light = 'green' | 'amber' | 'red' | 'none'
export interface TopicScore { answered: number; right: number; percent: number; light: Light }

export const MIN_ANSWERS = 5
const WINDOW = 20

/** score per topic, from the child's most recent 20 answers in that topic, so old mistakes stop counting as they improve */
export function topicScores(attempts: Attempt[], profileId: string): Map<string, TopicScore> {
  const by = new Map<string, boolean[]>()
  for (const { q, ok } of history(attempts, profileId)) by.set(q.topicId, [...(by.get(q.topicId) ?? []), ok])
  return new Map([...by].map(([topic, all]) => {
    const recent = all.slice(-WINDOW)
    const right = recent.filter(Boolean).length
    const percent = Math.round((right / recent.length) * 100)
    const light: Light = recent.length < MIN_ANSWERS ? 'none' : percent >= 80 ? 'green' : percent >= 50 ? 'amber' : 'red'
    return [topic, { answered: recent.length, right, percent, light }]
  }))
}

const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}

/** a short round that adapts to the child: open mistakes first, then questions never tried, then those not seen for longest */
export function smartPick(topicId: string, attempts: Attempt[], profileId: string, n = 10): Question[] {
  const pool = questionsForTopic(topicId)
  const wrong = new Set(mistakesFor(attempts, profileId).map((m) => m.q.id))
  const lastSeen = new Map(history(attempts, profileId).map((h, i) => [h.q.id, i]))
  const fix = shuffle(pool.filter((q) => wrong.has(q.id))).slice(0, Math.ceil(n / 2))
  const fresh = shuffle(pool.filter((q) => !wrong.has(q.id) && !lastSeen.has(q.id)))
  const old = pool.filter((q) => !fix.includes(q) && !fresh.includes(q)).sort((a, b) => (lastSeen.get(a.id) ?? -1) - (lastSeen.get(b.id) ?? -1))
  return [...fix, ...fresh, ...old].slice(0, n)
}
