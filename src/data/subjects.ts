import type { Subject } from './types'

export const SUBJECTS: Subject[] = [
  { id: 'maths', name: 'Maths', short: 'Maths', emoji: '🧮', color: 'bg-[radial-gradient(circle_at_30%_30%,#9be7ff,#1b7fb8)] shadow-[0_0_26px_#4cc9f0]' },
  { id: 'english', name: 'English', short: 'English', emoji: '📚', color: 'bg-[radial-gradient(circle_at_30%_30%,#ffb3e3,#b83a8c)] shadow-[0_0_26px_#ff6ec7]' },
  { id: 'vr', name: 'Verbal Reasoning', short: 'Verbal', emoji: '🔤', color: 'bg-[radial-gradient(circle_at_30%_30%,#c4ffd9,#2a9a5c)] shadow-[0_0_26px_#7bf1a8]' },
  { id: 'nvr', name: 'Non-Verbal Reasoning', short: 'Non-Verbal', emoji: '🔷', color: 'bg-[radial-gradient(circle_at_30%_30%,#e3cfff,#6a3fbf)] shadow-[0_0_26px_#c9a0ff]' },
]
export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id)!
