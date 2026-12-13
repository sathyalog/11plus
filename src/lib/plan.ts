import { countyById } from '@/data/counties'
import { EXAMS } from '@/data/questions'
import type { SubjectId } from '@/data/types'
import { TOPICS } from '@/data/topics'

export interface PlanItem { id: string; type: 'learn' | 'practice' | 'exam'; refId: string; label: string }
export interface PlanWeek { week: number; start: string; phase: 'Learn' | 'Practice' | 'Mock exams'; items: PlanItem[] }
export interface Plan { createdAt: string; examDate: string; hoursPerWeek: number; countyId: string; weeks: PlanWeek[]; done: string[] }

export const ALL_COUNTIES = 'all'

/** Default exam date: mid September of the year the child is in Year 6. */
export function defaultExamDate(yearGroup: number, now = new Date()): string {
  const ayStart = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1
  return `${ayStart + Math.max(0, 6 - yearGroup)}-09-15`
}

export function subjectsFor(countyId: string): SubjectId[] {
  if (countyId === ALL_COUNTIES) return ['maths', 'english', 'vr', 'nvr']
  return countyById(countyId)?.subjects ?? ['maths', 'english', 'vr', 'nvr']
}

function interleave(subjects: SubjectId[]) {
  const lists = subjects.map((s) => TOPICS.filter((t) => t.subject === s).sort((a, b) => Number(b.inSyllabus) - Number(a.inSyllabus)))
  const out: typeof TOPICS = []
  for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (l[i]) out.push(l[i])
  return out
}

export function buildPlan(countyId: string, examDate: string, hoursPerWeek: number, today = new Date()): Plan {
  const subjects = subjectsFor(countyId)
  const ms = new Date(examDate).getTime() - today.getTime()
  const weeks = Math.min(104, Math.max(4, Math.ceil(ms / (7 * 864e5))))
  const learnW = Math.max(1, Math.round(weeks * 0.5))
  const practiceW = Math.max(1, Math.round(weeks * 0.3))
  const topics = interleave(subjects)
  const perWeek = Math.max(1, Math.min(hoursPerWeek >= 4 ? 4 : hoursPerWeek >= 2 ? 3 : 2, Math.ceil(topics.length / learnW)))
  const exams = EXAMS.filter((e) => e.subject === 'mixed' || subjects.includes(e.subject))

  const out: PlanWeek[] = []
  const startOf = (i: number) => new Date(today.getTime() + i * 7 * 864e5).toISOString().slice(0, 10)
  let cursor = 0
  for (let w = 0; w < weeks; w++) {
    const items: PlanItem[] = []
    if (w < learnW) {
      for (let k = 0; k < perWeek; k++) {
        const t = topics[cursor++ % topics.length]
        items.push({ id: `w${w}-l-${t.id}`, type: 'learn', refId: t.id, label: `Learn: ${t.name}` })
        items.push({ id: `w${w}-p-${t.id}`, type: 'practice', refId: t.id, label: `Practise: ${t.name}` })
      }
    } else if (w < learnW + practiceW) {
      for (let k = 0; k < perWeek + 1; k++) {
        const t = topics[cursor++ % topics.length]
        items.push({ id: `w${w}-p-${t.id}-${k}`, type: 'practice', refId: t.id, label: `Practise again: ${t.name}` })
      }
    } else {
      const e = exams[(w - learnW - practiceW) % exams.length]
      items.push({ id: `w${w}-e-${e.id}`, type: 'exam', refId: e.id, label: `Mock exam: ${e.title}` })
      if (hoursPerWeek >= 3) {
        const e2 = exams[(w - learnW - practiceW + 1) % exams.length]
        if (e2.id !== e.id) items.push({ id: `w${w}-e-${e2.id}`, type: 'exam', refId: e2.id, label: `Mock exam: ${e2.title}` })
      }
    }
    out.push({ week: w + 1, start: startOf(w), phase: w < learnW ? 'Learn' : w < learnW + practiceW ? 'Practice' : 'Mock exams', items })
  }
  return { createdAt: new Date().toISOString(), examDate, hoursPerWeek, countyId, weeks: out, done: [] }
}
