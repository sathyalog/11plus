import type { Choice, Figure, Question, ShapeSpec, SubjectId } from '../types'

export const sh = (k: ShapeSpec['k'], o: Omit<ShapeSpec, 'k'> = {}): ShapeSpec => ({ k, ...o })
export const fig = (shapes: ShapeSpec[], label?: string): Figure => ({ shapes, label })

const DOT_POS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[36, 50], [64, 50]],
  3: [[50, 34], [34, 64], [66, 64]],
  4: [[36, 36], [64, 36], [36, 64], [64, 64]],
  5: [[34, 34], [66, 34], [34, 66], [66, 66], [50, 50]],
}
/** n small black dots, optionally scaled around the centre so they fit inside an outer shape */
export const dots = (n: number, scale = 1, size = 0.13): ShapeSpec[] =>
  DOT_POS[n].map(([x, y]) => sh('dot', { x: 50 + (x - 50) * scale, y: 50 + (y - 50) * scale, size }))

export function mcq(
  id: string, topicId: string, subject: SubjectId, prompt: string, options: Choice[], answerIdx: number, explanation: string,
  extra: Partial<Question> = {},
): Question {
  return { id, topicId, subject, type: 'mcq', prompt, options, answer: String(answerIdx), explanation, ...extra }
}
export function text(id: string, topicId: string, subject: SubjectId, prompt: string, answer: string, explanation: string, extra: Partial<Question> = {}): Question {
  return { id, topicId, subject, type: 'text', prompt, answer, explanation, ...extra }
}
