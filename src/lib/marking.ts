import type { Question } from '@/data/types'

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

export function isCorrect(q: Question, answer: string | undefined): boolean {
  if (answer === undefined || answer === '') return false
  return q.type === 'mcq' ? answer === q.answer : norm(answer) === norm(q.answer)
}

export function correctAnswerText(q: Question): string {
  if (q.type === 'text') return q.answer.toUpperCase()
  const opt = q.options?.[Number(q.answer)]
  return `${String.fromCharCode(65 + Number(q.answer))}${typeof opt === 'string' ? `: ${opt}` : ' (picture)'}`
}
