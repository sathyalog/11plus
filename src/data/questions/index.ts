import type { ExamDef, Question } from '../types'
import { ENGLISH } from './english'
import { MATHS } from './maths'
import { NVR } from './nvr'
import { VR } from './vr'

export const QUESTIONS: Question[] = [...MATHS, ...ENGLISH, ...VR, ...NVR]
export const questionById = (id: string) => QUESTIONS.find((q) => q.id === id)
export const questionsForTopic = (topicId: string) => QUESTIONS.filter((q) => q.topicId === topicId)
const ids = (subject?: string) => QUESTIONS.filter((q) => !subject || q.subject === subject).map((q) => q.id)

/** Take n items spread evenly through a list, so a mock covers the whole topic instead of just the first questions. */
const spread = <T,>(list: T[], n: number): T[] => (n >= list.length ? list : Array.from({ length: n }, (_, i) => list[Math.floor((i * list.length) / n)]))
/** Pick `per` questions from each of the topics, in topic order. */
const fromTopics = (topicIds: string[], per: number) => topicIds.flatMap((t) => spread(questionsForTopic(t), per).map((q) => q.id))
/** Pick n English questions by taking one from every topic in turn. */
const englishMix = (n: number) => {
  const lists = ENGLISH_TOPIC_IDS.map((t) => questionsForTopic(t))
  const out: string[] = []
  for (let i = 0; out.length < n && lists.some((l) => i < l.length); i++) for (const l of lists) if (l[i] && out.length < n) out.push(l[i].id)
  return out
}
const GRAMMAR_IDS = ['nouns-proper-common', 'nouns-abstract-concrete', 'nouns-collective', 'plurals', 'nouns-irregular', 'verbs', 'synonyms']
const PUNCT_IDS = ['punct-sentences', 'punct-commas', 'punct-questions', 'punct-apostrophes', 'punct-speech']
const COMP_IDS = ['comp-retrieval', 'comp-inference', 'comp-vocabulary', 'comp-phrases']
const SPELL_IDS = ['spell-rules', 'spell-tricky', 'spell-homophones']
const ENGLISH_TOPIC_IDS = [...GRAMMAR_IDS, ...PUNCT_IDS, ...COMP_IDS, ...SPELL_IDS]

/** Mock exams. Add new ones here. Each lists the questions it uses. */
export const EXAMS: ExamDef[] = [
  { id: 'vr-mini', title: 'Verbal Reasoning Mini Mock', description: 'Odd one out, opposites, jumbled words, compound words.', subject: 'vr', minutes: 15, questionIds: ids('vr') },
  { id: 'nvr-mini', title: 'Non-Verbal Reasoning Mini Mock', description: 'Codes, matrices, analogies and series with pictures.', subject: 'nvr', minutes: 15, questionIds: ids('nvr') },
  { id: 'maths-mini', title: 'Maths Mini Mock', description: 'Year 4 Term 1 maths topics.', subject: 'maths', minutes: 20, questionIds: ids('maths') },
  { id: 'english-mini', title: 'English Mini Mock', description: 'A quick mix of grammar, punctuation, comprehension and spelling.', subject: 'english', minutes: 15, questionIds: englishMix(16) },
  { id: 'english-grammar', title: 'English: Grammar Mock', description: 'Nouns (proper, common, abstract, concrete, collective, irregular), plurals, verbs and synonyms.', subject: 'english', minutes: 20, questionIds: fromTopics(GRAMMAR_IDS, 3) },
  { id: 'english-punctuation', title: 'English: Punctuation Mock', description: 'Full stops, commas, question and exclamation marks, apostrophes and speech marks.', subject: 'english', minutes: 15, questionIds: fromTopics(PUNCT_IDS, 4) },
  { id: 'english-comprehension', title: 'English: Comprehension Mock', description: 'Four short passages with retrieval, inference, vocabulary and phrase questions.', subject: 'english', minutes: 35, questionIds: fromTopics(COMP_IDS, 7) },
  { id: 'english-spelling', title: 'English: Spelling Mock', description: 'Spelling rules, tricky words and homophones.', subject: 'english', minutes: 15, questionIds: fromTopics(SPELL_IDS, 7) },
  { id: 'english-full', title: 'English Full Mock', description: 'Grammar, punctuation, comprehension and spelling in one paper, like a real 11+ English test.', subject: 'english', minutes: 45, questionIds: [...fromTopics(GRAMMAR_IDS, 2), ...fromTopics(PUNCT_IDS, 2), ...fromTopics(COMP_IDS, 3), ...fromTopics(SPELL_IDS, 3)] },
  { id: 'sutton-style', title: 'Sutton SET style (English + Maths)', description: 'English and Maths together, like the Sutton Stage 1 papers.', subject: 'mixed', minutes: 30, questionIds: [...englishMix(20), ...ids('maths')] },
  { id: 'all-mixed', title: 'Full Mixed Mock (all four subjects)', description: 'A mix of every subject, like Kent and GL style tests.', subject: 'mixed', minutes: 45, questionIds: [...ids('maths'), ...englishMix(12), ...ids('vr'), ...ids('nvr')] },
]
export const examById = (id: string) => EXAMS.find((e) => e.id === id)
