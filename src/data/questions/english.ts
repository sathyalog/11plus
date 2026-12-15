import { TOPIC_SOURCES } from '../sources'
import { COMPREHENSION } from './english-comprehension'
import { EXTRA } from './english-extra'
import { GRAMMAR } from './english-grammar'
import { PUNCTUATION } from './english-punctuation'
import { SPELLING } from './english-spelling'
import { scrambleOptions } from './helpers'

/** Sources for questions that rely on something more specific than their topic's default citations. */
const OWN_SOURCES: Record<string, string[]> = {
  'en-sy-2': ['old-reluctant'], 'en-sy-3': ['old-fragile'], 'en-sy-6': ['old-conceal'], 'en-sy-8': ['old-abandon'],
  'en-sy-4': ['bbc-synonyms'], 'en-sy-5': ['bbc-synonyms'], 'en-sy-7': ['bbc-synonyms'],
  'en-pl-7': ['bbc-noun'], 'en-ir-5': ['camb-grammar'], 'en-ir-6': ['camb-grammar'],
}

/** English questions are grouped into four chapters: Grammar, Punctuation, Comprehension and Spelling. Every question carries its citations. */
export const ENGLISH = [...GRAMMAR, ...PUNCTUATION, ...COMPREHENSION, ...SPELLING, ...EXTRA]
  .map((q) => ({ ...q, sources: q.sources ?? OWN_SOURCES[q.id] ?? TOPIC_SOURCES[q.topicId] }))
  .map(scrambleOptions)
