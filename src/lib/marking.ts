import type { Question } from '@/data/types'

/** Words: ignore capitals, spaces and hyphens ("thirty eight" = "thirty-eight"), and a full stop at the end. */
const normWords = (s: string) => s.toLowerCase().replace(/[\s\-‐-―]/g, '').replace(/\.+$/, '')

/**
 * Numbers: allow commas, spaces, a £ sign and a unit word after the number ("8 cards"),
 * but never ignore a minus sign or a decimal point: -9 is not 9, and 8.1 is not 81.
 */
function readNumber(s: string): number | null {
  const m = s.trim().toLowerCase().replace(/[−–]/g, '-').match(/^(-?)\s*£?\s*(\d{1,3}(?:[,\s]\d{3})+|\d+)(\.\d*)?\s*([a-z][a-z\s]*)?\.?$/)
  if (!m) return null
  if (m[4] && /\b(hundred|thousand|million|remainder|r|and|or|point|minus)\b/.test(m[4])) return null
  return Number(m[1] + m[2].replace(/[,\s]/g, '') + (m[3] ?? ''))
}

export function isCorrect(q: Question, answer: string | undefined): boolean {
  if (answer === undefined || answer.trim() === '') return false
  if (q.type === 'mcq') return answer === q.answer
  if (/^\d+$/.test(q.answer)) return readNumber(answer) === Number(q.answer)
  return normWords(answer) === normWords(q.answer)
}

export function correctAnswerText(q: Question): string {
  if (q.type === 'text') return q.answer.toUpperCase()
  const opt = q.options?.[Number(q.answer)]
  return `${String.fromCharCode(65 + Number(q.answer))}${typeof opt === 'string' ? `: ${opt}` : ' (picture)'}`
}
