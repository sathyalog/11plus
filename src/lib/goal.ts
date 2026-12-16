import type { Attempt, SpellRun } from './store'

export const DEFAULT_GOAL = 4
/** Practice or an exam counts as a session once this many questions are answered (or all of them, if it is shorter). */
const MIN_ANSWERED = 5

/** The Monday of the week a date falls in, as YYYY-MM-DD in local time. */
export function weekKey(date: Date): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7))
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function weekly(attempts: Attempt[], spellRuns: SpellRun[], goal: number, now = new Date()) {
  const counts = new Map<string, number>()
  const add = (iso: string) => { const k = weekKey(new Date(iso)); counts.set(k, (counts.get(k) ?? 0) + 1) }
  for (const a of attempts) {
    const answered = a.questionIds.filter((id) => a.answers[id]?.trim()).length
    if (answered > 0 && answered >= Math.min(MIN_ANSWERED, a.questionIds.length)) add(a.finishedAt)
  }
  for (const r of spellRuns) if (r.total > 0) add(r.at)
  return { done: counts.get(weekKey(now)) ?? 0, stars: [...counts.values()].filter((n) => n >= goal).length }
}
