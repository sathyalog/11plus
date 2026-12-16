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
const M_ARITH = ['arithmetic', 'multiplication', 'times-tables', 'division']
const M_FACT = ['factors-multiples', 'doubling-halving', 'sharing-grouping']
const M_NUM = ['place-value', 'negative-numbers', 'sequences', 'ordering-comparing', 'roman-numerals', 'rounding-estimation']
const M_ALG = ['patterns-repeating', 'patterns-growing', 'function-machines', 'equivalence-equations', 'unknown-symbols']
const M_FRAC = ['fractions-modelling', 'fractions-compare', 'fractions-equivalent', 'fractions-amounts']
const M_ALL = [...M_ARITH, ...M_FACT, ...M_NUM, ...M_ALG, ...M_FRAC]
/** n maths questions, taking one from every maths topic in turn so each topic is covered. */
const mathsMix = (n: number) => {
  const lists = M_ALL.map((t) => questionsForTopic(t))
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
  { id: 'maths-mini', title: 'Maths Mini Mock', description: 'A quick mix from every maths chapter.', subject: 'maths', minutes: 20, questionIds: mathsMix(22) },
  { id: 'maths-arithmetic', title: 'Maths: Arithmetic Mock', description: 'Column addition and subtraction, multiplication, times tables and division.', subject: 'maths', minutes: 20, questionIds: fromTopics(M_ARITH, 5) },
  { id: 'maths-factors', title: 'Maths: Factors & Multiples Mock', description: 'Factors, multiples, doubling, halving, sharing and grouping.', subject: 'maths', minutes: 15, questionIds: fromTopics(M_FACT, 6) },
  { id: 'maths-numbers', title: 'Maths: Numbers Mock', description: 'Place value, negative numbers, sequences, comparing, Roman numerals and rounding.', subject: 'maths', minutes: 25, questionIds: fromTopics(M_NUM, 4) },
  { id: 'maths-algebra', title: 'Maths: Patterns & Algebra Mock', description: 'Repeating and growing patterns, function machines, equations and unknowns.', subject: 'maths', minutes: 20, questionIds: fromTopics(M_ALG, 4) },
  { id: 'maths-fractions', title: 'Maths: Fractions Mock', description: 'Modelling, comparing, equivalent fractions, simplifying and fractions of amounts.', subject: 'maths', minutes: 20, questionIds: fromTopics(M_FRAC, 5) },
  { id: 'maths-full', title: 'Maths Full Mock', description: 'All five maths chapters in one paper.', subject: 'maths', minutes: 45, questionIds: mathsMix(44) },
  { id: 'english-mini', title: 'English Mini Mock', description: 'A quick mix of grammar, punctuation, comprehension and spelling.', subject: 'english', minutes: 15, questionIds: englishMix(16) },
  { id: 'english-grammar', title: 'English: Grammar Mock', description: 'Nouns (proper, common, abstract, concrete, collective, irregular), plurals, verbs and synonyms.', subject: 'english', minutes: 20, questionIds: fromTopics(GRAMMAR_IDS, 3) },
  { id: 'english-punctuation', title: 'English: Punctuation Mock', description: 'Full stops, commas, question and exclamation marks, apostrophes and speech marks.', subject: 'english', minutes: 15, questionIds: fromTopics(PUNCT_IDS, 4) },
  { id: 'english-comprehension', title: 'English: Comprehension Mock', description: 'Four short passages with retrieval, inference, vocabulary and phrase questions.', subject: 'english', minutes: 35, questionIds: fromTopics(COMP_IDS, 7) },
  { id: 'english-spelling', title: 'English: Spelling Mock', description: 'Spelling rules, tricky words and homophones.', subject: 'english', minutes: 15, questionIds: fromTopics(SPELL_IDS, 7) },
  { id: 'english-full', title: 'English Full Mock', description: 'Grammar, punctuation, comprehension and spelling in one paper, like a real 11+ English test.', subject: 'english', minutes: 45, questionIds: [...fromTopics(GRAMMAR_IDS, 2), ...fromTopics(PUNCT_IDS, 2), ...fromTopics(COMP_IDS, 3), ...fromTopics(SPELL_IDS, 3)] },
  { id: 'sutton-style', title: 'Sutton SET style (English + Maths)', description: 'English and Maths together, like the Sutton Stage 1 papers.', subject: 'mixed', minutes: 30, questionIds: [...englishMix(20), ...mathsMix(24)] },
  { id: 'all-mixed', title: 'Full Mixed Mock (all four subjects)', description: 'A mix of every subject, like Kent and GL style tests.', subject: 'mixed', minutes: 45, questionIds: [...mathsMix(20), ...englishMix(12), ...ids('vr'), ...ids('nvr')] },
]

/** A short first look at all four subjects. Kept out of EXAMS so it can be shown on its own. */
export const BASELINE: ExamDef = {
  id: 'baseline', title: 'Where am I now?', subject: 'mixed', minutes: 30,
  description: 'A 30-minute test with a bit of all four subjects. It shows what you can already do and where to start.',
  questionIds: [...mathsMix(16), ...fromTopics(GRAMMAR_IDS.slice(0, 4), 1), ...fromTopics(PUNCT_IDS.slice(0, 4), 1), ...fromTopics(['comp-retrieval'], 3), ...fromTopics(SPELL_IDS.slice(0, 2), 1), ...spread(ids('vr'), 6), ...spread(ids('nvr'), 6)],
}
export const examById = (id: string) => (id === BASELINE.id ? BASELINE : EXAMS.find((e) => e.id === id))
