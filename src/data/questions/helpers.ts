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

/**
 * Put the options of a multiple-choice question in a fixed but scrambled order (seeded by the question id), so the right answer
 * is not always B or C. Number-only lists and questions that already say "which pair" etc. stay in the order they were written.
 */
export function scrambleOptions(q: Question): Question {
  const opts = q.options
  if (q.type !== 'mcq' || !opts || opts.some((o) => typeof o !== 'string') || (opts as string[]).every((o) => /^[\d.,\s]+$/.test(o))) return q
  let h = 2166136261
  for (const ch of q.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296 }
  const order = opts.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
  return { ...q, options: order.map((i) => opts[i]), answer: String(order.indexOf(Number(q.answer))) }
}
