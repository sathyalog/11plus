import type { ExamDef, Question } from '../types'
import { ENGLISH } from './english'
import { MATHS } from './maths'
import { NVR } from './nvr'
import { VR } from './vr'

export const QUESTIONS: Question[] = [...MATHS, ...ENGLISH, ...VR, ...NVR]
export const questionById = (id: string) => QUESTIONS.find((q) => q.id === id)
export const questionsForTopic = (topicId: string) => QUESTIONS.filter((q) => q.topicId === topicId)
const ids = (subject?: string) => QUESTIONS.filter((q) => !subject || q.subject === subject).map((q) => q.id)

/** Mock exams. Add new ones here. Each lists the questions it uses. */
export const EXAMS: ExamDef[] = [
  { id: 'vr-mini', title: 'Verbal Reasoning Mini Mock', description: 'Odd one out, opposites, jumbled words, compound words.', subject: 'vr', minutes: 15, questionIds: ids('vr') },
  { id: 'nvr-mini', title: 'Non-Verbal Reasoning Mini Mock', description: 'Codes, matrices, analogies and series with pictures.', subject: 'nvr', minutes: 15, questionIds: ids('nvr') },
  { id: 'maths-mini', title: 'Maths Mini Mock', description: 'Year 4 Term 1 maths topics.', subject: 'maths', minutes: 20, questionIds: ids('maths') },
  { id: 'english-mini', title: 'English Mini Mock', description: 'Grammar, punctuation, comprehension and spelling.', subject: 'english', minutes: 15, questionIds: ids('english') },
  { id: 'sutton-style', title: 'Sutton SET style (English + Maths)', description: 'English and Maths together, like the Sutton Stage 1 papers.', subject: 'mixed', minutes: 30, questionIds: [...ids('english'), ...ids('maths')] },
  { id: 'all-mixed', title: 'Full Mixed Mock (all four subjects)', description: 'A mix of every subject, like Kent and GL style tests.', subject: 'mixed', minutes: 45, questionIds: ids() },
]
export const examById = (id: string) => EXAMS.find((e) => e.id === id)
