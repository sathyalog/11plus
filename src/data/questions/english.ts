import { COMPREHENSION } from './english-comprehension'
import { GRAMMAR } from './english-grammar'
import { PUNCTUATION } from './english-punctuation'
import { SPELLING } from './english-spelling'
import { scrambleOptions } from './helpers'

/** English questions are grouped into four chapters: Grammar, Punctuation, Comprehension and Spelling. */
export const ENGLISH = [...GRAMMAR, ...PUNCTUATION, ...COMPREHENSION, ...SPELLING].map(scrambleOptions)
